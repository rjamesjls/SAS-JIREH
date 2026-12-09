import { getCatalogue, propertyImageUrl } from '@/lib/catalogue';
import { HeroCarouselSlides, type HeroSlide } from './hero-carousel-slides';

// Carrousel des appartements publiés, affiché dans la section d’accueil.
// Rien n’est affiché si le catalogue est indisponible ou vide.
export async function HeroCarousel() {
  const { properties, images, unavailable } = await getCatalogue();
  if (unavailable) return null;
  const slides: HeroSlide[] = properties.flatMap(p => {
    const cover = images.filter(i => i.property_id === p.id).sort((a, b) => a.position - b.position)[0];
    return cover ? [{ slug: p.slug, name: p.name, location: p.public_location, price: Number(p.base_price), image: propertyImageUrl(cover.storage_path), alt: cover.alt }] : [];
  });
  if (slides.length === 0) return null;
  return <HeroCarouselSlides slides={slides}/>;
}
