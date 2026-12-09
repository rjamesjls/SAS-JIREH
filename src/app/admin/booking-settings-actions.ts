'use server';
import {z} from 'zod';
import {revalidatePath} from 'next/cache';
import {adminSession} from '@/lib/admin-auth';
export async function saveBookingSettings(_: {error?:string;success?:string},form:FormData):Promise<{error?:string;success?:string}>{
 const session=await adminSession();if(!session)return {error:'Accès refusé.'};
 const enabled=form.get('enabled')==='on';const threshold=String(form.get('minimum')||'');
 const p=z.object({deposit_enabled:z.boolean(),deposit_minimum_nights:z.number().int().min(1).max(365).nullable()}).refine(v=>!v.deposit_enabled||v.deposit_minimum_nights!==null).safeParse({deposit_enabled:enabled,deposit_minimum_nights:threshold?Number(threshold):null});
 if(!p.success)return {error:'Indiquez un seuil entre 1 et 365 nuits pour activer l’acompte.'};
 const {error}=await session.db.from('booking_settings').update(p.data).eq('id',true).select('id').single();
 if(error)return {error:'Enregistrement impossible. Vérifiez que la migration réservations est installée.'};
 revalidatePath('/admin/parametres');return {success:'Règles de paiement enregistrées.'};
}
