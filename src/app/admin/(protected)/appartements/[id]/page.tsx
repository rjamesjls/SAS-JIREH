import Image from 'next/image';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin-auth';
import { uuid,type PropertyInput } from '@/lib/admin-validation';
import { PropertyForm } from '@/components/admin/property-form';
import { PhotoUpload,PhotoEdit,PrivateForm } from '@/components/admin/forms';
import { propertyImageUrl } from '@/lib/catalogue';
import { BookableToggle } from '@/components/admin/bookable-toggle';
export default async function Page({params}:{params:Promise<{id:string}>}){
 const {db}=await requireAdmin();const {id}=await params;if(!uuid.safeParse(id).success)notFound();
 const [{data:p,error},{data:images,error:imageError},details]=await Promise.all([db.from('properties').select('*').eq('id',id).maybeSingle(),db.from('property_images').select('*').eq('property_id',id).order('position'),db.rpc('admin_get_property_details',{property_id:id})]);if(error||imageError)throw new Error('Appartement indisponible');if(!p)notFound();
 const initial:PropertyInput={name:p.name,slug:p.slug,collection:p.collection,status:p.status,public_location:p.public_location,summary:p.summary,description:p.description,rules:p.rules,capacity:p.capacity,bedrooms:p.bedrooms,beds:p.beds,bathrooms:p.bathrooms,base_price:Number(p.base_price),cleaning_fee:Number(p.cleaning_fee),minimum_nights:p.minimum_nights,check_in:p.check_in.slice(0,5),check_out:p.check_out.slice(0,5),amenities:p.amenities.join('\n')};
 return <><p className="eyebrow">MODIFIER UN APPARTEMENT</p><h1>{p.name}</h1><p className="admin-intro">Enregistrez chaque section séparément.</p><section className="admin-panel"><h2>Réservation en ligne</h2><BookableToggle id={id} bookable={p.bookable!==false}/></section><PropertyForm id={id} initial={initial}/><section className="admin-panel"><h2>Informations privées</h2>{details.error?<p role="alert">La migration administration doit être installée pour gérer l’adresse exacte et les notes privées.</p>:<PrivateForm id={id} initial={details.data?.[0]||{administrative_address:'',internal_notes:''}}/>}</section><section className="admin-panel"><h2>Photographies</h2><PhotoUpload propertyId={id}/><div className="admin-photo-grid">{images?.map(i=><article key={i.id}><Image src={propertyImageUrl(i.storage_path)} alt={i.alt} width={400} height={260}/><PhotoEdit image={i}/></article>)}</div></section></>;
}
