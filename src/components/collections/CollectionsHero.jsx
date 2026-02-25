import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { mainCategories } from './data';

const CollectionsHero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Simple smooth fade-in animations
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo(
        '.hero-bg-image',
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 0.4, duration: 1.2 }
      )
      .fromTo(
        '.hero-breadcrumb',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.6'
      )
      .fromTo(
        '.hero-title',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7 },
        '-=0.3'
      )
      .fromTo(
        '.hero-content',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.4'
      )
      .fromTo(
        '.quick-link',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06 },
        '-=0.3'
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-[70vh] bg-neutral-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1920"
          alt=""
          className="hero-bg-image w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-[70vh] flex flex-col justify-end pt-28 pb-16">
        <div className="container mx-auto px-6 md:px-12">
          {/* Breadcrumb */}
          <div className="hero-breadcrumb flex items-center gap-2 text-sm text-white/40 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Collections</span>
          </div>

          {/* Title */}
          <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-6">
            Shop All<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
              Collections
            </span>
          </h1>

          {/* Description */}
          <div className="hero-content max-w-lg mb-10">
            <p className="text-lg text-white/60 leading-relaxed">
              Explore our complete range of categories and curated collections. Find your perfect style.
            </p>
          </div>

          {/* Quick Category Links */}
          <div className="flex flex-wrap gap-3">
            {mainCategories.slice(0, 5).map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="quick-link group flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium hover:bg-white hover:text-black transition-all"
              >
                {cat.name}
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/30 uppercase tracking-[0.3em]">Scroll to Explore</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
};

export default CollectionsHero;
