import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { lookbooks } from './data';

const FeaturedLookbooks = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goNext = () => setActiveIndex((prev) => (prev + 1) % lookbooks.length);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + lookbooks.length) % lookbooks.length);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.lookbook-image',
        { scale: 1.05, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' }
      );
      gsap.fromTo(
        '.lookbook-content > *',
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 0.2 }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [activeIndex]);

  const activeLookbook = lookbooks[activeIndex];

  return (
    <section ref={sectionRef} className="bg-neutral-950 py-20">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white/70 text-xs uppercase tracking-[0.2em] rounded-full mb-3">
              Visual Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white">Featured Lookbooks</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={goPrev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={goNext}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Lookbook Display */}
        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Image Side */}
          <div className="lg:col-span-3 relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] rounded-2xl overflow-hidden">
            <img
              src={activeLookbook.image}
              alt={activeLookbook.title}
              className="lookbook-image w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

            {/* Lookbook Title Overlay */}
            <div className="absolute bottom-8 left-8">
              <span className="text-white/60 text-sm uppercase tracking-wider">{activeLookbook.subtitle}</span>
              <h3 className="text-4xl md:text-5xl font-black text-white">{activeLookbook.title}</h3>
            </div>

            {/* Progress Dots */}
            <div className="absolute bottom-8 right-8 flex gap-2">
              {lookbooks.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === activeIndex ? 'w-8 bg-white' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Products Side */}
          <div className="lg:col-span-2 lookbook-content flex flex-col">
            <p className="text-white/60 text-lg mb-6 leading-relaxed">
              {activeLookbook.description}
            </p>

            {/* Products */}
            <div className="space-y-4 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">Shop the Look</p>
              {activeLookbook.products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-white group-hover:text-white/80 transition-colors">
                      {product.name}
                    </p>
                    <p className="text-white/50">Rs. {product.price.toLocaleString()}</p>
                  </div>
                  <button className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110">
                    <ShoppingBag size={16} />
                  </button>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              to="/lookbook"
              className="mt-6 w-full py-4 bg-white text-black font-bold text-sm uppercase tracking-wider hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
            >
              View Full Lookbook
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedLookbooks;
