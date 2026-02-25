import React, { useState, useEffect, useRef } from 'react';
import { Search as SearchIcon, X, ArrowUpRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../../context/ShopContext';

const SearchOverlay = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const { products } = useShop(); // Get dynamic products

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    if (!isOpen) {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6);
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query, products]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const quickLinks = [
    { label: 'New Arrivals', link: '/new-arrivals' },
    { label: 'Best Sellers', link: '/best-sellers' },
    { label: 'Sale', link: '/sale' },
    { label: 'Men', link: '/shop/men' },
    { label: 'Women', link: '/shop/women' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100]"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white"
            onClick={onClose}
          />

          {/* Content */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative h-full overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white z-10 border-b border-neutral-100">
              <div className="max-w-5xl mx-auto px-6 md:px-12 pt-10 pb-8">
                <div className="flex items-center gap-6">
                  {/* Close */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="w-14 h-14 bg-neutral-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors flex-shrink-0"
                  >
                    <X size={22} />
                  </motion.button>

                  {/* Search Input */}
                  <div className="flex-1 relative">
                    <input
                      ref={inputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search products..."
                      className="w-full bg-neutral-50 text-xl md:text-2xl font-medium px-8 py-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black placeholder:text-neutral-300"
                    />
                    <SearchIcon className="absolute right-6 top-1/2 -translate-y-1/2 text-neutral-400" size={24} />
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 md:px-12 py-12">
              {/* Results */}
              <AnimatePresence mode="wait">
                {results.length > 0 ? (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <div className="flex items-center justify-between mb-8">
                      <p className="text-neutral-400 text-sm">
                        {results.length} result{results.length > 1 ? 's' : ''} for "{query}"
                      </p>
                      <button
                        onClick={() => setQuery('')}
                        className="text-sm text-neutral-500 hover:text-black transition-colors"
                      >
                        Clear search
                      </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                      {results.map((product, i) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <Link
                            to={`/product/${product.id}`}
                            onClick={onClose}
                            className="group block"
                          >
                            <div className="aspect-[3/4] bg-neutral-100 rounded-2xl overflow-hidden mb-4 relative">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                              {product.discount > 0 && (
                                <span className="absolute top-3 left-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                                  -{product.discount}%
                                </span>
                              )}
                            </div>
                            <div>
                              <p className="text-neutral-400 text-xs uppercase tracking-wider mb-1">{product.brand}</p>
                              <h4 className="font-semibold text-black group-hover:text-neutral-600 transition-colors line-clamp-1 mb-1">
                                {product.name}
                              </h4>
                              <div className="flex items-center gap-2">
                                <span className="font-bold">Rs. {product.price.toLocaleString()}</span>
                                {product.originalPrice > product.price && (
                                  <span className="text-neutral-400 text-sm line-through">
                                    Rs. {product.originalPrice.toLocaleString()}
                                  </span>
                                )}
                              </div>
                            </div>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ) : query ? (
                  <motion.div
                    key="no-results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-20"
                  >
                    <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <SearchIcon size={32} className="text-neutral-300" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">No results found</h3>
                    <p className="text-neutral-500 mb-8">We couldn't find anything for "{query}"</p>
                    <button
                      onClick={() => setQuery('')}
                      className="px-6 py-3 bg-black text-white font-medium rounded-full hover:bg-neutral-800 transition-colors"
                    >
                      Clear search
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    {/* Quick Links */}
                    <div className="mb-16">
                      <h3 className="text-neutral-400 text-xs uppercase tracking-[0.2em] mb-6 font-medium">
                        Quick Links
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {quickLinks.map(item => (
                          <Link
                            key={item.label}
                            to={item.link}
                            onClick={onClose}
                            className="px-6 py-3 border border-neutral-200 rounded-full text-sm font-medium hover:bg-black hover:text-white hover:border-black transition-all"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Popular Products */}
                    <div>
                      <h3 className="text-neutral-400 text-xs uppercase tracking-[0.2em] mb-6 font-medium">
                        Popular Right Now
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {products.slice(0, 4).map((product, i) => (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <Link
                              to={`/product/${product.id}`}
                              onClick={onClose}
                              className="group block"
                            >
                              <div className="aspect-[3/4] bg-neutral-100 rounded-2xl overflow-hidden mb-3 relative">
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                              </div>
                              <h4 className="font-medium text-sm text-black group-hover:text-neutral-600 transition-colors line-clamp-1">
                                {product.name}
                              </h4>
                              <p className="text-neutral-500 text-sm">Rs. {product.price.toLocaleString()}</p>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
