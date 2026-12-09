'use server';
import { z } from 'zod';
import { sessionDatabase } from '@/lib/admin-auth';
import { headers } from 'next/headers';
import { passwordEmailError } from '@/lib/password-errors';
import { recoveryError } from '@/lib/password-recovery';
export async function requestPasswordReset(_: {error?:string;success?:string},form:FormData):Promise<{error?:string;success?:string}>{
 const email=z.string().trim().email().max(254).safeParse(form.get('email'));
 if(!email.success)return {error:'Saisissez une adresse e-mail valide.'};
 const redirectTo=process.env.AUTH_PASSWORD_REDIRECT_URL;
 if(!redirectTo)return {error:'La réinitialisation doit encore être configurée sur le site.'};
 const origin=(await headers()).get('origin');
 if(origin!==new URL(redirectTo).origin)return {error:'Ouvrez cette page depuis '+new URL(redirectTo).origin+'/admin/mot-de-passe-oublie avant de demander le lien. La demande et son retour doivent utiliser la même adresse.'};
 try{const db=await sessionDatabase();const {error}=await db.auth.resetPasswordForEmail(email.data,{redirectTo});
 if(error){console.warn('password_reset_failed',{code:error.code,status:error.status});return {error:passwordEmailError(error.code,error.status)};}
 return {success:'Si ce compte existe, un lien vous sera envoyé. Ouvrez le dernier e-mail sur ce Mac, dans le même navigateur.'};}catch{return {error:'Le service est momentanément indisponible.'};}
}
export async function establishPasswordSession(input:unknown):Promise<{ready:boolean;error?:string}>{
 const parsed=z.union([z.object({token_hash:z.string().min(1).max(4000)}).strict(),z.object({code:z.string().min(1).max(4000)}).strict(),z.object({access_token:z.string().min(1).max(20000),refresh_token:z.string().min(1).max(4000)}).strict(),z.object({}).strict()]).safeParse(input);
 if(!parsed.success)return {ready:false,error:'Le lien de récupération est incomplet ou mal formé.'};
 try{const db=await sessionDatabase();const p=parsed.data;
 if('token_hash' in p){const {error}=await db.auth.verifyOtp({token_hash:p.token_hash,type:'recovery'});if(error)return {ready:false,error:recoveryError(error.code)};}
 else if('code' in p){const {error}=await db.auth.exchangeCodeForSession(p.code);if(error)return {ready:false,error:recoveryError(error.code)};}
 else if('access_token' in p){const {error}=await db.auth.setSession({access_token:p.access_token,refresh_token:p.refresh_token});if(error)return {ready:false,error:recoveryError(error.code)};}
 const {data:{user},error}=await db.auth.getUser();
 if(user&&!error)return {ready:true};
 return {ready:false,error:Object.keys(p).length===0?'Cette page n’a reçu aucun code de récupération et aucune session valide. Ouvrez le lien complet de l’e-mail ; une simple adresse de page ne suffit pas. Le modèle Reset Password doit inclure le code de récupération.':recoveryError(error?.code)};
 }catch{return {ready:false,error:'Le service de vérification est momentanément inaccessible. Réessayez depuis votre e-mail.'};}
}
export async function changePassword(_: {error?:string;success?:string},form:FormData):Promise<{error?:string;success?:string}>{
 const parsed=z.object({password:z.string().min(12,'Choisissez au moins 12 caractères.').max(128),confirmation:z.string()}).refine(p=>p.password===p.confirmation,{message:'Les deux mots de passe doivent être identiques.'}).safeParse({password:form.get('password'),confirmation:form.get('confirmation')});
 if(!parsed.success)return {error:parsed.error.issues[0].message};
 try{const db=await sessionDatabase();const {data:{user},error}=await db.auth.getUser();if(error||!user)return {error:'Votre lien a expiré. Demandez un nouveau lien de réinitialisation.'};
 const result=await db.auth.updateUser({password:parsed.data.password});if(result.error)return {error:'Modification refusée. Choisissez un mot de passe différent et conforme aux règles du compte, ou demandez un nouveau lien.'};
 await db.auth.signOut();return {success:'Votre mot de passe a été modifié. Connectez-vous avec le nouveau mot de passe.'};
 }catch{return {error:'La modification n’a pas pu être vérifiée. Réessayez ou demandez un nouveau lien.'};}
}
