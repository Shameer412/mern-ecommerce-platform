import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, ArrowRight, Flame, TrendingUp, Heart } from 'lucide-react';
import api from '../../api/axios';
import { useCart } from '../../context/CartContext';

const BestSellers = () => {
  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null); // Added for potential future use with framer-motion or scrolling
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const { data } = await api.get('/products?bestSeller=true&limit=8');
        setBestSellers(data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load best sellers", error);
        setLoading(false);
      }
    };
    fetchBestSellers();
    // ...
  }, []);

  useEffect(() => {
    // ... GSAP code
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bestseller-card',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-neutral-50">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full mb-4">
            <Flame size={16} className="text-amber-600" />
            <span className="text-sm font-semibold text-amber-700">Hot Right Now</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-3">
            Best Sellers
          </h2>
          <p className="text-neutral-500 max-w-md mx-auto">
            Our most loved products based on customer reviews and sales
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {bestSellers.map((product, i) => (
            <div
              key={product.id || product._id || i}
              className="bestseller-card group"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-white">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Rank Badge */}
                <div className="absolute top-3 left-3 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </div>

                {/* Sold Count */}
                <div className="absolute top-3 right-3 px-2 py-1 bg-green-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1">
                  <TrendingUp size={10} />
                  {product.sold.toLocaleString()}
                </div>

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors">
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white">
                    <Heart size={14} />
                  </button>
                  <button className="absolute bottom-3 left-3 right-3 py-2.5 bg-white text-black font-semibold text-xs rounded-lg flex items-center justify-center gap-1.5 shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-black hover:text-white">
                    <ShoppingBag size={14} />
                    Add
                  </button>
                </div>
              </div>

              {/* Info */}
              <div>
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                  {product.category}
                </span>
                <h4 className="font-semibold text-sm text-black mb-1 line-clamp-1 group-hover:text-neutral-600 transition-colors">
                  {product.name}
                </h4>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-1">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  <span className="text-xs font-medium">{product.rating}</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <p className="font-bold text-sm">Rs. {product.price.toLocaleString()}</p>
                  <p className="text-xs text-neutral-400 line-through">Rs. {product.originalPrice.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link
            to="/best-sellers"
            className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-semibold rounded-full hover:bg-neutral-800 transition-colors"
          >
            View All Best Sellers
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
