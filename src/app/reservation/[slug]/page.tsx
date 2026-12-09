import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getCatalogue} from '@/lib/catalogue';
import {paymentReady} from '@/lib/payments';
import {BookingForm} from '@/components/booking-form';
import '../reservation.css';
export const metadata={title:'Réserver votre séjour | SAS JIREH',robots:{index:false,follow:false}};
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const result=await getCatalogue();
 if(result.unavailable)return <main className="container section"><h1>Réservation momentanément indisponible</h1><p>Veuillez réessayer dans quelques instants.</p></main>;
 const p=result.properties.find(p=>p.slug===slug);if(!p)notFound();
 return <main className="container section"><Link href={`/appartements/${p.slug}`} className="text-link">Retour à l’appartement</Link><p className="eyebrow">AU ROYAUME DE NAINA</p><h1 className="page-title">Réservez votre séjour</h1><p className="page-intro">{p.name} · Jusqu’à {p.capacity} voyageurs · Arrivée {p.check_in.slice(0,5)} · Départ {p.check_out.slice(0,5)}</p><BookingForm property={p.id} capacity={p.capacity} enabled={paymentReady()} rules={p.rules}/></main>;
}
