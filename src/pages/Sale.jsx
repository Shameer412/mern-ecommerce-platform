import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import {
  SaleHero,
  SaleFilters,
  SaleGrid,
  FlashDeals,
  CategoryDeals,
  SaleBenefits,
} from '../components/sale';

const SalePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDiscount, setSelectedDiscount] = useState('All');
  const [sortBy, setSortBy] = useState('Biggest Discount');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [gridCols, setGridCols] = useState(4);

  useEffect(() => {
    const fetchSaleProducts = async () => {
      try {
        const { data } = await api.get('/products?onSale=true&limit=100');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load sale products", error);
        setLoading(false);
      }
    };
    fetchSaleProducts();
  }, []);

  // Filter by category
  let filteredProducts = products.filter(p =>
    selectedCategory === 'All' || p.category === selectedCategory
  );

  // Filter by discount
  if (selectedDiscount !== 'All') {
    const minDiscount = parseInt(selectedDiscount);
    filteredProducts = filteredProducts.filter(p => p.discount >= minDiscount);
  }

  // Sort
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'Biggest Discount': return b.discount - a.discount;
      case 'Price: Low to High': return a.price - b.price;
      case 'Price: High to Low': return b.price - a.price;
      case 'Highest Rated': return b.rating - a.rating;
      default: return 0;
    }
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <SaleHero />

      {/* Flash Deals */}
      <FlashDeals />

      {/* Category Deals */}
      <CategoryDeals />

      {/* Benefits Bar */}
      <SaleBenefits />

      {/* All Sale Products */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-black mb-2">All Sale Items</h2>
            <p className="text-neutral-500">Browse our complete collection of discounted items</p>
          </div>
        </div>
      </section>

      {/* Filters Bar */}
      <SaleFilters
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedDiscount={selectedDiscount}
        setSelectedDiscount={setSelectedDiscount}
        sortBy={sortBy}
        setSortBy={setSortBy}
        showSortDropdown={showSortDropdown}
        setShowSortDropdown={setShowSortDropdown}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        gridCols={gridCols}
        setGridCols={setGridCols}
        productCount={sortedProducts.length}
      />

      {/* Products Grid */}
      <SaleGrid
        products={sortedProducts}
        gridCols={gridCols}
      />
    </div>
  );
};

export default SalePage;
