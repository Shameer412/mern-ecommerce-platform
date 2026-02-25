import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { lookbooks } from './data';

const LookbookSection = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.lookbook-image',
        { scale: 1.1 },
        { scale: 1, duration: 1.2, ease: 'power2.out' }
      );
      gsap.fromTo(
        '.lookbook-content > *',
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out', delay: 0.3 }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [activeIndex]);

  const activeLookbook = lookbooks[activeIndex];

  return (
    <section ref={sectionRef} className="bg-neutral-100 py-20">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-black text-white text-xs uppercase tracking-[0.2em] rounded-full mb-4">
            Visual Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-black mb-4">Lookbooks</h2>
          <p className="text-neutral-500 max-w-lg mx-auto">
            Discover complete looks curated by our styling team
          </p>
        </div>

        {/* Lookbook Display */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Image Side */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
            <img
              src={activeLookbook.image}
              alt={activeLookbook.title}
              className="lookbook-image w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Lookbook Selector */}
            <div className="absolute bottom-6 left-6 right-6 flex gap-2">
              {lookbooks.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`flex-1 h-1 rounded-full transition-all ${
                    i === activeIndex ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Content Side */}
          <div className="lookbook-content lg:pl-8">
            <span className="inline-block text-sm text-neutral-400 uppercase tracking-wider mb-2">
              {activeLookbook.subtitle}
            </span>
            <h3 className="text-4xl md:text-5xl font-black text-black mb-4">
              {activeLookbook.title}
            </h3>
            <p className="text-lg text-neutral-600 mb-8 max-w-md">
              {activeLookbook.description}
            </p>

            {/* Products in Lookbook */}
            <div className="space-y-4 mb-8">
              <p className="text-sm font-bold uppercase tracking-wider text-neutral-400">Featured Products</p>
              {activeLookbook.products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 bg-white rounded-xl hover:shadow-lg transition-shadow cursor-pointer group"
                >
                  <div>
                    <p className="font-semibold text-black group-hover:text-neutral-600 transition-colors">
                      {product.name}
                    </p>
                    <p className="text-neutral-500">Rs. {product.price.toLocaleString()}</p>
                  </div>
                  <button className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ShoppingBag size={16} />
                  </button>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-bold text-sm uppercase tracking-wider hover:bg-neutral-800 transition-colors">
              Shop This Look
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LookbookSection;
