import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Truck, RefreshCcw, Shield, Star, Minus, Plus, Check, Share2, Ruler } from 'lucide-react';
import { toast } from 'sonner';

const ProductInfo = ({ product, onAddToCart, onAddToWishlist }) => {
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    onAddToCart?.({
      ...product,
      selectedSize,
      selectedColor,
      quantity,
    });
    setAddedToCart(true);
    toast.success(`${product.name} added to cart!`, {
      description: `Size: ${selectedSize} | Color: ${selectedColor.name} | Qty: ${quantity}`,
    });
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="space-y-6 lg:sticky lg:top-36">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-sm text-neutral-400"
      >
        <span className="hover:text-black cursor-pointer transition-colors">Home</span>
        <span>/</span>
        <span className="hover:text-black cursor-pointer transition-colors">{product.category}</span>
        <span>/</span>
        <span className="text-black font-medium truncate max-w-[150px]">{product.name}</span>
      </motion.div>

      {/* Brand Badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <span className="inline-block px-4 py-1.5 bg-neutral-100 text-neutral-700 text-xs font-bold uppercase tracking-wider rounded-full">
          {product.brand}
        </span>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-black text-black leading-tight tracking-tight"
      >
        {product.name}
      </motion.h1>

      {/* Rating & Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex flex-wrap items-center gap-4"
      >
        <div className="flex items-center gap-1.5 bg-neutral-100 px-3 py-2 rounded-full">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'}
              />
            ))}
          </div>
          <span className="font-bold text-sm">{product.rating}</span>
        </div>
        <span className="text-neutral-400">•</span>
        <span className="text-neutral-600 text-sm">{product.reviews} reviews</span>
        <span className="text-neutral-400">•</span>
        <span className="text-neutral-600 text-sm">{product.sold.toLocaleString()} sold</span>
      </motion.div>

      {/* Price */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-baseline gap-4"
      >
        <span className="text-4xl font-black text-black">Rs. {product.price.toLocaleString()}</span>
        {product.originalPrice > product.price && (
          <>
            <span className="text-xl text-neutral-400 line-through">Rs. {product.originalPrice.toLocaleString()}</span>
            <span className="px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full">
              -{product.discount}% OFF
            </span>
          </>
        )}
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="text-neutral-600 leading-relaxed text-base"
      >
        {product.description}
      </motion.p>

      <hr className="border-neutral-200" />

      {/* Color Selector */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="font-bold text-sm uppercase tracking-wider">Color</span>
          <span className="text-neutral-500 text-sm">{selectedColor.name}</span>
        </div>
        <div className="flex gap-3">
          {product.colors.map((color) => (
            <motion.button
              key={color.name}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedColor(color)}
              className={`relative w-12 h-12 rounded-full border-2 transition-all ${
                selectedColor.name === color.name
                  ? 'border-black ring-4 ring-black/10'
                  : 'border-neutral-200 hover:border-neutral-400'
              }`}
              style={{ backgroundColor: color.hex }}
            >
              {selectedColor.name === color.name && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <Check size={20} className={`${color.hex === '#FFFFFF' || color.hex === '#FFF' ? 'text-black' : 'text-white'}`} />
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Size Selector */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="font-bold text-sm uppercase tracking-wider">Size</span>
          <button
            onClick={() => setShowSizeGuide(true)}
            className="flex items-center gap-1.5 text-sm text-neutral-500 hover:text-black transition-colors"
          >
            <Ruler size={14} />
            Size Guide
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          {product.sizes.map((size) => (
            <motion.button
              key={size}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedSize(size)}
              className={`min-w-[56px] h-14 px-5 rounded-xl font-bold text-sm transition-all ${
                selectedSize === size
                  ? 'bg-black text-white shadow-lg'
                  : 'bg-neutral-100 text-black hover:bg-neutral-200'
              }`}
            >
              {size}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Quantity */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <span className="font-bold text-sm uppercase tracking-wider block mb-4">Quantity</span>
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-neutral-100 rounded-full">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-12 h-12 flex items-center justify-center hover:bg-neutral-200 rounded-full transition-colors"
            >
              <Minus size={18} />
            </motion.button>
            <span className="w-12 text-center font-bold text-lg">{quantity}</span>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setQuantity(quantity + 1)}
              className="w-12 h-12 flex items-center justify-center hover:bg-neutral-200 rounded-full transition-colors"
            >
              <Plus size={18} />
            </motion.button>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            <div className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="flex gap-3 pt-2"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`flex-1 h-16 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${
            addedToCart
              ? 'bg-green-500 text-white'
              : 'bg-black text-white hover:bg-neutral-800'
          } disabled:bg-neutral-300 disabled:cursor-not-allowed`}
        >
          <AnimatePresence mode="wait">
            {addedToCart ? (
              <motion.div
                key="added"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2"
              >
                <Check size={20} />
                Added to Cart!
              </motion.div>
            ) : (
              <motion.div
                key="add"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddToWishlist}
          className="w-16 h-16 border-2 border-neutral-200 rounded-2xl flex items-center justify-center hover:bg-neutral-100 hover:border-black transition-all"
        >
          <Heart size={22} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleShare}
          className="w-16 h-16 border-2 border-neutral-200 rounded-2xl flex items-center justify-center hover:bg-neutral-100 hover:border-black transition-all"
        >
          <Share2 size={22} />
        </motion.button>
      </motion.div>

      {/* Benefits */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-3 gap-4 p-5 bg-neutral-50 rounded-2xl"
      >
        {[
          { icon: Truck, text: 'Free Shipping', sub: 'On Rs. 5,000+' },
          { icon: RefreshCcw, text: 'Easy Returns', sub: '30 Days' },
          { icon: Shield, text: 'Secure', sub: '100% Protected' },
        ].map((b, i) => (
          <div key={i} className="text-center">
            <b.icon size={22} className="mx-auto mb-2 text-neutral-700" />
            <span className="text-xs font-bold text-black block">{b.text}</span>
            <span className="text-[10px] text-neutral-500">{b.sub}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProductInfo;
