import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { mainCategories } from './data';

const CategoriesGrid = ({ activeTab }) => {
  const sectionRef = useRef(null);

  const displayCategories = activeTab === 'All'
    ? mainCategories
    : mainCategories.filter(cat => cat.name === activeTab);

  // Story descriptions for each category
  const stories = {
    men: "For the modern gentleman who values both style and substance.",
    women: "Embrace your unique beauty with pieces that tell your story.",
    kids: "Let them play, explore, and dream in comfort and style.",
    accessories: "The finishing touches that transform every outfit.",
    shoes: "Every journey starts with a single step. Make it count.",
    perfumes: "Scents that linger, memories that last forever."
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.story-card',
        { y: 80, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section ref={sectionRef} className="py-24 bg-[#FAF9F7]">
      <div className="container mx-auto px-6 md:px-12">
        {/* Editorial Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-6">
            <Sparkles size={16} className="text-amber-500" />
            <span className="text-sm font-medium tracking-[0.3em] uppercase text-neutral-500">
              Discover Your Style
            </span>
            <Sparkles size={16} className="text-amber-500" />
          </div>
          <h2 className="text-5xl md:text-7xl font-serif font-normal text-black mb-6">
            Our Collections
          </h2>
          <p className="text-lg text-neutral-500 max-w-xl mx-auto leading-relaxed">
            Every piece has a story. Every collection, a journey. Find the one that speaks to you.
          </p>
        </div>

        {/* Magazine-Style Grid */}
        <div className="space-y-20">
          {displayCategories.map((category, i) => (
            <div
              key={category.id}
              className={`story-card grid md:grid-cols-2 gap-8 md:gap-16 items-center ${
                i % 2 === 1 ? 'md:direction-rtl' : ''
              }`}
            >
              {/* Image Side - Stacked Images */}
              <div className={`relative ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                {/* Main Image */}
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-neutral-300/50">
                  <div className="aspect-[4/5]">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Floating Number - Top Left */}
                  <div className="absolute top-6 left-6 z-20">
                    <span className="text-8xl md:text-[100px] font-serif font-bold text-white/90 drop-shadow-2xl" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
                      0{i + 1}
                    </span>
                  </div>

                  {/* Floating Info Card - Bottom */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-black">{category.itemCount}+</p>
                        <p className="text-sm text-neutral-500">Products to explore</p>
                      </div>
                      <button className="w-11 h-11 rounded-full bg-red-50 flex items-center justify-center hover:bg-red-100 transition-colors">
                        <Heart size={18} className="text-red-400" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Background Decorative Image */}
                <div className={`absolute -z-10 w-4/5 h-4/5 rounded-3xl overflow-hidden opacity-30 ${
                  i % 2 === 1 ? '-right-8 -top-8' : '-left-8 -top-8'
                }`}>
                  <img
                    src={category.image}
                    alt=""
                    className="w-full h-full object-cover blur-sm"
                  />
                </div>
              </div>

              {/* Content Side - Story */}
              <div className={`py-8 ${i % 2 === 1 ? 'md:order-1 md:text-right' : ''}`}>
                {/* Category Label */}
                <span className="inline-block px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-full mb-6">
                  {category.name}
                </span>

                {/* Story Title */}
                <h3 className="text-4xl md:text-5xl font-serif text-black mb-6 leading-tight">
                  {category.description}
                </h3>

                {/* Story Text */}
                <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                  {stories[category.slug] || category.description}
                </p>

                {/* Subcategories as Story Elements */}
                <div className={`flex flex-wrap gap-3 mb-10 ${i % 2 === 1 ? 'md:justify-end' : ''}`}>
                  {category.subcategories.map((sub) => (
                    <Link
                      key={sub.id}
                      to={`/category/${category.slug}/${sub.slug}`}
                      className="group flex items-center gap-2 px-5 py-3 border border-neutral-200 rounded-full hover:border-black hover:bg-black hover:text-white transition-all duration-300"
                    >
                      <span className="text-sm font-medium">{sub.name}</span>
                      <span className="text-xs text-neutral-400 group-hover:text-white/60">({sub.itemCount})</span>
                    </Link>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  to={`/category/${category.slug}`}
                  className={`inline-flex items-center gap-3 text-black font-semibold group ${i % 2 === 1 ? 'flex-row-reverse' : ''}`}
                >
                  <span className="text-lg border-b-2 border-black pb-1 group-hover:pb-2 transition-all">
                    Explore Collection
                  </span>
                  <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ArrowRight size={22} className={i % 2 === 1 ? 'rotate-180' : ''} />
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesGrid;
