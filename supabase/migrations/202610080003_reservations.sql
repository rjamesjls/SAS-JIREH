-- Exécuter après les migrations 001 et 002. Aucun paiement réel activé ici.
begin;
create table public.booking_settings (
 id boolean primary key default true check(id),
 deposit_enabled boolean not null default false,
 deposit_minimum_nights integer check(deposit_minimum_nights between 1 and 365),
 check(not deposit_enabled or deposit_minimum_nights is not null)
);
insert into public.booking_settings(id) values(true);
alter table public.booking_settings enable row level security;
revoke all on public.booking_settings from anon,authenticated;
grant select,update on public.booking_settings to authenticated;
create policy admin_settings on public.booking_settings for all to authenticated using(private.is_admin()) with check(private.is_admin());

alter table public.bookings
 add column request_id uuid unique,
 add column guest_name text,
 add column guest_email text,
 add column guest_phone text,
 add column payment_plan text check(payment_plan in ('full','deposit')),
 add column nights_amount numeric(10,2),
 add column cleaning_amount numeric(10,2),
 add column due_now integer check(due_now>0),
 add column due_on_site integer check(due_on_site>=0),
 add column stripe_session_id text unique,
 add column stripe_payment_id text,
 add column paid_at timestamptz;
grant all on public.booking_settings,public.bookings,public.properties,public.seasonal_rates,public.availability_blocks to service_role;

create function public.quote_booking(p_property uuid,p_arrival date,p_departure date,p_guests integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare p public.properties; cfg public.booking_settings; amount numeric; n integer;
begin
 select * into p from public.properties where id=p_property and status='published';
 n=p_departure-p_arrival;
 if p.id is null or p_guests is null or p_guests<1 or p_guests>p.capacity or n is null or n<1 or n>365
 or p_arrival<(now() at time zone 'Europe/Paris')::date then raise exception 'Séjour invalide'; end if;
 if not exists(select 1 from public.available_property_ids(p_arrival,p_departure) a where a.id=p_property) then raise exception 'Dates indisponibles ou durée minimale non respectée'; end if;
 select sum(coalesce((select s.nightly_price from public.seasonal_rates s where s.property_id=p_property and s.starts_on<=p_arrival+i and s.ends_on>p_arrival+i),p.base_price))
 into amount from generate_series(0,n-1) i;
 if amount+p.cleaning_fee>999999.99 then raise exception 'Montant du séjour trop élevé'; end if;
 select * into cfg from public.booking_settings where id=true;
 return jsonb_build_object('nights',n,'nights_cents',(amount*100)::integer,'cleaning_cents',(p.cleaning_fee*100)::integer,
 'total_cents',((amount+p.cleaning_fee)*100)::integer,'deposit_eligible',coalesce(cfg.deposit_enabled and n>=cfg.deposit_minimum_nights,false),
 'deposit_cents',ceil(amount*100/2)::integer);
end $$;
revoke all on function public.quote_booking(uuid,date,date,integer) from public;
grant execute on function public.quote_booking(uuid,date,date,integer) to anon,authenticated,service_role;

-- Only the trusted server can place holds. Never grant this RPC to visitors.
create function public.hold_booking(p_request uuid,p_property uuid,p_arrival date,p_departure date,p_guests integer,p_name text,p_email text,p_phone text,p_plan text,p_expected_total integer,p_expected_due integer)
returns public.bookings language plpgsql security definer set search_path='' as $$
declare q jsonb; b public.bookings; due integer;
begin
 perform pg_advisory_xact_lock(hashtextextended(p_request::text,0));
 select * into b from public.bookings where request_id=p_request;
 if b.id is not null then
  if b.property_id<>p_property or b.arrival<>p_arrival or b.departure<>p_departure or b.guest_count<>p_guests or b.guest_email<>p_email or b.payment_plan<>p_plan or b.total*100<>p_expected_total or b.due_now<>p_expected_due or b.status<>'pending' then raise exception 'Demande déjà utilisée'; end if;
  return b;
 end if;
 perform id from public.properties where id=p_property for update;
 if length(trim(p_name)) not between 1 and 150 or length(p_email) not between 3 and 254 or length(p_phone) not between 5 and 40 or p_plan not in ('full','deposit') then raise exception 'Coordonnées invalides'; end if;
 -- Limit repeated holds for the same email, without exposing personal information.
 if (select count(*) from public.bookings where guest_email=p_email and status='pending' and expires_at>now())>=3 then raise exception 'Trop de demandes en cours'; end if;
 q=public.quote_booking(p_property,p_arrival,p_departure,p_guests);
 if p_plan='deposit' and not (q->>'deposit_eligible')::boolean then raise exception 'Acompte non disponible'; end if;
 due=case when p_plan='deposit' then (q->>'deposit_cents')::integer else (q->>'total_cents')::integer end;
 if p_expected_total<>(q->>'total_cents')::integer or p_expected_due<>due then raise exception 'Tarif modifié : recalculez votre séjour'; end if;
 -- A signed Stripe expiration releases the hold, not a local clock: a delayed
 -- payment webhook must never allow the same nights to be sold twice.
 insert into public.bookings(property_id,arrival,departure,guest_count,status,total,expires_at,request_id,guest_name,guest_email,guest_phone,payment_plan,nights_amount,cleaning_amount,due_now,due_on_site)
 values(p_property,p_arrival,p_departure,p_guests,'pending',(q->>'total_cents')::numeric/100,'infinity',p_request,p_name,p_email,p_phone,p_plan,(q->>'nights_cents')::numeric/100,(q->>'cleaning_cents')::numeric/100,due,(q->>'total_cents')::integer-due)
 returning * into b;
 return b;
end $$;
revoke all on function public.hold_booking(uuid,uuid,date,date,integer,text,text,text,text,integer,integer) from public,anon,authenticated;
grant execute on function public.hold_booking(uuid,uuid,date,date,integer,text,text,text,text,integer,integer) to service_role;

create function public.finish_booking(p_booking uuid,p_session text,p_amount integer,p_payment text,p_paid boolean)
returns void language plpgsql security definer set search_path='' as $$
declare b public.bookings; prop uuid;
begin
 select property_id into prop from public.bookings where id=p_booking;
 perform id from public.properties where id=prop for update;
 select * into b from public.bookings where id=p_booking for update;
 if b.id is null or (b.stripe_session_id is not null and b.stripe_session_id<>p_session) then raise exception 'Référence de paiement invalide'; end if;
 if p_paid then
  if p_amount<>b.due_now then raise exception 'Montant invalide'; end if;
  if b.status='confirmed' then return; end if;
  if b.status<>'pending' then raise exception 'Réservation non confirmable'; end if;
  update public.bookings set status='confirmed',stripe_session_id=p_session,stripe_payment_id=p_payment,paid_at=now(),expires_at=null where id=p_booking;
 elsif b.status='pending' then
  update public.bookings set status='expired',stripe_session_id=p_session,expires_at=now() where id=p_booking;
 end if;
end $$;
revoke all on function public.finish_booking(uuid,text,integer,text,boolean) from public,anon,authenticated;
grant execute on function public.finish_booking(uuid,text,integer,text,boolean) to service_role;
commit;
