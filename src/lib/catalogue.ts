import 'server-only';
import { createClient } from '@supabase/supabase-js';
import type { Property, PropertyImage } from '@/data/properties';
export function publicDatabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('Configuration Supabase absente');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store', signal: AbortSignal.timeout(10000) }) } });
}
const columns = 'id,slug,name,collection,public_location,capacity,bedrooms,beds,bathrooms,base_price,cleaning_fee,minimum_nights,summary,description,rules,check_in,check_out,amenities,bookable';
export async function getCatalogue(): Promise<{ properties: Property[]; images: PropertyImage[]; unavailable: boolean }> {
  try {
    const db = publicDatabase();
    const [properties, images] = await Promise.all([
      db.from('properties').select(columns).eq('status', 'published').order('name'),
      db.from('property_images').select('id,property_id,storage_path,alt,position').order('position'),
    ]);
    if (properties.error || images.error) throw new Error('Catalogue inaccessible');
    return { properties: properties.data as Property[], images: images.data as PropertyImage[], unavailable: false };
  } catch { return { properties: [], images: [], unavailable: true }; }
}
export function propertyImageUrl(path: string) {
  return `${new URL(process.env.NEXT_PUBLIC_SUPABASE_URL!).origin}/storage/v1/object/public/property-photos/${path.split('/').map(encodeURIComponent).join('/')}`;
}
