import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
export async function sessionDatabase() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!, {
    cookies: { getAll: () => store.getAll(), setAll: values => { try { values.forEach(({name,value,options})=>store.set(name,value,{...options,httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production'})); } catch { /* Server Components : renouvellement effectué par proxy. */ } } },
    global: { fetch: (input, init) => fetch(input, {...init,cache:'no-store',signal:AbortSignal.timeout(15000)}) },
  });
}
export async function adminSession() {
  const db = await sessionDatabase();
  const {data:{user},error} = await db.auth.getUser();
  if(error || !user) return null;
  const {data:profile,error:profileError}=await db.from('profiles').select('role').eq('id',user.id).single();
  if(profileError || profile?.role!=='admin') return null;
  return {db,user};
}
export async function requireAdmin(){ const session=await adminSession(); if(!session) redirect('/admin/connexion'); return session; }
