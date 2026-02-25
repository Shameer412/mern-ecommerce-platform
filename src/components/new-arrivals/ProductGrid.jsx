import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ShoppingBag, Heart } from 'lucide-react';

const ProductGrid = ({ products, gridCols, onResetCategory }) => {
  const productsRef = useRef(null);

  // Product grid animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.product-card',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out' }
      );
    }, productsRef);
    return () => ctx.revert();
  }, [products]);

  return (
    <section id="products-section" ref={productsRef} className="py-12">
      <div className="container mx-auto px-4 md:px-8">
        <div
          className={`grid gap-6 ${
            gridCols === 3
              ? 'grid-cols-2 md:grid-cols-3'
              : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
          }`}
        >
          {products.map((product) => (
            <div key={product.id} className="product-card group">
              {/* Image */}
              <div className="relative aspect-[3/4] bg-neutral-100 rounded-xl overflow-hidden mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* New Badge */}
                <span className="absolute top-3 left-3 bg-black text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
                  NEW
                </span>

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300">
                  {/* Wishlist */}
                  <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500 hover:text-white hover:scale-110">
                    <Heart size={18} />
                  </button>

                  {/* Add to Cart */}
                  <button className="absolute bottom-4 left-4 right-4 bg-white text-black py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black hover:text-white shadow-lg">
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Info */}
              <div>
                <p className="text-xs text-neutral-400 uppercase tracking-wide mb-1">
                  {product.category}
                </p>
                <h3 className="font-semibold text-sm md:text-base mb-2 truncate group-hover:text-neutral-600 transition-colors">
                  {product.name}
                </h3>
                <p className="font-bold text-lg">Rs. {product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        {/* No Products */}
        {products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-neutral-500 text-lg">No products found in this category.</p>
            <button
              onClick={onResetCategory}
              className="mt-4 px-6 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-neutral-800 transition-colors"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
