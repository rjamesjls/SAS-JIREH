import { adminSession } from '@/lib/admin-auth';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/login-form';
import Link from 'next/link';
export default async function Page(){if(await adminSession())redirect('/admin');return <main id="contenu" className="login-page"><div><LoginForm/><p style={{textAlign:'center',marginTop:20,color:'white'}}><Link href="/admin/mot-de-passe-oublie">Mot de passe oublié ?</Link></p></div></main>;}
