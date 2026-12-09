import 'server-only';
import {requireAdmin} from '@/lib/admin-auth';
import type {FinancialBooking} from './finance';
export async function readFinance(){
 const {db}=await requireAdmin();const rows:FinancialBooking[]=[];
 // Supabase paginates responses: don't silently report only the first 1,000 rows.
 for(let start=0;;start+=500){const {data,error}=await db.from('bookings').select('id,property_id,status,total,arrival,departure,created_at,guest_name,guest_email,paid_at,due_now,due_on_site,stripe_session_id').order('created_at',{ascending:false}).order('id').range(start,start+499);if(error)throw new Error('Données financières indisponibles');rows.push(...data);if(data.length<500)break;}
 return rows;
}
