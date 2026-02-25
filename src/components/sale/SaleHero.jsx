import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Percent, Clock } from 'lucide-react';
import { saleProducts } from './data';

const SaleHero = () => {
  const heroRef = useRef(null);

  const maxDiscount = Math.max(...saleProducts.map(p => p.discount));
  const totalSavings = saleProducts.reduce((a, p) => a + (p.originalPrice - p.price), 0);

  // Countdown Timer
  const [time, setTime] = useState({ d: 2, h: 18, m: 45, s: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { d, h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; d--; }
        if (d < 0) { d = 0; h = 0; m = 0; s = 0; }
        return { d, h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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
        '.countdown-item',
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.08 },
        '-=0.3'
      )
      .fromTo(
        '.hero-stat',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
        '-=0.2'
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-[80vh] bg-neutral-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1920"
          alt=""
          className="hero-bg-image w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent" />
        <div className="absolute inset-0 bg-neutral-950/50" />
      </div>

      {/* Content - Centered */}
      <div className="relative z-10 min-h-[80vh] flex items-center justify-center pt-32 pb-24">
        <div className="container mx-auto px-6 md:px-12 text-center">
          {/* Breadcrumb */}
          <div className="hero-breadcrumb flex items-center justify-center gap-2 text-sm text-white/40 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Sale</span>
          </div>

          {/* Badge */}
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full mb-6">
            <Percent size={14} className="text-white" />
            <span className="text-xs font-bold uppercase tracking-wider text-white/80">Up to {maxDiscount}% Off</span>
          </div>

          {/* Title */}
          <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-4">
            Season{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
              Sale
            </span>
          </h1>

          {/* Discount */}
          <div className="hero-desc flex items-baseline justify-center gap-3 mb-6">
            <span className="text-6xl md:text-7xl font-black text-white">{maxDiscount}%</span>
            <span className="text-xl text-white/50 uppercase tracking-widest">Off</span>
          </div>

          {/* Description */}
          <p className="hero-desc text-lg text-white/60 leading-relaxed max-w-xl mx-auto mb-10">
            Premium styles at unbeatable prices. Limited time only.
          </p>

          {/* Countdown Timer */}
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-12">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Clock size={16} />
              <span>Ends in:</span>
            </div>
            {[
              { v: time.d, l: 'Days' },
              { v: time.h, l: 'Hrs' },
              { v: time.m, l: 'Min' },
              { v: time.s, l: 'Sec' },
            ].map((item, idx) => (
              <div key={idx} className="countdown-item text-center">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center mb-1">
                  <span className="text-xl md:text-2xl font-bold text-white">
                    {item.v.toString().padStart(2, '0')}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-white/40">{item.l}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 md:gap-12">
            <div className="hero-stat text-center">
              <p className="text-2xl md:text-3xl font-black text-white">{saleProducts.length}</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">Items on Sale</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="hero-stat text-center">
              <p className="text-2xl md:text-3xl font-black text-white">{maxDiscount}%</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">Max Discount</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="hero-stat text-center">
              <p className="text-2xl md:text-3xl font-black text-white">Rs. {(totalSavings / 1000).toFixed(0)}K+</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">Total Savings</p>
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

export default SaleHero;
