import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, Heart, ArrowRight, ArrowLeft } from 'lucide-react';
import api from '../../api/axios';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

// ... imports

const TrendingProducts = () => {
  const sectionRef = useRef(null);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeIndex, setActiveIndex] = useState(0);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const progressRef = useRef(null);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
      const fetchTrending = async () => {
          try {
              const { data } = await api.get('/products?trending=true&limit=8');
              setTrendingProducts(data);
              setLoading(false);
          } catch (error) {
              console.error("Failed to fetch trending products", error);
              setLoading(false);
          }
      };
      fetchTrending();
  }, []);

  // Auto-rotate
  useEffect(() => {
    if (loading || trendingProducts.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % trendingProducts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [trendingProducts.length, loading]);

  // Animate on product change
  useEffect(() => {
      if (loading || trendingProducts.length === 0 || !imageRef.current) return;
    // Image animation
    gsap.fromTo(
      imageRef.current,
      { scale: 1.1, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out' }
    );

    // Content animation
    if(contentRef.current) {
        gsap.fromTo(
        contentRef.current.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
        );
    }

    // Progress bar
    if(progressRef.current) {
        gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 5, ease: 'none' }
        );
    }
  }, [activeIndex, loading, trendingProducts.length]);

  // Initial scroll animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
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

  const goTo = (index) => {
    setActiveIndex(index);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + trendingProducts.length) % trendingProducts.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % trendingProducts.length);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart({
      ...activeProduct,
      selectedSize: activeProduct.sizes?.[0] || 'M',
      selectedColor: activeProduct.colors?.[0] || { name: 'Default', hex: '#000' },
      quantity: 1,
    });
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(activeProduct);
  };

  const activeProduct = trendingProducts[activeIndex];

  if (loading || trendingProducts.length === 0 || !activeProduct) {
      return (
          <div className="min-h-[700px] bg-black text-white flex items-center justify-center">
            <p>Loading Trending Styles...</p>
          </div>
      );
  }

  return (
    <section ref={sectionRef} className="bg-black text-white min-h-[700px] relative overflow-hidden">
      <div className="grid md:grid-cols-2 min-h-[700px]">

        {/* Left - Image */}
        <div className="relative h-[400px] md:h-auto overflow-hidden">
          <img
            ref={imageRef}
            src={activeProduct.images[0]}
            alt={activeProduct.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent md:bg-gradient-to-l md:from-black md:via-black/20 md:to-transparent" />

          {/* Badge */}
          <div className="absolute top-8 left-8 bg-white text-black px-4 py-2 text-[10px] font-bold tracking-[0.3em] uppercase">
            Trending #{activeIndex + 1}
          </div>
        </div>

        {/* Right - Content */}
        <div className="flex flex-col justify-center p-8 md:p-16 lg:p-20 relative">

          {/* Header */}
          <div className="mb-auto pt-8 md:pt-0">
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-[0.3em] uppercase text-white/40">What's Hot</span>
              <div className="flex gap-2">
                <button
                  onClick={goPrev}
                  className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={goNext}
                  className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mt-4">
              Trending Now
            </h2>
          </div>

          {/* Product Info */}
          <div ref={contentRef} className="my-auto py-10">
            <span className="text-xs uppercase tracking-[0.2em] text-white/40 block mb-3">
              {activeProduct.category}
            </span>
            <Link to={`/product/${activeProduct.id}`} className="hover:text-white/70 transition-colors">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                {activeProduct.name}
              </h3>
            </Link>
            <p className="text-white/50 mb-6 max-w-sm">
              {activeProduct.description}
            </p>
            <p className="text-3xl font-bold mb-8">
              Rs. {activeProduct.price.toLocaleString()}
            </p>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="group flex items-center gap-3 bg-white text-black px-8 py-4 font-bold text-sm uppercase tracking-wider hover:bg-neutral-200 transition-colors"
              >
                <ShoppingBag size={18} />
                Add to Bag
              </button>
              <button
                onClick={handleToggleWishlist}
                className={`w-14 border border-white/30 flex items-center justify-center transition-all ${
                  isInWishlist(activeProduct.id) ? 'bg-white text-black' : 'hover:bg-white hover:text-black'
                }`}
              >
                <Heart size={20} className={isInWishlist(activeProduct.id) ? 'fill-current' : ''} />
              </button>
            </div>
          </div>

          {/* Product Indicators */}
          <div className="mt-auto pb-8 md:pb-0">
            <div className="flex gap-3 mb-4">
              {trendingProducts.map((product, i) => (
                <button
                  key={product.id || product._id || i}
                  onClick={() => goTo(i)}
                  className={`h-16 w-16 overflow-hidden border-2 transition-all ${
                    i === activeIndex ? 'border-white' : 'border-white/20 opacity-50 hover:opacity-100'
                  }`}
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Progress */}
            <div className="h-[2px] bg-white/10 w-full max-w-xs">
              <div
                ref={progressRef}
                className="h-full bg-white origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>

      </div>

      {/* View All Link */}
      <div className="absolute bottom-8 right-8 hidden md:block">
        <Link
          to="/shop/all"
          className="group flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white/60 hover:text-white transition-colors"
        >
          View All
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
};

export default TrendingProducts;
