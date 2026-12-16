'use server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import sharp from 'sharp';
import { adminSession,sessionDatabase } from '@/lib/admin-auth';
import { propertySchema,periodSchema,uuid } from '@/lib/admin-validation';
import { starterProperties } from '@/lib/property-defaults';
export type ActionResult={error?:string;success?:string;id?:string};
const refresh=()=>{revalidatePath('/admin','layout');revalidatePath('/appartements','layout');revalidatePath('/');};
export async function createStarterProperties():Promise<ActionResult>{
 const session=await adminSession();if(!session)return {error:'Connectez-vous avec votre compte administrateur.'};
 const rows=starterProperties().map(p=>{const parsed=propertySchema.parse(p);return {...parsed,amenities:parsed.amenities.split('\n')};});
 // Stable slugs make repeat clicks safe; existing listings are never overwritten.
 const {data,error}=await session.db.from('properties').upsert(rows,{onConflict:'slug',ignoreDuplicates:true}).select('id');
 if(error)return {error:'Création non confirmée. Vérifiez la liste avant de réessayer.'};
 refresh();return {success:`${data.length} nouveau(x) brouillon(s) créé(s). Les fiches déjà présentes sont conservées. Capacités et tarifs provisoires à vérifier ; photos à ajouter.`};
}
export async function signIn(_:ActionResult,form:FormData):Promise<ActionResult>{
 const parsed=z.object({email:z.string().trim().email().max(254),password:z.string().min(1).max(256)}).safeParse(Object.fromEntries(form));
 if(!parsed.success)return {error:'Vérifiez votre adresse e-mail et votre mot de passe.'};
 try {const db=await sessionDatabase();const {data,error}=await db.auth.signInWithPassword(parsed.data);if(error||!data.user)return {error:'Connexion impossible. Vérifiez vos identifiants ou réessayez plus tard.'};
 const {data:profile}=await db.from('profiles').select('role').eq('id',data.user.id).single();if(profile?.role!=='admin'){await db.auth.signOut();return {error:'Ce compte n’a pas accès à l’administration. Son accès doit être activé par le propriétaire du projet.'};}
 }catch{return {error:'Le service de connexion est indisponible. Réessayez.'};} redirect('/admin');
}
export async function signOut(){const db=await sessionDatabase();await db.auth.signOut();redirect('/admin/connexion');}
export async function saveProperty(id:string|null,input:unknown):Promise<ActionResult>{
 const session=await adminSession();if(!session)return {error:'Session expirée ou accès refusé. Reconnectez-vous.'};
 const parsed=propertySchema.safeParse(input);if(!parsed.success)return {error:parsed.error.issues.map(i=>`${i.path.join('.')}: ${i.message}`).join(' ')};
 if(id&&!uuid.safeParse(id).success)return {error:'Identifiant invalide.'};
 const payload={...parsed.data,amenities:[...new Set(parsed.data.amenities.split('\n').map(a=>a.trim()).filter(Boolean))]};
 const query=id?session.db.from('properties').update(payload).eq('id',id):session.db.from('properties').insert(payload);
 const {data,error}=await query.select('id').single();if(error)return {error:error.code==='23505'?'Cette adresse de page est déjà utilisée. Modifiez le slug.':'Enregistrement impossible. Vérifiez les champs et réessayez.'};refresh();return {success:'Appartement enregistré.',id:data.id};
}
export async function setBookable(id:string,bookable:boolean):Promise<ActionResult>{
 const session=await adminSession();if(!session)return {error:'Session expirée ou accès refusé. Reconnectez-vous.'};
 if(!uuid.safeParse(id).success||typeof bookable!=='boolean')return {error:'Identifiant invalide.'};
 const {error}=await session.db.from('properties').update({bookable}).eq('id',id).select('id').single();if(error)return {error:'Modification impossible. Vérifiez que la migration « réservable » est installée.'};
 refresh();return {success:bookable?'L’appartement est de nouveau réservable.':'L’appartement est maintenant indisponible à la réservation.'};
}
export async function savePeriod(kind:'rates'|'blocks',input:unknown):Promise<ActionResult>{
 const session=await adminSession();if(!session)return {error:'Accès refusé.'};const parsed=periodSchema.safeParse(input);if(!parsed.success)return {error:parsed.error.issues[0].message};const p=parsed.data;
 if(kind!=='rates'&&kind!=='blocks')return {error:'Opération inconnue.'};
 const common={property_id:p.property_id,starts_on:p.starts_on,ends_on:p.ends_on};
 if(kind==='rates'&&(!p.nightly_price||!p.minimum_nights))return {error:'Indiquez le tarif et la durée minimale.'};
 const {error}=kind==='rates'?await session.db.from('seasonal_rates').insert({...common,nightly_price:p.nightly_price!,minimum_nights:p.minimum_nights!}):await session.db.from('availability_blocks').insert({...common,reason:p.reason||''});if(error)return {error:error.code==='23P01'?'Une période tarifaire existe déjà sur ces dates.':error.code==='P0001'?'Ces dates chevauchent une réservation active.':'Enregistrement impossible. Vérifiez que la migration administration est installée.'};refresh();return {success:kind==='rates'?'Tarif ajouté.':'Dates bloquées.'};
}
export async function removePeriod(kind:'rates'|'blocks',id:string):Promise<ActionResult>{
 const session=await adminSession();if(!session||!uuid.safeParse(id).success)return {error:'Accès refusé.'};if(kind!=='rates'&&kind!=='blocks')return {error:'Opération inconnue.'};
 const {data,error}=await session.db.from(kind==='rates'?'seasonal_rates':'availability_blocks').delete().eq('id',id).select('id').single();if(error||!data)return {error:'Suppression impossible.'};refresh();return {success:'Période supprimée.'};
}
export async function uploadPhoto(_:ActionResult,form:FormData):Promise<ActionResult>{
 const session=await adminSession();if(!session)return {error:'Accès refusé.'};const id=uuid.safeParse(form.get('property_id'));const alt=z.string().trim().min(1).max(300).safeParse(form.get('alt'));const file=form.get('file');
 if(!id.success||!alt.success||!(file instanceof File)||!file.size||file.size>10*1024*1024)return {error:'Choisissez une image de 10 Mo maximum et renseignez sa description.'};
 const {data:property}=await session.db.from('properties').select('id').eq('id',id.data).single();if(!property)return {error:'Appartement introuvable.'};
 let bytes:Buffer;try{const image=sharp(Buffer.from(await file.arrayBuffer()),{limitInputPixels:40000000,animated:false});const metadata=await image.metadata();if(!['jpeg','png','webp','avif','heif'].includes(metadata.format||''))return {error:'Formats acceptés : JPEG, PNG, WebP ou AVIF.'};bytes=await image.rotate().resize({width:2200,height:2200,fit:'inside',withoutEnlargement:true}).webp({quality:85}).toBuffer();}catch{return {error:'Ce fichier ne peut pas être lu comme une photographie.'};}
 const path=`${id.data}/${crypto.randomUUID()}.webp`;const {error:uploadError}=await session.db.storage.from('property-photos').upload(path,bytes,{contentType:'image/webp',upsert:false});if(uploadError)return {error:'Téléchargement impossible. Vérifiez votre connexion et les règles de stockage.'};
 const {data:last}=await session.db.from('property_images').select('position').eq('property_id',id.data).order('position',{ascending:false}).limit(1);
 const {error}=await session.db.from('property_images').insert({property_id:id.data,storage_path:path,alt:alt.data,position:(last?.[0]?.position??-1)+1});if(error){await session.db.storage.from('property-photos').remove([path]);return {error:'La photo n’a pas pu être rattachée à l’appartement.'};}refresh();return {success:'Photographie ajoutée et optimisée.'};
}
export async function updatePhoto(input:unknown):Promise<ActionResult>{
 const session=await adminSession();if(!session)return {error:'Accès refusé.'};const p=z.object({id:uuid,alt:z.string().trim().min(1).max(300),position:z.number().int().min(0).max(10000)}).strict().safeParse(input);if(!p.success)return {error:'Vérifiez la description et la position.'};const {id,...fields}=p.data;const {error}=await session.db.from('property_images').update(fields).eq('id',id).select('id').single();if(error)return {error:'Modification impossible.'};refresh();return {success:'Photo mise à jour.'};
}
export async function savePrivateDetails(input:unknown):Promise<ActionResult>{
 const session=await adminSession();if(!session)return {error:'Accès refusé.'};const p=z.object({property_id:uuid,administrative_address:z.string().trim().max(2000),internal_notes:z.string().max(10000)}).strict().safeParse(input);if(!p.success)return {error:'Informations invalides.'};const {error}=await session.db.rpc('admin_save_property_details',p.data);if(error)return {error:'Enregistrement privé impossible. Vérifiez la migration administration.'};refresh();return {success:'Informations privées enregistrées.'};
}
export async function saveBookingNote(input:unknown):Promise<ActionResult>{
 const session=await adminSession();if(!session)return {error:'Accès refusé.'};const p=z.object({id:uuid,internal_notes:z.string().max(10000)}).strict().safeParse(input);if(!p.success)return {error:'Note invalide.'};const {error}=await session.db.from('bookings').update({internal_notes:p.data.internal_notes}).eq('id',p.data.id).select('id').single();if(error)return {error:'Note non enregistrée.'};refresh();return {success:'Note enregistrée.'};
}
