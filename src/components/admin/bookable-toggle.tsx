'use client';
import { useState,useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { setBookable } from '@/app/admin/actions';

// Rend un appartement réservable ou non, sans le retirer du site.
export function BookableToggle({id,bookable,compact=false}:{id:string;bookable:boolean;compact?:boolean}){
 const router=useRouter();const [pending,start]=useTransition();const [error,setError]=useState('');const [message,setMessage]=useState('');
 function toggle(){
  setError('');setMessage('');
  start(async()=>{try{const r=await setBookable(id,!bookable);if(r.error)setError(r.error);else{setMessage(r.success||'');router.refresh();}}catch{setError('Connexion interrompue. Réessayez.');}});
 }
 return <div className={compact?'bookable-toggle bookable-toggle--compact':'bookable-toggle'}>
  {!compact&&<p className="small-note">{bookable?'Les voyageurs peuvent réserver cet appartement en ligne.':'Cet appartement reste visible sur le site, mais affiche « Cet appartement est indisponible pour le moment. Veuillez contacter SAS JIREH pour en savoir plus. » à la place de la réservation.'}</p>}
  <button type="button" className={bookable?'button button-outline':'button'} onClick={toggle} disabled={pending} aria-pressed={!bookable}>
   {pending?'Enregistrement…':bookable?'Rendre indisponible':'Rendre de nouveau réservable'}
  </button>
  {error&&<p className="form-error" role="alert">{error}</p>}{message&&!compact&&<p role="status">{message}</p>}
 </div>;
}
