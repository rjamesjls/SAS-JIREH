import {cookies} from 'next/headers';
import Link from 'next/link';
import {paymentDatabase} from '@/lib/payments';
import {euros} from '@/lib/booking';
export const dynamic='force-dynamic';
export const metadata={title:'Suivi de réservation | SAS JIREH',robots:{index:false,follow:false}};
export default async function Page(){
 const request=(await cookies()).get('booking_request')?.value;
 let booking=null;
 if(request&&/^[0-9a-f-]{36}$/i.test(request)){try{const {data}=await paymentDatabase().from('bookings').select('status,total,due_now,due_on_site,arrival,departure').eq('request_id',request).maybeSingle();booking=data;}catch{/* No personal information or raw service errors exposed. */}}
 return <main className="container section"><p className="eyebrow">SAS JIREH · SUIVI DU PAIEMENT TEST</p><h1 className="page-title">{booking?.status==='confirmed'?'Votre réservation test est confirmée':booking?.status==='expired'?'Votre session de paiement a expiré':'Vérification de votre réservation'}</h1>{booking?.status==='confirmed'?<><p>Du {booking.arrival} au {booking.departure}.</p><p>Payé en ligne : {euros(booking.due_now)}. Solde sur place : {euros(booking.due_on_site)}.</p><p>Il s’agit d’un test, sans encaissement réel.</p></>:<p>La réservation n’est pas confirmée sur cette page tant que le serveur n’a pas validé le paiement. Si vous avez payé, ne payez pas une seconde fois : actualisez cette page ou contactez SAS JIREH. Si vous avez quitté Stripe sans payer, les dates seront libérées après expiration de la session.</p>}<p><Link className="text-link" href="/reservation/confirmation">Actualiser le statut</Link></p><Link className="button" href="/appartements">Voir les appartements</Link></main>;
}
