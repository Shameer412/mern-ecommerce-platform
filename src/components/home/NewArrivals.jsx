import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

import 'swiper/css';

gsap.registerPlugin(ScrollTrigger);

const NewArrivals = () => {
  const sectionRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const { getNewArrivals, loading } = useShop();
  const newArrivals = getNewArrivals();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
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
      {loading ? (
          <div className="container mx-auto px-4 text-center">Loading New Arrivals...</div>
      ) : (
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-xs font-medium tracking-widest text-neutral-400 uppercase mb-2">Fresh Drops</p>
            <h2 className="text-3xl md:text-4xl font-bold">New Arrivals</h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Nav Buttons */}
            <div className="flex gap-2">
              <button
                ref={prevRef}
                className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                ref={nextRef}
                className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <Link
              to="/new-arrivals"
              className="hidden md:block text-sm font-medium underline underline-offset-4 hover:text-neutral-600"
            >
              View All
            </Link>
          </div>
        </div>

        {/* Slider - exactly 4 cards visible */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={16}
          slidesPerView={2}
          speed={500}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 24 },
          }}
        >
          {newArrivals.map((product) => (
            <SwiperSlide key={product.id}>
              <Link to={`/product/${product.id}`} className="group block">
                {/* Image */}
                <div className="relative aspect-[3/4] bg-neutral-100 rounded-lg overflow-hidden mb-4">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* New Badge */}
                  <span className="absolute top-3 left-3 bg-black text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    NEW
                  </span>

                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300">
                    {/* Wishlist */}
                    <button
                      onClick={(e) => handleToggleWishlist(e, product)}
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
                        isInWishlist(product.id)
                          ? 'bg-black text-white'
                          : 'bg-white text-black hover:bg-red-500 hover:text-white opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <Heart size={16} className={isInWishlist(product.id) ? 'fill-current' : ''} />
                    </button>

                    {/* Add to Cart */}
                    <button
                      onClick={(e) => handleAddToCart(e, product)}
                      className="absolute bottom-3 left-3 right-3 bg-white text-black py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black hover:text-white"
                    >
                      <ShoppingBag size={16} />
                      Add to Cart
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div>
                  <p className="text-xs text-neutral-400 uppercase tracking-wide mb-1">{product.category}</p>
                  <h3 className="font-semibold text-sm mb-1 truncate">{product.name}</h3>
                  <p className="font-bold">Rs. {product.price.toLocaleString()}</p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Mobile View All */}
        <div className="mt-8 text-center md:hidden">
          <Link
            to="/new-arrivals"
            className="inline-block text-sm font-medium underline underline-offset-4"
          >
            View All New Arrivals
          </Link>
        </div>
      </div>
      )}
    </section>
  );
};

export default NewArrivals;
