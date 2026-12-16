import Link from 'next/link';
import {requireAdmin} from '@/lib/admin-auth';
import {propertyImageUrl} from '@/lib/catalogue';
import {PropertyCard} from '@/components/property-card';
import {PropertyDisplay} from '@/components/property-display';
import {BookableToggle} from '@/components/admin/bookable-toggle';
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|undefined>>}){
 const q=await searchParams;const {db}=await requireAdmin();
 const [properties,photos]=await Promise.all([db.from('properties').select('*').order('updated_at',{ascending:false}),db.from('property_images').select('property_id,storage_path,alt,position').order('position')]);
 if(properties.error||photos.error)throw new Error('Collection indisponible');
 const rows=properties.data.filter(p=>(!q.q||`${p.name} ${p.public_location}`.toLocaleLowerCase('fr').includes(q.q.toLocaleLowerCase('fr')))&&(!q.status||p.status===q.status));
 return <><div className="admin-heading"><div><p className="eyebrow">VOTRE COLLECTION</p><h1>Appartements</h1></div><Link className="button" href="/admin/appartements/nouveau">Ajouter un appartement</Link></div>
 <form className="admin-filters"><label>Rechercher<input name="q" defaultValue={q.q} placeholder="Nom ou localisation"/></label><label>Statut<select name="status" defaultValue={q.status}><option value="">Tous</option><option value="draft">Brouillon</option><option value="published">Publié</option><option value="hidden">Masqué</option></select></label><button className="button">Filtrer</button></form>
 <p role="status">{rows.length} appartement(s)</p>{rows.length?<PropertyDisplay storageKey="admin">{rows.map(p=>{const image=photos.data.find(i=>i.property_id===p.id);return <PropertyCard key={p.id} property={p} adminStatus={p.status} adminActions={<BookableToggle id={p.id} bookable={p.bookable!==false} compact/>} image={image?{url:propertyImageUrl(image.storage_path),alt:image.alt}:undefined}/>;})}</PropertyDisplay>:<div className="admin-panel">Aucun appartement pour ces critères.</div>}</>;
}
