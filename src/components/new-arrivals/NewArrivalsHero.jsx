import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ShoppingBag } from 'lucide-react';
import { allNewArrivals, categories } from './data';

const NewArrivalsHero = () => {
  const heroRef = useRef(null);

  // Hero animation on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-content > *',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
      );
      gsap.fromTo(
        '.hero-image',
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-[85vh] bg-neutral-950 overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920"
          alt=""
          className="hero-image w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-[85vh] flex items-center pt-28 pb-16">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left - Text Content */}
            <div className="hero-content max-w-xl">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm text-white/40 mb-6">
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <span>/</span>
                <span className="text-white">New Arrivals</span>
              </div>

              {/* Badge */}
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm text-white/80 text-xs uppercase tracking-[0.2em] rounded-full mb-6">
                ✦ Fresh This Season
              </span>

              {/* Title */}
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-6">
                New<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
                  Arrivals
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-8 max-w-md">
                Discover our latest collection of premium fashion pieces. Curated styles for the modern individual.
              </p>

              {/* Stats */}
              <div className="flex items-center gap-8 mb-10">
                <div>
                  <p className="text-3xl md:text-4xl font-black text-white">{allNewArrivals.length}+</p>
                  <p className="text-sm text-white/40 uppercase tracking-wider">New Items</p>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div>
                  <p className="text-3xl md:text-4xl font-black text-white">{categories.length - 1}</p>
                  <p className="text-sm text-white/40 uppercase tracking-wider">Categories</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-white text-black font-bold text-sm uppercase tracking-wider hover:bg-neutral-200 transition-colors flex items-center gap-2"
                >
                  <ShoppingBag size={18} />
                  Shop Collection
                </button>
                <Link
                  to="/categories"
                  className="px-8 py-4 border border-white/30 text-white font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-all"
                >
                  Browse Categories
                </Link>
              </div>
            </div>

            {/* Right - Featured Products Preview (Desktop) */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                {allNewArrivals.slice(0, 3).map((product, i) => (
                  <div
                    key={product.id}
                    className={`relative group overflow-hidden rounded-xl ${
                      i === 0 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                      <p className="text-white font-bold text-sm">{product.name}</p>
                      <p className="text-white/70 text-sm">Rs. {product.price.toLocaleString()}</p>
                    </div>
                    {i === 0 && (
                      <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
                        Featured
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/30 uppercase tracking-[0.3em]">Scroll to Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
};

export default NewArrivalsHero;
