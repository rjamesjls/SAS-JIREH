import Link from 'next/link';
import {PropertyDisplay} from '@/components/property-display';
import { getCatalogue, propertyImageUrl } from '@/lib/catalogue';
import { PropertyCard } from './property-card';
export async function CatalogueSelection() {
  const result = await getCatalogue();
  return <section className="section container" id="appartements"><div className="section-heading" data-reveal="up"><div><p className="eyebrow">NOS APPARTEMENTS</p><h2>Trouvez votre prochain chez-vous.</h2></div><Link className="text-link" href="/appartements">Consulter le catalogue</Link></div>
    {result.unavailable ? <div className="empty-state"><h3>Le catalogue est momentanément indisponible.</h3><p>Contactez-nous pour connaître les possibilités de séjour.</p><a className="button" href="mailto:contact@sasjireh.com">Nous contacter</a></div> : result.properties.length === 0 ? <div className="empty-state"><h3>Nos appartements arrivent bientôt.</h3><p>Les nouvelles adresses seront présentées ici dès leur publication. Pour préparer votre séjour, échangeons par e-mail.</p><a className="button" href="mailto:contact@sasjireh.com">Nous contacter</a></div> : <PropertyDisplay>{result.properties.slice(0,3).map(p=>{const image=result.images.find(i=>i.property_id===p.id);return <PropertyCard key={p.id} property={p} image={image ? {url:propertyImageUrl(image.storage_path),alt:image.alt}:undefined}/>;})}</PropertyDisplay>}
  </section>;
}
