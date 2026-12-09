import {stripe,paymentDatabase} from '@/lib/payments';
import type Stripe from 'stripe';
export const runtime='nodejs';
export async function POST(request:Request){
 const signature=request.headers.get('stripe-signature');const secret=process.env.STRIPE_WEBHOOK_SECRET;
 if(!secret)return new Response('Configuration manquante',{status:503});
 if(!signature)return new Response('Signature manquante',{status:400});
 let event:Stripe.Event;
 try{event=stripe().webhooks.constructEvent(await request.text(),signature,secret);}catch{return new Response('Signature invalide',{status:400});}
 if(!['checkout.session.completed','checkout.session.expired','checkout.session.async_payment_succeeded'].includes(event.type))return Response.json({received:true});
 const session=event.data.object as Stripe.Checkout.Session;
 // This first integration intentionally accepts test payments only.
 if(event.livemode||session.livemode)return new Response('Mode réel non activé',{status:400});
 const id=session.metadata?.booking_id;
 if(!id||session.client_reference_id!==id||session.mode!=='payment'||session.currency!=='eur')return new Response('Session invalide',{status:400});
 const paid=session.payment_status==='paid';
 if(!paid&&event.type!=='checkout.session.expired')return Response.json({received:true});
 try{const {error}=await paymentDatabase().rpc('finish_booking',{p_booking:id,p_session:session.id,p_amount:session.amount_total??0,p_payment:typeof session.payment_intent==='string'?session.payment_intent:null,p_paid:paid});
 if(error)return new Response('Confirmation à réessayer',{status:500});
 return Response.json({received:true});}catch{return new Response('Service indisponible',{status:503});}
}
