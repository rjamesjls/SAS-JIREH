'use client';
import {useActionState,useState} from 'react';
import {saveBookingSettings} from '@/app/admin/booking-settings-actions';
export function BookingSettingsForm({enabled,minimum}:{enabled:boolean;minimum:number|null}){
 const [state,action,pending]=useActionState(saveBookingSettings,{});const [checked,setChecked]=useState(enabled);
 return <form action={action} className="admin-form"><label>Autoriser l’acompte<select value={checked?'yes':'no'} onChange={e=>setChecked(e.target.value==='yes')}><option value="no">Non — paiement intégral</option><option value="yes">Oui — au choix du visiteur</option></select></label>{checked&&<input type="hidden" name="enabled" value="on"/>}<label>À partir de combien de nuits ?<input name="minimum" type="number" min={1} max={365} defaultValue={minimum??''} required={checked}/></label><p>Le visiteur paie 50 % du montant des nuits en ligne. Les autres 50 % et le ménage sont payés sur place. Le paiement intégral, ménage compris, reste toujours disponible.</p>{state.error&&<p role="alert">{state.error}</p>}{state.success&&<p role="status">{state.success}</p>}<button className="button" disabled={pending}>{pending?'Enregistrement…':'Enregistrer les règles de paiement'}</button></form>;
}
