import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ProductGallery, ProductInfo, ProductTabs } from '../components/product';
import { useShop } from '../context/ShopContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ArrowLeft, Heart, Star } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const { getProductById, getRelatedProducts, loading, error } = useShop();
  const pageRef = useRef(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Get product data
  const product = getProductById(id);
  const relatedProducts = product ? getRelatedProducts(product.category, product.id) : [];

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!loading && product) {
        const ctx = gsap.context(() => {
        gsap.fromTo(
            '.product-section',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
        );
        }, pageRef);
        return () => ctx.revert();
    }
  }, [id, loading, product]);

  if (loading) {
      return (
          <div className="min-h-screen flex items-center justify-center bg-white">
              <div className="text-center">
                  <div className="w-16 h-16 border-4 border-neutral-200 border-t-black rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-neutral-500">Loading product details...</p>
              </div>
          </div>
      );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <p className="text-neutral-500 mb-6">{error || "The product you're looking for doesn't exist."}</p>
          <Link to="/" className="inline-block px-6 py-3 bg-black text-white rounded-full hover:bg-neutral-800 transition-colors">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-white pt-36 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-black mb-10 transition-colors group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Shopping
        </Link>

        {/* Main Product Section */}
        <div className="product-section grid lg:grid-cols-2 gap-10 lg:gap-20">
          {/* Gallery */}
          <ProductGallery images={product.images} />

          {/* Info */}
          <ProductInfo
            product={product}
            onAddToCart={addToCart}
            onAddToWishlist={() => toggleWishlist(product)}
          />
        </div>

        {/* Tabs */}
        <div className="product-section">
          <ProductTabs product={product} />
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="product-section mt-16">
            <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="group"
                >
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100 mb-4">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(p);
                      }}
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors ${
                        isInWishlist(p.id)
                          ? 'bg-black text-white'
                          : 'bg-white text-black hover:bg-black hover:text-white'
                      }`}
                    >
                      <Heart size={16} className={isInWishlist(p.id) ? 'fill-current' : ''} />
                    </button>
                  </div>
                  <h4 className="font-semibold text-black mb-1 group-hover:text-neutral-600 transition-colors line-clamp-1">
                    {p.name}
                  </h4>
                  <div className="flex items-center gap-2 mb-1">
                    <Star size={14} className="fill-black text-black" />
                    <span className="text-sm">{p.rating}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">Rs. {p.price.toLocaleString()}</span>
                    {p.originalPrice > p.price && (
                      <span className="text-sm text-neutral-400 line-through">
                        Rs. {p.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
