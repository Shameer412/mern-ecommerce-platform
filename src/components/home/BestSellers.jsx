import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, Star, Heart, Award } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

gsap.registerPlugin(ScrollTrigger);

const BestSellers = () => {
  const sectionRef = useRef(null);
  const { getBestSellers, loading } = useShop();
  const bestSellers = getBestSellers();
  const [featured, setFeatured] = useState(null);
  const featuredRef = useRef(null);

  useEffect(() => {
      if (bestSellers.length > 0 && !featured) {
          setFeatured(bestSellers[0]);
      }
  }, [bestSellers, featured]);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate on featured change
  useEffect(() => {
    gsap.fromTo(
      featuredRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }
    );
  }, [featured]);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      ...product,
      selectedSize: product.sizes?.[0] || 'M',
      selectedColor: product.colors?.[0] || { name: 'Default', hex: '#000' },
      quantity: 1,
    });
  };

  const handleToggleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      {(loading || !featured) ? (
          <div className="container mx-auto px-4 text-center">Loading Best Sellers...</div>
      ) : (
      <div className="container mx-auto px-4 md:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block border border-neutral-200 px-5 py-2 text-[10px] tracking-[0.3em] uppercase text-neutral-500 mb-5">
            ★ Customer Favorites
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">Best Sellers</h2>
        </div>

        {/* Main Layout: Featured + List */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-10">

          {/* Left: Featured Product */}
          <div
            ref={featuredRef}
            className="bg-[#f5f4f2] rounded-3xl p-6 md:p-8"
          >
            {/* Image */}
            <Link to={`/product/${featured.id}`} className="block relative aspect-square rounded-2xl overflow-hidden mb-8 group">
              <img
                src={featured.images[0]}
                alt={featured.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-amber-400 text-black text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <Award size={12} />
                #1 Best Seller
              </div>
              <button
                onClick={(e) => handleToggleWishlist(e, featured)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isInWishlist(featured.id)
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-black hover:text-white opacity-0 group-hover:opacity-100'
                }`}
              >
                <Heart size={18} className={isInWishlist(featured.id) ? 'fill-current' : ''} />
              </button>
            </Link>

            {/* Info */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < Math.floor(featured.rating) ? 'fill-amber-400 text-amber-400' : 'text-neutral-200'} />
                    ))}
                  </div>
                  <span className="text-sm font-bold">{featured.rating}</span>
                  <span className="text-xs text-neutral-400">({featured.reviews} reviews)</span>
                </div>
                <p className="text-xs uppercase tracking-wider text-neutral-400 mb-1">{featured.category}</p>
                <Link to={`/product/${featured.id}`} className="hover:text-neutral-600 transition-colors">
                  <h3 className="text-2xl font-bold mb-3">{featured.name}</h3>
                </Link>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black">Rs. {featured.price.toLocaleString()}</span>
                  {featured.originalPrice > featured.price && (
                    <span className="text-neutral-400 line-through text-sm">Rs. {featured.originalPrice.toLocaleString()}</span>
                  )}
                </div>
                <p className="text-xs text-green-600 font-bold mt-3 uppercase tracking-widest">{featured.sold.toLocaleString()}+ sold recently</p>
              </div>
              <button
                onClick={(e) => handleAddToCart(e, featured)}
                className="shrink-0 bg-black text-white px-8 py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-neutral-800 transition-all flex items-center gap-2 shadow-xl hover:-translate-y-1"
              >
                <ShoppingBag size={18} />
                Add to Cart
              </button>
            </div>
          </div>

          {/* Right: Product List */}
          <div className="space-y-4">
            {bestSellers.map((product, index) => (
              <button
                key={product.id}
                onClick={() => setFeatured(product)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 text-left border-2 ${
                  featured.id === product.id
                    ? 'bg-black text-white border-black'
                    : 'bg-[#f5f4f2] border-transparent hover:bg-neutral-200'
                }`}
              >
                {/* Rank */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 shadow-sm ${
                  featured.id === product.id ? 'bg-white text-black' : 'bg-white text-black'
                }`}>
                  {index + 1}
                </div>

                {/* Image */}
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-black/5">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className={`text-[10px] uppercase tracking-wider mb-1 font-bold ${
                    featured.id === product.id ? 'text-white/60' : 'text-neutral-400'
                  }`}>
                    {product.category}
                  </p>
                  <h4 className="font-bold text-sm truncate uppercase tracking-tight">{product.name}</h4>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold">{product.rating}</span>
                    <span className={`text-[10px] uppercase font-medium ${featured.id === product.id ? 'text-white/40' : 'text-neutral-400'}`}>
                      · {product.sold.toLocaleString()} Sold
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="text-right shrink-0">
                  <p className="font-black text-lg">Rs. {product.price.toLocaleString()}</p>
                  {product.originalPrice > product.price && (
                    <p className={`text-xs line-through ${featured.id === product.id ? 'text-white/40' : 'text-neutral-400'}`}>
                      Rs. {product.originalPrice.toLocaleString()}
                    </p>
                  )}
                </div>
              </button>
            ))}

            {/* View All */}
            <Link
              to="/best-sellers"
              className="group block w-full text-center py-5 bg-white border-2 border-neutral-100 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:bg-black hover:text-white hover:border-black transition-all duration-300"
            >
              View All Best Sellers
            </Link>
          </div>
        </div>
      </div>
      )}
    </section>
  );
};

export default BestSellers;
