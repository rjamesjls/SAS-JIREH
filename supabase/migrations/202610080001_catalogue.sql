-- Première migration : aucun logement ni tarif fictif.
-- Exécuter une seule fois sur le projet SAS JIREH après inspection de son schéma.
begin;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 role text not null default 'user' check (role in ('user','admin')),
 created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create function private.is_admin() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.profiles where id=(select auth.uid()) and role='admin');
$$;
revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;
grant select on public.profiles to authenticated;
create policy own_profile on public.profiles for select to authenticated using (id=(select auth.uid()) or (select private.is_admin()));
-- Aucun droit de modification de rôle via l'API, y compris pour un administrateur.

create table public.properties (
 id uuid primary key default gen_random_uuid(),
 name text not null check(length(trim(name))>0),
 slug text not null unique check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
 collection text not null default 'Au Royaume de Naina',
 summary text not null default '', description text not null default '',
 status text not null default 'draft' check(status in ('draft','published','hidden')),
 public_location text not null default '',
 capacity integer not null check(capacity between 1 and 30),
 bedrooms integer not null check(bedrooms>=0), beds integer not null check(beds>0), bathrooms integer not null check(bathrooms>0),
 base_price numeric(10,2) not null check(base_price>0), cleaning_fee numeric(10,2) not null default 0 check(cleaning_fee>=0),
 minimum_nights integer not null default 1 check(minimum_nights between 1 and 365),
 check_in time not null, check_out time not null,
 rules text not null default '', amenities text[] not null default '{}',
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check(status<>'published' or (length(trim(public_location))>0 and length(trim(summary))>0 and length(trim(description))>0))
);
-- Les adresses exactes et notes n'entrent jamais dans la table publique.
create table private.property_details (
 id uuid primary key references public.properties(id) on delete cascade,
 administrative_address text not null, internal_notes text not null default ''
);
alter table private.property_details enable row level security;
grant select,insert,update,delete on private.property_details to authenticated;
create policy admin_private_details on private.property_details for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

create table public.property_images (
 id uuid primary key default gen_random_uuid(), property_id uuid not null references public.properties(id) on delete cascade,
 storage_path text not null unique, alt text not null check(length(trim(alt))>0), position integer not null default 0 check(position>=0),
 created_at timestamptz not null default now()
);
create table public.seasonal_rates (
 id uuid primary key default gen_random_uuid(), property_id uuid not null references public.properties(id) on delete cascade,
 starts_on date not null, ends_on date not null, nightly_price numeric(10,2) not null check(nightly_price>0), minimum_nights integer not null default 1 check(minimum_nights>0),
 check(ends_on>starts_on)
);
create table public.availability_blocks (
 id uuid primary key default gen_random_uuid(), property_id uuid not null references public.properties(id) on delete cascade,
 starts_on date not null, ends_on date not null, reason text not null default '',
 check(ends_on>starts_on)
);
create table public.bookings (
 id uuid primary key default gen_random_uuid(), property_id uuid not null references public.properties(id),
 arrival date not null, departure date not null, guest_count integer not null check(guest_count>0),
 status text not null default 'pending' check(status in ('pending','confirmed','cancelled','expired')),
 source text not null default 'direct' check(source in ('direct','airbnb','other')),
 total numeric(10,2) not null check(total>=0), internal_notes text not null default '', expires_at timestamptz,
 created_at timestamptz not null default now(), check(departure>arrival), check(status<>'pending' or expires_at is not null)
);
-- Les écritures de réservation restent fermées aux visiteurs. La réservation
-- transactionnelle (verrou par logement, expiration, paiement) vient avant son ouverture.
do $$ declare t text; begin
 foreach t in array array['properties','property_images','seasonal_rates','availability_blocks','bookings'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon, authenticated',t);
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('create policy admin_all on public.%I for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()))',t);
 end loop;
end $$;
grant select on public.properties,public.property_images to anon,authenticated;
create policy published_properties on public.properties for select to anon,authenticated using(status='published');
create policy published_images on public.property_images for select to anon,authenticated using(exists(select 1 from public.properties p where p.id=property_id and p.status='published'));
create index images_property on public.property_images(property_id,position);
create index blocks_property_dates on public.availability_blocks(property_id,starts_on,ends_on);
create index bookings_property_dates on public.bookings(property_id,arrival,departure);

create function public.available_property_ids(arrival_date date,departure_date date)
returns table(id uuid) language plpgsql stable security definer set search_path='' as $$
begin
 if arrival_date is null or departure_date is null or departure_date<=arrival_date or arrival_date<(now() at time zone 'Europe/Paris')::date or departure_date-arrival_date>365 then
  raise exception 'Dates de séjour invalides';
 end if;
 return query select p.id from public.properties p where p.status='published'
 and departure_date-arrival_date>=p.minimum_nights
 and not exists(select 1 from public.seasonal_rates s where s.property_id=p.id and s.starts_on<departure_date and s.ends_on>arrival_date and s.minimum_nights>departure_date-arrival_date)
 and not exists(select 1 from public.availability_blocks b where b.property_id=p.id and b.starts_on<departure_date and b.ends_on>arrival_date)
 and not exists(select 1 from public.bookings b where b.property_id=p.id and b.arrival<departure_date and b.departure>arrival_date and (b.status='confirmed' or (b.status='pending' and b.expires_at>now())));
end $$;
revoke all on function public.available_property_ids(date,date) from public;
grant execute on function public.available_property_ids(date,date) to anon,authenticated;
create function private.touch_updated_at() returns trigger language plpgsql set search_path='' as $$begin new.updated_at=now(); return new; end$$;
create trigger property_updated before update on public.properties for each row execute function private.touch_updated_at();

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('property-photos','property-photos',true,10485760,array['image/jpeg','image/png','image/webp','image/avif']);
-- Le bucket est public : uniquement des photographies commerciales destinées à être publiées.
create policy admin_photos_insert on storage.objects for insert to authenticated with check(bucket_id='property-photos' and (select private.is_admin()));
create policy admin_photos_update on storage.objects for update to authenticated using(bucket_id='property-photos' and (select private.is_admin())) with check(bucket_id='property-photos' and (select private.is_admin()));
create policy admin_photos_delete on storage.objects for delete to authenticated using(bucket_id='property-photos' and (select private.is_admin()));
create policy admin_photos_read on storage.objects for select to authenticated using(bucket_id='property-photos' and (select private.is_admin()));
commit;
