'use client';
import { useEffect, useState } from 'react';
import './photo-picker.css';

export type SelectedPhoto = { file: File; alt: string };
const accept = 'image/jpeg,image/png,image/webp,image/avif';

function Preview({photo}: {photo: SelectedPhoto}) {
 const [url,setUrl]=useState('');
 useEffect(()=>{const value=URL.createObjectURL(photo.file);setUrl(value);return ()=>URL.revokeObjectURL(value);},[photo.file]);
 // Local file previews are not remote images and must not use the image optimizer.
 return url ? <img src={url} alt={photo.alt || photo.file.name} width={400} height={260}/> : null;
}

export function PhotoPicker({cover,gallery,onCover,onGallery,disabled}:{cover:SelectedPhoto|null;gallery:SelectedPhoto[];onCover:(photo:SelectedPhoto|null)=>void;onGallery:(photos:SelectedPhoto[])=>void;disabled:boolean}) {
 const [error,setError]=useState('');
 function valid(files:File[]) {
  if(files.some(f=>!accept.split(',').includes(f.type)||!f.size||f.size>10*1024*1024)){setError('Chaque photo doit être au format JPEG, PNG, WebP ou AVIF et peser au maximum 10 Mo.');return false;}
  setError('');return true;
 }
 return <section aria-labelledby="photos-heading">
  <h2 id="photos-heading">Photographies de l’appartement</h2>
  <p className="small-note">Importez vos photos HD : jusqu’à 10 Mo par photo. Elles seront optimisées pour le site, jusqu’à 2 200 pixels, sans agrandissement. Les originaux ne sont pas conservés.</p>
  <fieldset disabled={disabled} className="photo-fields">
   <label>Photo principale — affichée sur le catalogue<input type="file" accept={accept} onChange={e=>{const file=e.target.files?.[0];if(file&&valid([file]))onCover({file,alt:''});e.target.value='';}}/></label>
   {cover&&<div className="admin-photo-grid"><article><Preview photo={cover}/><label>Description de la photo principale<input value={cover.alt} maxLength={300} placeholder="Ex. Salon lumineux avec balcon" onChange={e=>onCover({...cover,alt:e.target.value})}/></label><button type="button" className="text-link" onClick={()=>onCover(null)}>Retirer la photo principale</button></article></div>}
   <label>Galerie — autres photos de la page de détail<input type="file" accept={accept} multiple onChange={e=>{const files=Array.from(e.target.files||[]);if(gallery.length+files.length>20)setError('Vous pouvez ajouter jusqu’à 20 photos à la galerie.');else if(valid(files))onGallery([...gallery,...files.map(file=>({file,alt:''}))]);e.target.value='';}}/></label>
   <div className="admin-photo-grid">{gallery.map((photo,index)=><article key={index}><Preview photo={photo}/><label>Description de la photo {index+1}<input value={photo.alt} maxLength={300} placeholder="Ex. Chambre avec lit double" onChange={e=>onGallery(gallery.map((p,i)=>i===index?{...p,alt:e.target.value}:p))}/></label><p>{photo.file.name}</p><button type="button" className="text-link" onClick={()=>onGallery(gallery.filter((_,i)=>i!==index))}>Retirer cette photo</button></article>)}</div>
  </fieldset>
  {error&&<p className="form-error" role="alert">{error}</p>}
 </section>;
}
