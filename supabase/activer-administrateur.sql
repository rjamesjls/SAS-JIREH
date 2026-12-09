-- À exécuter par le propriétaire du projet dans le SQL Editor Supabase.
-- Créer d'abord admin@sasjireh.com dans Authentication > Users > Add user.
-- Choisir le mot de passe directement dans Supabase, jamais dans ce fichier.
do $$
declare admin_id uuid;
begin
 select id into admin_id from auth.users where lower(email)='admin@sasjireh.com';
 if admin_id is null then raise exception 'Créez d’abord le compte admin@sasjireh.com dans Authentication > Users.'; end if;
 insert into public.profiles(id,role) values(admin_id,'admin') on conflict(id) do update set role='admin';
end $$;
