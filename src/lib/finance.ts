export type FinancialBooking={id:string;property_id:string;status:string;total:number|string;arrival:string;departure:string;created_at:string;guest_name?:string|null;guest_email?:string|null;paid_at?:string|null;due_now?:number|null;due_on_site?:number|null;stripe_session_id?:string|null};
export function paymentMode(b:FinancialBooking):'test'|'real'|'unknown'{return b.stripe_session_id?.startsWith('cs_test_')?'test':b.stripe_session_id?.startsWith('cs_live_')?'real':'unknown';}
export function financeTotals(rows:FinancialBooking[]){
 return rows.reduce((a,b)=>{
  const mode=paymentMode(b);const paid=b.paid_at&&Number.isSafeInteger(b.due_now)&&Number(b.due_now)>0?Number(b.due_now):0;
  if(paid){if(mode==='test')a.testPaid+=paid;else if(mode==='real')a.realPaid+=paid;else a.unclassifiedPaid+=paid;a.paidCount++;}
  if(b.status==='confirmed'){
   a.confirmedTotal+=Math.round(Number(b.total)*100);
   if(Number.isSafeInteger(b.due_on_site)&&Number(b.due_on_site)>0){if(mode==='test')a.testDue+=Number(b.due_on_site);else if(mode==='real')a.realDue+=Number(b.due_on_site);else a.unclassifiedDue+=Number(b.due_on_site);}
  }
  if(b.status==='pending')a.pending++;
  return a;
 },{testPaid:0,realPaid:0,unclassifiedPaid:0,testDue:0,realDue:0,unclassifiedDue:0,confirmedTotal:0,paidCount:0,pending:0});
}
export const money=(cents:number)=>(cents/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
export function financeMonth(b:FinancialBooking){const stamp=b.paid_at||b.created_at;const date=new Date(stamp);if(Number.isNaN(date.getTime()))return '';return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit'}).format(date);}
