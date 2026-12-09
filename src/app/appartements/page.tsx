import type { Metadata } from 'next';
import { getCatalogue, propertyImageUrl, publicDatabase } from '@/lib/catalogue';
import { PropertyCard } from '@/components/property-card';
import Link from 'next/link';
import {PropertyDisplay} from '@/components/property-display';
export const metadata: Metadata = {title:'Nos appartements | SAS JIREH',alternates:{canonical:'/appartements'},openGraph:{title:'Nos appartements | SAS JIREH',description:'Consultez les appartements meublés publiés par SAS JIREH.'}};
export default async function Catalogue({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const q=await searchParams; const value=(key:string)=>typeof q[key]==='string'?q[key] as string:'';
  const arrival=value('arrival'), departure=value('departure'), guests=value('guests'), location=value('location'), amenity=value('amenity'), price=value('price');
  const result=await getCatalogue(); let error=''; let availableIds:string[]|null=null;
  const validDate=(v:string)=>/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
  if ((arrival||departure)&&(!validDate(arrival)||!validDate(departure)||departure<=arrival)) error='Indiquez des dates valides, avec un départ après votre arrivée.';
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris'}).format(new Date());
  if (arrival && validDate(arrival) && arrival<today) error='La date d’arrivée ne peut pas être dans le passé.';
  if ((guests && (!Number.isInteger(Number(guests))||Number(guests)<1||Number(guests)>30)) || (price && (!Number.isFinite(Number(price))||Number(price)<0))) error='Vérifiez le nombre de voyageurs et le budget.';
  if (!error&&arrival&&departure&&!result.unavailable) {
    try {const {data,error:dbError}=await publicDatabase().rpc('available_property_ids',{arrival_date:arrival,departure_date:departure}); if(dbError) throw dbError; availableIds=(data as {id:string}[]).map(r=>r.id);} catch {error='La vérification des disponibilités est indisponible. Contactez-nous avant de réserver.';}
  }
  const locations=[...new Set(result.properties.map(p=>p.public_location))]; const amenities=[...new Set(result.properties.flatMap(p=>p.amenities))];
  const filtered=result.properties.filter(p=>(!guests||p.capacity>=Number(guests))&&(!location||p.public_location===location)&&(!amenity||p.amenities.includes(amenity))&&(!price||p.base_price<=Number(price))&&(!availableIds||availableIds.includes(p.id)));
  const stayQuery=arrival&&departure&&!error?'?'+new URLSearchParams({arrival,departure,guests:guests||'1'}):'';
  return <div className="container section"><p className="eyebrow">SAS JIREH · NOS ADRESSES</p><h1 className="page-title">Choisissez votre prochain séjour.</h1><p className="page-intro">Des appartements meublés, à découvrir selon vos envies et vos dates.</p>
    <form className="catalogue-filters" action="/appartements"><label>Arrivée<input type="date" name="arrival" defaultValue={arrival} min={today}/></label><label>Départ<input type="date" name="departure" defaultValue={departure} min={arrival||today}/></label><label>Voyageurs<input type="number" name="guests" min="1" max="30" defaultValue={guests}/></label><label>Localisation<select name="location" defaultValue={location}><option value="">Toutes les localisations</option>{locations.map(l=><option key={l}>{l}</option>)}</select></label><label>Équipement<select name="amenity" defaultValue={amenity}><option value="">Tous les équipements</option>{amenities.map(a=><option key={a}>{a}</option>)}</select></label><label>Budget par nuit maximum (€)<input type="number" name="price" min="0" step="0.01" defaultValue={price}/></label><button className="button">Rechercher</button><Link className="text-link" href="/appartements">Réinitialiser</Link></form>
    {error&&<p className="form-error" role="alert">{error}</p>}
    {result.unavailable ? <div className="empty-state"><h2>Catalogue momentanément indisponible</h2><p>Nous ne pouvons pas afficher les appartements pour le moment.</p><a href="mailto:contact@sasjireh.com" className="button">Nous contacter</a></div> : error ? <p className="page-intro">Corrigez votre recherche pour afficher les résultats.</p> : filtered.length ? <><p className="page-intro" role="status">{filtered.length} appartement(s){availableIds?' correspondant à vos dates':''}. Disponibilité à confirmer avant réservation.</p><PropertyDisplay>{filtered.map(p=>{const image=result.images.find(i=>i.property_id===p.id);return <PropertyCard key={p.id} property={p} image={image?{url:propertyImageUrl(image.storage_path),alt:image.alt}:undefined} query={stayQuery}/>;})}</PropertyDisplay></> : <div className="empty-state"><h2>{result.properties.length?'Aucun appartement pour ces critères.':'Nos appartements arrivent bientôt.'}</h2><p>{result.properties.length?'Essayez d’autres dates ou ajustez vos filtres.':'Les logements apparaîtront ici dès leur publication.'}</p><a className="button" href="mailto:contact@sasjireh.com">Parlons de votre séjour</a></div>}
  </div>;
}
