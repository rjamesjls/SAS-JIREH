import 'server-only';
import Stripe from 'stripe';
import {createClient} from '@supabase/supabase-js';
export function stripe(){const key=process.env.STRIPE_SECRET_KEY;if(!key)throw new Error('Stripe non configuré');return new Stripe(key,{maxNetworkRetries:2,timeout:15000});}
export function paymentDatabase(){const key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!key)throw new Error('Accès serveur non configuré');return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,key,{auth:{persistSession:false,autoRefreshToken:false}});}
export function paymentReady(){return !!(process.env.STRIPE_SECRET_KEY?.startsWith('sk_test_')&&process.env.STRIPE_WEBHOOK_SECRET&&process.env.SUPABASE_SERVICE_ROLE_KEY&&process.env.BOOKING_SITE_URL&&process.env.BOOKING_CHECKOUT_ENABLED==='true');}
export function bookingOrigin(){const u=new URL(process.env.BOOKING_SITE_URL!);if(u.protocol!=='https:'&&!(u.protocol==='http:'&&['127.0.0.1','localhost'].includes(u.hostname)))throw new Error('Origine invalide');return u.origin;}
