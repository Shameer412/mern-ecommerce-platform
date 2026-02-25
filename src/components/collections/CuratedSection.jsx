import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ShoppingBag, Heart, ChevronLeft, ChevronRight, Sparkles, TrendingUp } from 'lucide-react';
import api from '../../api/axios';

const CuratedSection = () => {
  const sectionRef = useRef(null);
  const [activeSection, setActiveSection] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [editorsPicks, setEditorsPicks] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newArrivalsResponse, trendingResponse] = await Promise.all([
          api.get('/products?newArrival=true&limit=8'),
          api.get('/products?trending=true&limit=8')
        ]);
        setEditorsPicks(newArrivalsResponse.data);
        setTrendingProducts(trendingResponse.data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load curated sections", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const curatedSections = [
    {
      id: 'editors-picks',
      title: "Editor's Picks",
      subtitle: 'Handpicked favorites',
      products: editorsPicks
    },
    {
      id: 'trending-now',
      title: 'Trending Now',
      subtitle: 'Most popular this week',
      products: trendingProducts
    },
  ];

  const currentSection = curatedSections[activeSection];
  const products = currentSection?.products || []; // Safe access

  const nextSlide = () => {
    if (products.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    if (products.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);
  };

  useEffect(() => {
    setCurrentSlide(0);
  }, [activeSection]);

  // Auto scroll every 4 seconds
  useEffect(() => {
    if (products.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [products.length, activeSection]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.slide-product',
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [currentSlide, activeSection]);

  // Get visible products (current + next 2)
  const getVisibleProducts = () => {
    const visible = [];
    for (let i = 0; i < 4; i++) {
      const index = (currentSlide + i) % products.length;
      visible.push({ ...products[index], displayIndex: i });
    }
    return visible;
  };

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          {/* Toggle Tabs */}
          <div className="inline-flex items-center gap-2 p-1.5 bg-neutral-100 rounded-full mb-6">
            {curatedSections.map((section, i) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(i)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  i === activeSection
                    ? 'bg-black text-white shadow-md'
                    : 'text-neutral-600 hover:text-black'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-black">
            {currentSection.title}
          </h2>
          <p className="text-neutral-500 mt-1">{currentSection.subtitle}</p>
        </div>

        {/* Slider */}
        <div className="relative">
          {/* Products Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {getVisibleProducts().map((product, idx) => (
              <div
                key={`${product.id || product._id || idx}-${idx}`}
                className="slide-product group"
              >
                {/* Image */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-neutral-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* NEW Badge */}
                  <span className="absolute top-3 left-3 px-3 py-1.5 bg-black text-white text-[10px] font-bold uppercase rounded-full">
                    New
                  </span>

                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors">
                    <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white">
                      <Heart size={18} />
                    </button>
                    <button className="absolute bottom-4 left-4 right-4 py-3 bg-white text-black font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-black hover:text-white">
                      <ShoppingBag size={16} />
                      Add to Cart
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div>
                  <span className="text-xs text-neutral-400 uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h4 className="font-semibold text-black mb-1 group-hover:text-neutral-600 transition-colors">
                    {product.name}
                  </h4>
                  <p className="font-bold text-lg">Rs. {(product.price || 0).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {products.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentSlide
                      ? 'w-6 bg-black'
                      : 'bg-neutral-300 hover:bg-neutral-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CuratedSection;
