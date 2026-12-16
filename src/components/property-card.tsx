import {PropertyCover} from './property-cover';
import Link from 'next/link';
import { BedDouble, Users, MapPin } from 'lucide-react';
import type { Property } from '@/data/properties';
import { AmenityIcon } from './amenity-icon';
export function PropertyCard({ property, image, query = '',adminStatus,adminActions }: { property: Property; image?: { url: string; alt: string }; query?: string;adminStatus?:string;adminActions?:React.ReactNode }) {
 const unavailable=property.bookable===false;
 const href=adminStatus?`/admin/appartements/${property.id}`:`/appartements/${property.slug}${query}`;
  return <article className="property-card"><Link href={href} aria-label={`${adminStatus?'Modifier':'Découvrir'} ${property.name}`} className="property-cover-link"><PropertyCover image={image}/></Link>
    <div className="property-body"><p className="eyebrow small">{property.collection}</p>{adminStatus&&<p className={`status ${adminStatus}`}>{({draft:'Brouillon',published:'Publié',hidden:'Masqué'} as Record<string,string>)[adminStatus]||adminStatus}</p>}{unavailable&&<p className="status unavailable">Indisponible pour le moment</p>}<h3><Link href={href}>{property.name}</Link></h3><p className="location"><MapPin size={15}/>{property.public_location}</p>
    <div className="property-specs"><span><Users size={17}/>{property.capacity} voyageurs</span><span><BedDouble size={17}/>{property.bedrooms} chambre(s) · {property.beds} lit(s)</span></div>
    <ul className="card-amenities" aria-label="Équipements principaux">{property.amenities.slice(0,3).map(a=><li key={a}><AmenityIcon label={a} size={15}/>{a}</li>)}</ul><div className="property-bottom"><div><span className="price-label">À partir de</span><strong>{Number(property.base_price).toLocaleString('fr-FR')} € <small>/ nuit</small></strong></div><Link className="text-link" href={href}>{adminStatus?'Gérer l’appartement':'Voir l’appartement'}</Link></div>
    <p className="demo-price">{unavailable?'Contactez SAS JIREH pour en savoir plus.':'Disponibilité et montant total à vérifier selon vos dates.'}</p>{adminActions}</div></article>;
}
