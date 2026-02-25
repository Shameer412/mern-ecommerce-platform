import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Heart, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [movingId, setMovingId] = useState(null);

  const handleMoveToCart = async (e, item) => {
    e.preventDefault();
    setMovingId(item.id);
    await new Promise(resolve => setTimeout(resolve, 500));

    addToCart({
      ...item,
      selectedSize: item.sizes?.[0] || 'M',
      selectedColor: item.colors?.[0] || { name: 'Default', hex: '#000' },
      quantity: 1,
    });

    removeFromWishlist(item.id);
    toast.success('Moved to cart');
    setMovingId(null);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart size={32} className="text-neutral-400" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Your Wishlist is Empty</h1>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-black text-white font-medium rounded-full hover:bg-neutral-800 transition-colors"
          >
            Start Shopping
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 pt-36 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-bold mb-1">My Wishlist</h1>
            <p className="text-neutral-500 text-sm">{wishlistItems.length} items</p>
          </div>
          <button
            onClick={clearWishlist}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-100 rounded-full font-medium transition-all text-sm"
          >
            <Trash2 size={16} />
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          <AnimatePresence>
            {wishlistItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="group flex flex-col h-full"
              >
                {/* Image Card */}
                <div className="relative aspect-[3/4] bg-white rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-all">
                  <Link to={`/product/${item.id}`}>
                    <img
                      src={item.images?.[0] || item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </Link>

                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full shadow-sm text-neutral-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>

                  {item.discount > 0 && (
                    <span className="absolute top-3 left-3 px-2 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-wider rounded">
                      -{item.discount}%
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col">
                  <div className="mb-3">
                    <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">{item.brand}</p>
                    <h3 className="font-semibold text-base leading-tight mb-2 line-clamp-2 min-h-[2.5em]">
                      <Link to={`/product/${item.id}`} className="hover:text-black transition-colors">
                        {item.name}
                      </Link>
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-lg">Rs. {item.price.toLocaleString()}</span>
                      {item.originalPrice > item.price && (
                        <span className="text-sm text-neutral-400 line-through">
                          Rs. {item.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Move to Cart Button - Always visible at bottom */}
                  <button
                    onClick={(e) => handleMoveToCart(e, item)}
                    className="mt-auto w-full py-3 bg-black text-white font-medium text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-neutral-800 active:scale-[0.98] transition-all"
                  >
                    {movingId === item.id ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <ShoppingBag size={16} />
                        Move to Cart
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
