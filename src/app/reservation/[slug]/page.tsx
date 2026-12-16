import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getCatalogue} from '@/lib/catalogue';
import {paymentReady} from '@/lib/payments';
import {BookingForm} from '@/components/booking-form';
import {UNAVAILABLE_MESSAGE} from '@/lib/unavailable';
import '../reservation.css';
export const metadata={title:'Réserver votre séjour | SAS JIREH',robots:{index:false,follow:false}};
export default async function Page({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const {slug}=await params;const q=await searchParams;const d=(k:string)=>{const v=q[k];return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)?v:'';};const initial={arrival:d('arrival'),departure:d('departure')};if(!initial.arrival||initial.departure<=initial.arrival){initial.arrival='';initial.departure='';}const result=await getCatalogue();
 if(result.unavailable)return <main className="container section"><h1>Réservation momentanément indisponible</h1><p>Veuillez réessayer dans quelques instants.</p></main>;
 const p=result.properties.find(p=>p.slug===slug);if(!p)notFound();
 return <main className="container section"><Link href={`/appartements/${p.slug}`} className="text-link">Retour à l’appartement</Link><p className="eyebrow">AU ROYAUME DE NAINA</p><h1 className="page-title">Réservez votre séjour</h1><p className="page-intro">{p.name} · Jusqu’à {p.capacity} voyageurs · Arrivée {p.check_in.slice(0,5)} · Départ {p.check_out.slice(0,5)}</p>{p.bookable===false?<section className="booking-panel"><p role="status" className="booking-notice unavailable-notice">{UNAVAILABLE_MESSAGE}</p><p><a className="button" href={`mailto:contact@sasjireh.com?subject=${encodeURIComponent('Demande de séjour — '+p.name)}`}>Contacter SAS JIREH</a></p></section>:<BookingForm property={p.id} capacity={p.capacity} enabled={paymentReady()} rules={p.rules} minimumNights={p.minimum_nights} initial={initial}/>}</main>;
}
