import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { collections } from './data';

const CollectionsGrid = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.collection-card',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="collections-grid" ref={gridRef} className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="inline-block px-4 py-2 bg-neutral-100 text-neutral-600 text-xs uppercase tracking-[0.2em] rounded-full mb-4">
              Browse All
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-black">All Collections</h2>
          </div>
          <p className="hidden md:block text-neutral-500 max-w-sm text-right">
            {collections.length} curated collections to explore
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection, i) => (
            <Link
              key={collection.id}
              to={`/collections/${collection.slug}`}
              className={`collection-card group relative overflow-hidden rounded-2xl ${
                collection.featured && i === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative ${
                collection.featured && i === 0 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-[4/5]'
              }`}>
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                {collection.featured && (
                  <span className="inline-block px-3 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-wider mb-3">
                    Featured
                  </span>
                )}
                <h3 className={`font-black text-white mb-2 ${
                  collection.featured && i === 0 ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'
                }`}>
                  {collection.name}
                </h3>
                <p className="text-white/70 text-sm mb-4 line-clamp-2">
                  {collection.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-sm">{collection.itemCount} items</span>
                  <span className="inline-flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-3 transition-all">
                    Explore
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsGrid;
