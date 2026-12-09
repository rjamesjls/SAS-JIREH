'use server';
import {cookies} from 'next/headers';
import {publicDatabase} from '@/lib/catalogue';
import {checkoutSchema,staySchema,type Quote} from '@/lib/booking';
import {paymentReady,paymentDatabase,stripe,bookingOrigin} from '@/lib/payments';
export async function getQuote(input:unknown):Promise<{quote?:Quote;error?:string}>{
 const parsed=staySchema.safeParse(input);if(!parsed.success)return {error:'Vérifiez les dates et le nombre de voyageurs.'};
 const s=parsed.data;
 try{const {data,error}=await publicDatabase().rpc('quote_booking',{p_property:s.property,p_arrival:s.arrival,p_departure:s.departure,p_guests:s.guests});
 if(error)return {error:error.code==='P0001'?'Ces dates ne sont pas disponibles, ou la capacité et la durée minimale ne sont pas respectées.':'Le calcul des disponibilités est momentanément indisponible.'};
 return {quote:data as Quote};}catch{return {error:'Impossible de calculer le séjour. Réessayez.'};}
}
export async function startCheckout(input:unknown):Promise<{url?:string;error?:string}>{
 if(!paymentReady())return {error:'Le paiement en ligne est en cours de configuration. Aucun montant ne sera débité.'};
 const parsed=checkoutSchema.safeParse(input);if(!parsed.success)return {error:'Vérifiez vos coordonnées et acceptez le règlement du logement.'};
 const p=parsed.data;const s=p.stay;
 try{
 const db=paymentDatabase();
 const {data:b,error}=await db.rpc('hold_booking',{p_request:p.request,p_property:s.property,p_arrival:s.arrival,p_departure:s.departure,p_guests:s.guests,p_name:p.name,p_email:p.email,p_phone:p.phone,p_plan:p.plan,p_expected_total:p.expectedTotal,p_expected_due:p.expectedDue});
 if(error||!b)return {error:'Les dates ou le tarif ne sont plus disponibles, ou une demande est déjà en cours. Recalculez votre séjour.'};
 const api=stripe();
 let checkout;
 if(b.stripe_session_id){checkout=await api.checkout.sessions.retrieve(b.stripe_session_id);}
 else{
 const origin=bookingOrigin();
 // Parameters come from the saved snapshot, so Stripe idempotent retries match.
 checkout=await api.checkout.sessions.create({mode:'payment',allowed_payment_method_types:['card'],locale:'fr',customer_email:b.guest_email,
 client_reference_id:b.id,metadata:{booking_id:b.id},
 line_items:[{quantity:1,price_data:{currency:'eur',unit_amount:b.due_now,product_data:{name:b.payment_plan==='deposit'?'Acompte de 50 % des nuits — SAS JIREH':'Séjour et frais de ménage — SAS JIREH',description:`Du ${b.arrival} au ${b.departure} · Solde sur place : ${(b.due_on_site/100).toFixed(2)} EUR`}}}],
 expires_at:Math.floor(new Date(b.created_at).getTime()/1000)+3600,
 success_url:`${origin}/reservation/confirmation`,cancel_url:`${origin}/reservation/confirmation?retour=1`,
 },{idempotencyKey:`booking-${b.id}`});
 const {error:linkError}=await db.from('bookings').update({stripe_session_id:checkout.id}).eq('id',b.id).is('stripe_session_id',null);
 if(linkError)return {error:'Le paiement n’a pas pu être préparé. Aucun nouveau paiement ne doit être lancé ; contactez SAS JIREH.'};
 }
 if(checkout.status!=='open'||!checkout.url)return {error:'Cette session de paiement est terminée. Consultez la page de confirmation ou contactez SAS JIREH.'};
 (await cookies()).set('booking_request',p.request,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/reservation',maxAge:86400});
 return {url:checkout.url};
 }catch{return {error:'Le paiement n’a pas pu être ouvert. Votre demande peut être conservée : réessayez sans modifier le formulaire ou contactez SAS JIREH.'};}
}
export type BusyRange={starts_on:string;ends_on:string};
// Périodes occupées d'un logement publié (réservations confirmées ou en cours de paiement, blocages) : aucune donnée personnelle.
export async function getAvailability(property:unknown):Promise<{ranges?:BusyRange[];error?:string}>{
 if(typeof property!=='string'||!/^[0-9a-f-]{36}$/i.test(property))return {error:'Logement inconnu.'};
 try{const {data,error}=await publicDatabase().rpc('property_busy_ranges_public',{p_property:property});
 if(error)return {error:'Disponibilités momentanément indisponibles.'};
 return {ranges:(data??[]) as BusyRange[]};}catch{return {error:'Disponibilités momentanément indisponibles.'};}
}
