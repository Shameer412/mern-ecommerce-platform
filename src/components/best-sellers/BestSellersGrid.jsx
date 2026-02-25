import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ShoppingBag, Heart, Star, TrendingUp } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const BestSellersGrid = ({ products, gridCols }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    gsap.fromTo(
      '.product-card',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' }
    );
  }, [products]);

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
    <section className="py-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className={`grid grid-cols-2 gap-5 ${
          gridCols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'
        }`}>
          {products.map((product, i) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="product-card group block"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-neutral-100">
                <img
                  src={product.images?.[0] || product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Rank Badge */}
                <div className="absolute top-3 left-3 w-9 h-9 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                  #{i + 1}
                </div>

                {/* Sold Count */}
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-green-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1">
                  <TrendingUp size={10} />
                  {product.sold.toLocaleString()}
                </div>

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors">
                  <button
                    onClick={(e) => handleToggleWishlist(e, product)}
                    className={`absolute top-14 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all ${
                      isInWishlist(product.id)
                        ? 'bg-black text-white'
                        : 'bg-white text-black hover:bg-red-500 hover:text-white opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <Heart size={18} className={isInWishlist(product.id) ? 'fill-current' : ''} />
                  </button>
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="absolute bottom-4 left-4 right-4 py-3 bg-white text-black font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-black hover:text-white"
                  >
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

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium">{product.rating}</span>
                  <span className="text-xs text-neutral-400">({product.sold} sold)</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <p className="font-bold text-lg">Rs. {product.price.toLocaleString()}</p>
                  <p className="text-sm text-neutral-400 line-through">Rs. {product.originalPrice.toLocaleString()}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellersGrid;
