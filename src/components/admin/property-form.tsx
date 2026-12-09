'use client';
import { useRef,useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { propertySchema,type PropertyInput } from '@/lib/admin-validation';
import { saveProperty,uploadPhoto } from '@/app/admin/actions';
import { PhotoPicker,type SelectedPhoto } from './photo-picker';
export function PropertyForm({id=null,initial,defaults}:{id?:string|null;initial?:PropertyInput;defaults?:Partial<PropertyInput>}){
 const router=useRouter();const [message,setMessage]=useState('');const [error,setError]=useState('');
 const [cover,setCover]=useState<SelectedPhoto|null>(null);const [gallery,setGallery]=useState<SelectedPhoto[]>([]);
 const [createdId,setCreatedId]=useState<string|null>(null);const savedId=useRef<string|null>(null);const uploaded=useRef(new Set<number>());
 const uncertain=useRef(false);
 const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<PropertyInput>({resolver:zodResolver(propertySchema),defaultValues:initial||defaults||{collection:'Au Royaume de Naina',status:'draft',amenities:'',rules:'',summary:'',description:'',public_location:''}});
 const field=(key:keyof PropertyInput,label:string,type='text')=><label key={key}>{label}<input {...register(key,{valueAsNumber:type==='number'})} type={type} step={type==='number'?'any':undefined} aria-invalid={!!errors[key]}/>{errors[key]&&<span className="field-error">{errors[key]?.message}</span>}</label>;
 return <form className="admin-form admin-panel" onSubmit={handleSubmit(async values=>{
  setError('');setMessage('');
  if(uncertain.current){setError('L’envoi précédent a été interrompu. Ouvrez le brouillon ou la liste des appartements pour vérifier les éléments enregistrés avant de continuer.');return;}
  if(!id&&!cover&&(gallery.length>0||values.status==='published')){setError('Choisissez une photo principale pour le catalogue. Vous pouvez aussi enregistrer un brouillon sans photos.');return;}
  const photos=cover?[cover,...gallery]:[];
  if(!id&&photos.some(p=>!p.alt.trim())){setError('Ajoutez une description pour chaque photo.');return;}
  try{
   if(id){const result=await saveProperty(id,values);if(result.error)setError(result.error);else{setMessage(result.success||'Enregistré.');router.refresh();}return;}
   // Keep a new listing private until every selected photo has been stored.
   const result=await saveProperty(savedId.current,{...values,status:'draft'});
   if(result.error||!result.id){setError(result.error||'Enregistrement impossible.');return;}
   savedId.current=result.id;setCreatedId(result.id);
   for(let index=0;index<photos.length;index++){
    if(uploaded.current.has(index))continue;
    setMessage(`Envoi de la photo ${index+1} sur ${photos.length}…`);
    const data=new FormData();data.set('property_id',result.id);data.set('file',photos[index].file);data.set('alt',photos[index].alt);
    const photoResult=await uploadPhoto({},data);
    if(photoResult.error){setMessage('');setError(`Appartement conservé en brouillon. Photo ${index+1} : ${photoResult.error} Réessayez ou ouvrez le brouillon pour modifier les photos.`);return;}
    uploaded.current.add(index);
   }
   const final=await saveProperty(result.id,values);
   if(final.error){setMessage('');setError(final.error+' L’appartement et les photos sont conservés en brouillon.');return;}
   router.replace(`/admin/appartements/${result.id}`);router.refresh();
  }catch{uncertain.current=true;setMessage('');setError('Connexion interrompue. Vérifiez le brouillon ou la liste des appartements avant de réessayer : certains éléments peuvent avoir été enregistrés.');}
 })}>
 <h2>Présentation</h2>{!id&&<p className="small-note">Les textes sont entièrement rédigés et librement modifiables. Les capacités, équipements et tarifs sont des valeurs proposées à vérifier avant publication : 2 voyageurs, 1 chambre, 1 lit, 1 salle de bain, 100 € par nuit, 30 € de ménage et 2 nuits minimum. Arrivée à 12 h, départ à 11 h 30. Renseignez la ville et le quartier si vous souhaitez les afficher.</p>}<div className="form-grid">{field('name','Nom de l’appartement')}{field('slug','Adresse de page (ex. appartement-naina)')}{field('collection','Collection')}{field('public_location','Localisation publique — sans adresse exacte')}</div>
 {(['summary','description','rules','amenities'] as const).map(key=><label key={key}>{({summary:'Résumé',description:'Description complète',rules:'Règles du logement',amenities:'Équipements — un par ligne'})[key]}<textarea rows={key==='description'?7:4} {...register(key)} aria-invalid={!!errors[key]}/>{errors[key]&&<span className="field-error">{errors[key]?.message}</span>}</label>)}
 {!id&&<PhotoPicker cover={cover} gallery={gallery} onCover={setCover} onGallery={setGallery} disabled={isSubmitting||!!createdId}/>}
 {createdId&&<p className="small-note">Le brouillon est enregistré. <Link className="text-link" href={`/admin/appartements/${createdId}`}>Ouvrir le brouillon et gérer ses photos</Link>. Si l’envoi a échoué, les photos déjà envoyées sont conservées.</p>}
 <h2>Capacité et tarifs</h2><div className="form-grid">{field('capacity','Voyageurs maximum','number')}{field('bedrooms','Chambres','number')}{field('beds','Lits','number')}{field('bathrooms','Salles de bain','number')}{field('base_price','Prix de base par nuit (€)','number')}{field('cleaning_fee','Frais de ménage (€)','number')}{field('minimum_nights','Durée minimale (nuits)','number')}{field('check_in','Heure d’arrivée','time')}{field('check_out','Heure de départ','time')}<label>Publication<select {...register('status')}><option value="draft">Brouillon — non visible</option><option value="published">Publié — visible sur le site</option><option value="hidden">Masqué — non visible</option></select></label></div><p className="small-note">Vérifiez les descriptions, tarifs et photographies avant de publier. Aucune adresse exacte ne doit figurer dans les champs publics.</p>{error&&<p className="form-error" role="alert">{error}</p>}{message&&<p role="status">{message}</p>}<button className="button" disabled={isSubmitting}>{isSubmitting?'Enregistrement…':'Enregistrer l’appartement'}</button></form>;
}
