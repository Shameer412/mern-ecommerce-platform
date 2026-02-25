import React from 'react';
import { Filter, ChevronDown, Grid, LayoutGrid, X } from 'lucide-react';
import { categories, sortOptions } from './data';

const NewArrivalsFilters = ({
  selectedCategory,
  setSelectedCategory,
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
      {/* Filters Bar */}
      <section className="sticky top-0 z-40 bg-white border-b border-neutral-200 py-4">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Left - Category Pills (Desktop) */}
            <div className="hidden md:flex items-center gap-2 overflow-x-auto scrollbar-hide">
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

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(true)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-neutral-100 rounded-full text-sm font-medium"
            >
              <Filter size={16} />
              Filters
            </button>

            {/* Right - Sort & Grid */}
            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium hover:bg-neutral-100 rounded-full transition-colors"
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
                        className={`w-full px-4 py-2 text-left text-sm hover:bg-neutral-100 transition-colors ${
                          sortBy === option ? 'font-semibold bg-neutral-50' : ''
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Grid Toggle (Desktop) */}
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
              <span className="text-sm text-neutral-500">
                {productCount} Products
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filters Sidebar */}
      {showFilters && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-white p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Category</h4>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setShowFilters(false);
                  }}
                  className={`block w-full text-left py-2 px-3 rounded-lg transition-colors ${
                    selectedCategory === cat ? 'bg-black text-white' : 'hover:bg-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NewArrivalsFilters;
