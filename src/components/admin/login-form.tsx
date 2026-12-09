'use client';
import { useActionState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { signIn } from '@/app/admin/actions';
export function LoginForm(){const [state,action,pending]=useActionState(signIn,{});return <div className="login-card"><Image src="/brand/logo-navigation.png" alt="SAS JIREH" width={230} height={82}/><p className="eyebrow">ESPACE PRIVÉ</p><h1>Bienvenue dans votre administration.</h1><p>Connectez-vous pour gérer vos appartements et préparer les prochains séjours.</p><form action={action} className="admin-form"><label>Adresse e-mail<input name="email" type="email" autoComplete="username" required maxLength={254}/></label><label>Mot de passe<input name="password" type="password" autoComplete="current-password" required maxLength={256}/></label>{state.error&&<p role="alert" className="form-error">{state.error}</p>}<button disabled={pending} className="button">{pending?'Connexion…':'Se connecter'}</button></form><p className="small-note">Accès réservé aux administrateurs autorisés. Si votre compte n’est pas encore activé, contactez le propriétaire du projet.</p><Link className="text-link" href="/">Retour au site</Link></div>;}
