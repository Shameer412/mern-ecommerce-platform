import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const flashDeals = [
  {
    id: 1,
    name: 'Premium Leather Jacket',
    price: 24900,
    originalPrice: 45000,
    discount: 45,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=600',
    stock: 5
  },
  {
    id: 2,
    name: 'Designer Handbag',
    price: 19900,
    originalPrice: 42000,
    discount: 53,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600',
    stock: 3
  },
  {
    id: 3,
    name: 'Cashmere Sweater',
    price: 12900,
    originalPrice: 28000,
    discount: 54,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600',
    stock: 8
  },
  {
    id: 4,
    name: 'Classic Watch',
    price: 29900,
    originalPrice: 55000,
    discount: 46,
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&q=80&w=600',
    stock: 2
  },
];

const FlashDeals = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.flash-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-neutral-950">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <Zap size={20} className="text-black" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-white">Flash Deals</h2>
              <p className="text-white/50 text-sm">Limited stock, maximum savings</p>
            </div>
          </div>
          <a href="#products" className="hidden md:flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm font-medium">
            View All
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {flashDeals.map((deal) => (
            <div
              key={deal.id}
              className="flash-card group bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Discount Badge */}
                <div className="absolute top-3 left-3 px-3 py-1.5 bg-white text-black text-xs font-bold rounded-full">
                  -{deal.discount}%
                </div>
                {/* Stock Warning */}
                <div className="absolute bottom-3 left-3 right-3 px-3 py-2 bg-black/80 backdrop-blur-sm rounded-lg">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/60">Only</span>
                    <span className="text-white font-bold">{deal.stock} left</span>
                  </div>
                  <div className="mt-1.5 w-full h-1 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full"
                      style={{ width: `${(deal.stock / 10) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h4 className="font-semibold text-white mb-2 line-clamp-1">{deal.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white">Rs. {deal.price.toLocaleString()}</span>
                  <span className="text-sm text-white/40 line-through">Rs. {deal.originalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlashDeals;
