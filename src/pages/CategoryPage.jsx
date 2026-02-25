import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, ChevronDown, Grid, LayoutGrid, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useWishlist } from '../context/WishlistContext';
import { Heart, Star } from 'lucide-react';

const CategoryPage = () => {
  const { category, subcategory } = useParams();
  const { products, loading } = useShop(); // Use Real Products from Context
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [gridCols, setGridCols] = useState(3);
  const [sortBy, setSortBy] = useState('Newest');
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Filters State
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);

  // Wishlist
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Derived Data
  const formatCategory = (str) => str ? str.charAt(0).toUpperCase() + str.slice(1) : 'All';
  const displayTitle = subcategory ? `${formatCategory(subcategory)}` : formatCategory(category);

  // Helper variables for filters based on REAL data
  const brands = [...new Set(products.map(p => p.brand))].filter(Boolean);
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '39', '40', '41', '42'];
  const colors = [...new Set(products.flatMap(p => p.colors?.map(c => c.name) || []))];

  // Filter Logic
  const filteredProducts = products.filter(product => {
    // Category Match
    if (category && category !== 'all' && product.category?.toLowerCase() !== category?.toLowerCase()) return false;
    // Subcategory Match - Relaxed matching for demo purposes if exact match fails, or exact match
    if (subcategory && product.category?.toLowerCase() !== subcategory?.toLowerCase() && !product.name?.toLowerCase().includes(subcategory?.toLowerCase())) {
        // Strict match fallback: if product has explicit subcategory field
        if (product.subcategory && product.subcategory.toLowerCase() !== subcategory.toLowerCase()) return false;
        // If no explicit subcategory field, we assume category match is enough if subcategory is not strictly defined in data
        // For now, let's assume if subcategory is passed, we must match it somehow.
        // If data doesn't have subcategory field, we might match against category or name
        // IMPROVEMENT: Add subcategory to product model or use category logic strictly
        return false;
    }


    // Price Match
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;

    // Brand Match
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;

    // Size Match
    if (selectedSizes.length > 0 && !product.sizes?.some(s => selectedSizes.includes(s))) return false;

    return true;
  });

  const handleBrandToggle = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleSizeToggle = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white pt-24">
         <div className="text-center">
            <div className="w-12 h-12 border-4 border-neutral-200 border-t-black rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-neutral-500">Loading products...</p>
         </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="container mx-auto px-6 md:px-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-neutral-500 mb-8">
          <Link to="/" className="hover:text-black">Home</Link>
          <span>/</span>
          <Link to={`/shop/${category}`} className="hover:text-black capitalize">{category || 'Shop'}</Link>
          {subcategory && (
            <>
              <span>/</span>
              <span className="text-black capitalize">{subcategory.replace('-', ' ')}</span>
            </>
          )}
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold capitalize mb-2">{displayTitle}</h1>
            <p className="text-neutral-500">{sortedProducts.length} results found</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-neutral-200 rounded-lg hover:border-black transition-colors"
            >
              <Filter size={18} />
              Filters
            </button>

            {/* Sort Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="flex items-center gap-2 px-4 py-2 border border-neutral-200 rounded-lg hover:border-black transition-colors min-w-[180px] justify-between"
              >
                <span>{sortBy}</span>
                <ChevronDown size={16} />
              </button>
              {showSortDropdown && (
                <div className="absolute right-0 top-full mt-2 w-full bg-white border border-neutral-200 rounded-lg shadow-lg z-20 py-1">
                  {['Newest', 'Price: Low to High', 'Price: High to Low', 'Top Rated'].map(opt => (
                    <button
                      key={opt}
                      onClick={() => {
                        setSortBy(opt);
                        setShowSortDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-neutral-50 text-sm"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Grid Toggle */}
            <div className="hidden md:flex items-center gap-1 border border-neutral-200 rounded-lg p-1">
              <button
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded ${gridCols === 3 ? 'bg-black text-white' : 'text-neutral-400 hover:text-black'}`}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-1.5 rounded ${gridCols === 4 ? 'bg-black text-white' : 'text-neutral-400 hover:text-black'}`}
              >
                <LayoutGrid size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-12">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-28 space-y-8 h-[calc(100vh-140px)] overflow-y-auto scrollbar-hide">

            {/* Brands */}
            <div>
              <h3 className="font-bold mb-4">Brands</h3>
              <div className="space-y-2">
                {brands.map(brand => (
                  <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 border rounded flex items-center justify-center transition-colors ${selectedBrands.includes(brand) ? 'bg-black border-black' : 'border-neutral-300 group-hover:border-black'}`}>
                      {selectedBrands.includes(brand) && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandToggle(brand)}
                    />
                    <span className="text-neutral-600 group-hover:text-black">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <hr className="border-neutral-100" />

            {/* Sizes */}
            <div>
              <h3 className="font-bold mb-4">Size</h3>
              <div className="flex flex-wrap gap-2">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => handleSizeToggle(size)}
                    className={`min-w-[40px] h-10 px-2 border rounded-lg text-sm font-medium transition-all ${
                      selectedSizes.includes(size)
                        ? 'bg-black text-white border-black'
                        : 'border-neutral-200 text-neutral-600 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Colors would go here similarly */}

            <hr className="border-neutral-100" />

            {/* Reset */}
            <button
              onClick={() => {
                setSelectedBrands([]);
                setSelectedSizes([]);
                setPriceRange([0, 100000]);
              }}
              className="w-full py-3 border border-neutral-200 rounded-xl font-medium hover:bg-neutral-50 transition-colors"
            >
              Reset Filters
            </button>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {sortedProducts.length > 0 ? (
              <div className={`grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 ${
                gridCols === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
              }`}>
                {sortedProducts.map(product => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="group"
                  >
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100 mb-4">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {product.discount > 0 && (
                        <div className="absolute top-3 left-3 px-2 py-1 bg-black text-white text-xs font-bold rounded">
                          -{product.discount}%
                        </div>
                      )}

                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleWishlist(product);
                        }}
                        className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-all ${
                          isInWishlist(product.id)
                            ? 'bg-black text-white'
                            : 'bg-white text-black hover:bg-black hover:text-white opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        <Heart size={14} className={isInWishlist(product.id) ? 'fill-current' : ''} />
                      </button>
                    </div>

                    <h3 className="font-semibold text-black mb-1 group-hover:text-neutral-600 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-1">
                      <Star size={14} className="fill-black text-black" />
                      <span className="text-sm">{product.rating}</span>
                      <span className="text-xs text-neutral-400">({product.reviews})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">Rs. {product.price.toLocaleString()}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-neutral-400 line-through">
                          Rs. {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-neutral-500">Try adjusting your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Sidebar */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg">Filters</h3>
              <button onClick={() => setIsMobileFiltersOpen(false)}>
                <X size={24} />
              </button>
            </div>

            {/* Mobile Filter Content - Same as desktop logic */}
            <div className="space-y-8">
              {/* Brands */}
              <div>
                <h4 className="font-semibold mb-4">Brands</h4>
                <div className="space-y-3">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandToggle(brand)}
                        className="w-5 h-5 accent-black rounded"
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

               {/* Sizes */}
               <div>
                <h4 className="font-semibold mb-4">Sizes</h4>
                <div className="flex flex-wrap gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => handleSizeToggle(size)}
                      className={`min-w-[40px] h-10 px-2 border rounded-lg text-sm font-medium transition-all ${
                        selectedSizes.includes(size)
                          ? 'bg-black text-white border-black'
                          : 'border-neutral-200 text-neutral-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
               onClick={() => setIsMobileFiltersOpen(false)}
               className="w-full mt-8 py-4 bg-black text-white font-bold rounded-xl"
            >
              Show Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
