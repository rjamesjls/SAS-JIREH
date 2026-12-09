import { z } from 'zod';
const text=(max:number)=>z.string().trim().max(max);
const money=z.number().finite().min(0).max(999999.99);
export const propertySchema=z.object({
 name:text(150).min(1,'Le nom est obligatoire.'),slug:text(150).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/,'Utilisez des minuscules, chiffres et tirets.'),
 collection:text(150).min(1),status:z.enum(['draft','published','hidden']),public_location:text(200),summary:text(500),description:text(20000),rules:text(10000),
 capacity:z.number().int().min(1).max(30),bedrooms:z.number().int().min(0).max(30),beds:z.number().int().min(1).max(60),bathrooms:z.number().int().min(1).max(30),base_price:money.positive('Indiquez un prix supérieur à zéro.'),cleaning_fee:money,minimum_nights:z.number().int().min(1).max(365),
 check_in:z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),check_out:z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),amenities:text(3000),
}).strict().superRefine((p,ctx)=>{
 if(p.status!=='published')return;
 for(const key of ['public_location','summary','description'] as const) if(!p[key])ctx.addIssue({code:'custom',path:[key],message:'Obligatoire pour publier.'});
 for(const key of ['name','collection','public_location','summary','description','rules','amenities'] as const) if(/à compléter/i.test(p[key]))ctx.addIssue({code:'custom',path:[key],message:'Remplacez les indications « À compléter » avant de publier.'});
});
export type PropertyInput=z.infer<typeof propertySchema>;
export const uuid=z.string().uuid();
export const date=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>!Number.isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v,'Date invalide');
export const periodSchema=z.object({property_id:uuid,starts_on:date,ends_on:date,reason:text(1000).optional(),nightly_price:money.positive().optional(),minimum_nights:z.number().int().min(1).max(365).optional()}).strict().refine(p=>p.ends_on>p.starts_on,'La fin doit être après le début.');
