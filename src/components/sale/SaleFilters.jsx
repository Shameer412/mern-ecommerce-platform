import React from 'react';
import { Filter, ChevronDown, Grid, LayoutGrid, X } from 'lucide-react';
import { categories, sortOptions, discountFilters } from './data';

const SaleFilters = ({
  selectedCategory,
  setSelectedCategory,
  selectedDiscount,
  setSelectedDiscount,
  sortBy,
  setSortBy,
  showSortDropdown,
  setShowSortDropdown,
  showFilters,
  setShowFilters,
  gridCols,
  setGridCols,
  productCount
}) => {
  return (
    <>
      {/* Sticky Filter Bar */}
      <section id="products" className="sticky top-0 z-40 bg-white border-b border-neutral-200 py-4">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between gap-4">
            {/* Left - Categories & Discount */}
            <div className="hidden md:flex items-center gap-4">
              {/* Categories */}
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-black text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="w-px h-6 bg-neutral-200" />

              {/* Discount Filter */}
              <div className="flex items-center gap-2">
                {discountFilters.map((disc) => (
                  <button
                    key={disc}
                    onClick={() => setSelectedDiscount(disc)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap transition-all ${
                      selectedDiscount === disc
                        ? 'bg-black text-white'
                        : 'border border-neutral-200 text-neutral-600 hover:border-black'
                    }`}
                  >
                    {disc}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(true)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-neutral-100 rounded-full text-sm font-medium"
            >
              <Filter size={16} />
              Filters
            </button>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              {/* Sort */}
              <div className="relative">
                <button
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium hover:bg-neutral-100 rounded-full"
                >
                  {sortBy}
                  <ChevronDown size={16} className={`transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showSortDropdown && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-neutral-200 rounded-lg shadow-xl py-2 z-50">
                    {sortOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setSortBy(option);
                          setShowSortDropdown(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm hover:bg-neutral-100 ${
                          sortBy === option ? 'font-semibold bg-neutral-50' : ''
                        }`}
                      >
                        {option}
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

              {/* Results Count */}
              <span className="text-sm text-neutral-500 hidden sm:block">
                {productCount} products
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Sidebar */}
      {showFilters && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <X size={24} />
              </button>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Category</h4>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                    }}
                    className={`w-full px-4 py-3 text-left rounded-lg ${
                      selectedCategory === cat
                        ? 'bg-black text-white'
                        : 'bg-neutral-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Discount */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Discount</h4>
              <div className="space-y-2">
                {discountFilters.map((disc) => (
                  <button
                    key={disc}
                    onClick={() => {
                      setSelectedDiscount(disc);
                    }}
                    className={`w-full px-4 py-3 text-left rounded-lg ${
                      selectedDiscount === disc
                        ? 'bg-black text-white'
                        : 'bg-neutral-100'
                    }`}
                  >
                    {disc}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowFilters(false)}
              className="w-full py-3 bg-black text-white font-semibold rounded-lg"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SaleFilters;
