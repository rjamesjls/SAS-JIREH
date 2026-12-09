-- Disponibilités publiques : périodes occupées d'un logement publié, sans aucune donnée personnelle.
-- Une période [starts_on, ends_on[ bloque les nuits de starts_on à ends_on - 1 (le jour de départ reste libre pour une arrivée).
create function public.property_busy_ranges(p_property uuid)
returns table(starts_on date, ends_on date)
language sql stable security definer set search_path='' as $$
  with today as (select (now() at time zone 'America/Cayenne')::date as d)
  select b.starts_on, b.ends_on from public.availability_blocks b, today
   where b.property_id = p_property and b.ends_on > today.d and b.starts_on < today.d + 550
  union all
  select k.arrival, k.departure from public.bookings k, today
   where k.property_id = p_property and k.departure > today.d and k.arrival < today.d + 550
     and (k.status = 'confirmed' or (k.status = 'pending' and k.expires_at > now()))
  order by 1
$$;
-- Seuls les logements publiés exposent leurs disponibilités.
create or replace function public.property_busy_ranges_public(p_property uuid)
returns table(starts_on date, ends_on date)
language sql stable security definer set search_path='' as $$
  select r.starts_on, r.ends_on from public.property_busy_ranges(p_property) r
   where exists (select 1 from public.properties p where p.id = p_property and p.status = 'published')
$$;
revoke all on function public.property_busy_ranges(uuid) from public, anon, authenticated;
revoke all on function public.property_busy_ranges_public(uuid) from public;
grant execute on function public.property_busy_ranges_public(uuid) to anon, authenticated, service_role;
