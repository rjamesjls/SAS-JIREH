-- Un logement publié peut être rendu temporairement non réservable : il reste visible,
-- mais aucun devis ni blocage de dates n'est possible tant que bookable = false.
alter table public.properties add column if not exists bookable boolean not null default true;

create or replace function public.available_property_ids(arrival_date date,departure_date date)
returns table(id uuid) language plpgsql stable security definer set search_path='' as $$
begin
 if arrival_date is null or departure_date is null or departure_date<=arrival_date or arrival_date<(now() at time zone 'Europe/Paris')::date or departure_date-arrival_date>365 then
  raise exception 'Dates de séjour invalides';
 end if;
 return query select p.id from public.properties p where p.status='published' and p.bookable
 and departure_date-arrival_date>=p.minimum_nights
 and not exists(select 1 from public.seasonal_rates s where s.property_id=p.id and s.starts_on<departure_date and s.ends_on>arrival_date and s.minimum_nights>departure_date-arrival_date)
 and not exists(select 1 from public.availability_blocks b where b.property_id=p.id and b.starts_on<departure_date and b.ends_on>arrival_date)
 and not exists(select 1 from public.bookings b where b.property_id=p.id and b.arrival<departure_date and b.departure>arrival_date and (b.status='confirmed' or (b.status='pending' and b.expires_at>now())));
end $$;
revoke all on function public.available_property_ids(date,date) from public;
grant execute on function public.available_property_ids(date,date) to anon,authenticated;
