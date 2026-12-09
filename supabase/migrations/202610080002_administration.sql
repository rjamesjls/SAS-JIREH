-- Migration administration. Ne recrée pas les tables de la première migration.
begin;
create table public.audit_logs (
 id uuid primary key default gen_random_uuid(), actor_id uuid,
 action text not null, entity text not null, entity_id uuid,
 created_at timestamptz not null default now()
);
alter table public.audit_logs enable row level security;
revoke all on public.audit_logs from anon,authenticated;
grant select on public.audit_logs to authenticated;
create policy admin_audit_read on public.audit_logs for select to authenticated using((select private.is_admin()));
create function private.audit_change() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.audit_logs(actor_id,action,entity,entity_id) values(auth.uid(),TG_OP,TG_TABLE_NAME,case when TG_OP='DELETE' then OLD.id else NEW.id end);
 if TG_OP='DELETE' then return OLD; end if; return NEW;
end $$;
revoke all on function private.audit_change() from public,anon,authenticated;
do $$ declare t text; begin
 foreach t in array array['properties','property_images','seasonal_rates','availability_blocks','bookings'] loop
  execute format('create trigger audit_change after insert or update or delete on public.%I for each row execute function private.audit_change()',t);
 end loop;
end $$;
create trigger audit_private_change after insert or update or delete on private.property_details for each row execute function private.audit_change();

-- Accès administrateur aux informations privées sans exposer le schéma private.
create function public.admin_get_property_details(property_id uuid)
returns table(administrative_address text,internal_notes text)
language plpgsql security definer set search_path='' as $$
begin
 if not private.is_admin() then raise exception 'Accès refusé' using errcode='42501'; end if;
 return query select d.administrative_address,d.internal_notes from private.property_details d where d.id=property_id;
end $$;
create function public.admin_save_property_details(property_id uuid,administrative_address text,internal_notes text)
returns void language plpgsql security definer set search_path='' as $$
begin
 if not private.is_admin() then raise exception 'Accès refusé' using errcode='42501'; end if;
 if length(administrative_address)>2000 or length(internal_notes)>10000 then raise exception 'Valeurs trop longues'; end if;
 insert into private.property_details(id,administrative_address,internal_notes) values(property_id,coalesce(administrative_address,''),coalesce(internal_notes,''))
 on conflict(id) do update set administrative_address=excluded.administrative_address,internal_notes=excluded.internal_notes;
end $$;
revoke all on function public.admin_get_property_details(uuid) from public,anon;
revoke all on function public.admin_save_property_details(uuid,text,text) from public,anon;
grant execute on function public.admin_get_property_details(uuid) to authenticated;
grant execute on function public.admin_save_property_details(uuid,text,text) to authenticated;

-- Toutes les écritures de dates verrouillent le même logement.
-- L'ordre fixe évite les interblocages lors du changement de logement.
create function private.guard_property_dates() returns trigger language plpgsql security definer set search_path='' as $$
declare old_property uuid;
begin
 if TG_OP='UPDATE' then old_property=OLD.property_id; end if;
 perform id from public.properties where id=NEW.property_id or id=old_property order by id for update;
 if TG_TABLE_NAME='seasonal_rates' then
  if exists(select 1 from public.seasonal_rates s where s.property_id=NEW.property_id and s.id<>NEW.id and s.starts_on<NEW.ends_on and s.ends_on>NEW.starts_on) then raise exception 'Chevauchement tarifaire' using errcode='23P01'; end if;
 elsif TG_TABLE_NAME='availability_blocks' then
  if exists(select 1 from public.bookings b where b.property_id=NEW.property_id and b.arrival<NEW.ends_on and b.departure>NEW.starts_on and (b.status='confirmed' or (b.status='pending' and b.expires_at>now()))) then raise exception 'Réservation active sur ces dates'; end if;
 elsif TG_TABLE_NAME='bookings' and (NEW.status='confirmed' or (NEW.status='pending' and NEW.expires_at>now())) then
  if exists(select 1 from public.availability_blocks b where b.property_id=NEW.property_id and b.starts_on<NEW.departure and b.ends_on>NEW.arrival)
  or exists(select 1 from public.bookings b where b.property_id=NEW.property_id and b.id<>NEW.id and b.arrival<NEW.departure and b.departure>NEW.arrival and (b.status='confirmed' or (b.status='pending' and b.expires_at>now()))) then raise exception 'Dates indisponibles'; end if;
 end if;
 return NEW;
end $$;
revoke all on function private.guard_property_dates() from public,anon,authenticated;
create trigger guard_rates before insert or update on public.seasonal_rates for each row execute function private.guard_property_dates();
create trigger guard_blocks before insert or update on public.availability_blocks for each row execute function private.guard_property_dates();
create trigger guard_bookings before insert or update on public.bookings for each row execute function private.guard_property_dates();
commit;
