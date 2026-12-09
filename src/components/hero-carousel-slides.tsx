'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

export type HeroSlide = { slug: string; name: string; location: string; price: number; image: string; alt: string };

const DELAY = 6000;

export function HeroCarouselSlides({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const count = slides.length;
  const go = useCallback((next: number) => setIndex((next + count) % count), [count]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const autoplay = count > 1 && !paused && !reducedMotion;
  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => go(index + 1), DELAY);
    return () => window.clearTimeout(timer);
  }, [autoplay, index, go]);

  return <div className="hero-carousel" role="region" aria-roledescription="carrousel" aria-label="Nos appartements"
    onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
    onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
    <div className="hero-carousel-track" aria-live={autoplay ? 'off' : 'polite'}>
      {slides.map((slide, i) => <Link key={slide.slug} href={`/appartements/${slide.slug}`}
        className={i === index ? 'hero-slide active' : 'hero-slide'} aria-hidden={i !== index} tabIndex={i === index ? 0 : -1}
        role="group" aria-roledescription="diapositive" aria-label={`${i + 1} sur ${count} : ${slide.name}`}>
        <Image src={slide.image} alt={slide.alt} fill sizes="(max-width: 800px) 100vw, 460px" priority={i === 0}/>
        <span className="hero-slide-caption">
          <span className="hero-slide-location"><MapPin size={14} aria-hidden="true"/>{slide.location}</span>
          <span className="hero-slide-name">{slide.name}</span>
          <span className="hero-slide-price">À partir de {slide.price.toLocaleString('fr-FR')} € <small>/ nuit</small></span>
        </span>
      </Link>)}
    </div>
    {count > 1 && <div className="hero-carousel-controls">
      <button type="button" onClick={() => go(index - 1)} aria-label="Appartement précédent"><ChevronLeft size={20}/></button>
      <div className="hero-carousel-dots">
        {slides.map((slide, i) => <button key={slide.slug} type="button" className={i === index ? 'active' : ''} onClick={() => go(i)}
          aria-label={`Afficher ${slide.name}`} aria-current={i === index}/>)}
      </div>
      <button type="button" onClick={() => go(index + 1)} aria-label="Appartement suivant"><ChevronRight size={20}/></button>
    </div>}
  </div>;
}
