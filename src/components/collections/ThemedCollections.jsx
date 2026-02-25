import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { themedCollections } from './data';

const ThemedCollections = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.themed-card',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={gridRef} className="py-16 bg-neutral-50">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-black text-white text-xs uppercase tracking-[0.2em] rounded-full mb-3">
            Curated For You
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-black mb-3">Themed Collections</h2>
          <p className="text-neutral-500 max-w-lg mx-auto">
            Explore our carefully curated collections for every occasion and style
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {themedCollections.map((collection, i) => (
            <Link
              key={collection.id}
              to={`/collections/${collection.slug}`}
              className={`themed-card group relative overflow-hidden rounded-2xl ${
                i === 0 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              {/* Image */}
              <div className="relative aspect-[3/4]">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-60 group-hover:opacity-70 transition-opacity"
                  style={{ background: `linear-gradient(to top, ${collection.color}, transparent)` }}
                />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="inline-block text-white/70 text-xs uppercase tracking-wider mb-1">
                  {collection.tagline}
                </span>
                <h3 className="text-xl md:text-2xl font-black text-white mb-2">
                  {collection.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-sm">{collection.itemCount} items</span>
                  <span className="inline-flex items-center gap-1 text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Shop Now
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThemedCollections;
