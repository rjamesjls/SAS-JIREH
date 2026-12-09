import {z} from 'zod';
const date=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>!Number.isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v);
export const staySchema=z.object({property:z.string().uuid(),arrival:date,departure:date,guests:z.number().int().min(1).max(30)}).strict().refine(v=>v.departure>v.arrival,'Dates invalides');
export const checkoutSchema=z.object({stay:staySchema,name:z.string().trim().min(1).max(150),email:z.string().trim().email().max(254).toLowerCase(),phone:z.string().trim().min(5).max(40),plan:z.enum(['full','deposit']),request:z.string().uuid(),expectedTotal:z.number().int().positive(),expectedDue:z.number().int().positive(),accepted:z.literal(true)}).strict();
export type Quote={nights:number;nights_cents:number;cleaning_cents:number;total_cents:number;deposit_eligible:boolean;deposit_cents:number};
export function amounts(q:Quote,plan:'full'|'deposit'){
 if(plan==='deposit'&&!q.deposit_eligible)throw new Error('Acompte indisponible');
 const now=plan==='deposit'?q.deposit_cents:q.total_cents;
 return {now,later:q.total_cents-now};
}
export const euros=(cents:number)=>(cents/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
