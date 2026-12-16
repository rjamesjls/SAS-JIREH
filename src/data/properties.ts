export type Property = {
  id: string; slug: string; name: string; collection: string; public_location: string;
  capacity: number; bedrooms: number; beds: number; bathrooms: number;
  base_price: number; cleaning_fee: number; minimum_nights: number;
  summary: string; description: string; rules: string;
  check_in: string; check_out: string; amenities: string[];
  /** false : visible sur le site mais non réservable pour le moment. */
  bookable?: boolean;
};
export type PropertyImage = { id: string; property_id: string; storage_path: string; alt: string; position: number };
