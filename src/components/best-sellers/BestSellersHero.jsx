import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { TrendingUp } from 'lucide-react';
import { bestSellersProducts } from './data';

const BestSellersHero = () => {
  const heroRef = useRef(null);

  const totalSold = bestSellersProducts.reduce((a, p) => a + p.sold, 0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo(
        '.hero-bg-image',
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 0.35, duration: 1.2 }
      )
      .fromTo(
        '.hero-breadcrumb',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.6'
      )
      .fromTo(
        '.hero-badge',
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5 },
        '-=0.3'
      )
      .fromTo(
        '.hero-title',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7 },
        '-=0.3'
      )
      .fromTo(
        '.hero-desc',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.4'
      )
      .fromTo(
        '.hero-stat',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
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
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920"
          alt=""
          className="hero-bg-image w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent" />
        <div className="absolute inset-0 bg-neutral-950/50" />
      </div>

      {/* Content - Centered */}
      <div className="relative z-10 min-h-[70vh] flex items-center justify-center pt-32 pb-32">
        <div className="container mx-auto px-6 md:px-12 text-center">
          {/* Breadcrumb */}
          <div className="hero-breadcrumb flex items-center justify-center gap-2 text-sm text-white/40 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Best Sellers</span>
          </div>

          {/* Badge */}
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full mb-6">
            <TrendingUp size={14} className="text-white" />
            <span className="text-xs font-bold uppercase tracking-wider text-white/80">Top Selling</span>
          </div>

          {/* Title */}
          <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-6">
            Best{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
              Sellers
            </span>
          </h1>

          {/* Description */}
          <p className="hero-desc text-lg text-white/60 leading-relaxed max-w-xl mx-auto mb-10">
            Our most loved products, handpicked based on customer reviews and sales performance.
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 md:gap-12">
            <div className="hero-stat text-center">
              <p className="text-3xl md:text-4xl font-black text-white">{bestSellersProducts.length}</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">Products</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="hero-stat text-center">
              <p className="text-3xl md:text-4xl font-black text-white">{(totalSold / 1000).toFixed(1)}K+</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">Sold</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="hero-stat text-center">
              <p className="text-3xl md:text-4xl font-black text-white">4.8★</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/30 uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
};

export default BestSellersHero;
