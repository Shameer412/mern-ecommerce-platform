import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const categoryDeals = [
  {
    id: 'men',
    name: 'Men',
    discount: 'Up to 50% Off',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800',
    items: 45
  },
  {
    id: 'women',
    name: 'Women',
    discount: 'Up to 55% Off',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800',
    items: 68
  },
  {
    id: 'shoes',
    name: 'Shoes',
    discount: 'Up to 45% Off',
    image: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?auto=format&fit=crop&q=80&w=800',
    items: 32
  },
  {
    id: 'accessories',
    name: 'Accessories',
    discount: 'Up to 60% Off',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    items: 56
  },
];

const CategoryDeals = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.category-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-neutral-100 rounded-full text-xs font-bold uppercase tracking-wider text-neutral-600 mb-4">
            Shop by Category
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-black">
            Deals by Category
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categoryDeals.map((cat) => (
            <Link
              key={cat.id}
              to={`#products`}
              className="category-card group relative aspect-[3/4] rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="px-3 py-1.5 bg-white text-black text-[10px] font-bold uppercase rounded-full w-fit mb-3">
                  {cat.discount}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{cat.name}</h3>
                <p className="text-white/60 text-sm mb-4">{cat.items} items</p>
                <div className="flex items-center gap-2 text-white text-sm font-medium group-hover:gap-3 transition-all">
                  Shop Now
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryDeals;
