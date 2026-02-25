import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import {
  BestSellersHero,
  BestSellersFilters,
  BestSellersGrid,
} from '../components/best-sellers';

const BestSellersPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Best Selling');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [gridCols, setGridCols] = useState(4);

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const { data } = await api.get('/products?bestSeller=true&limit=100');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load best sellers", error);
        setLoading(false);
      }
    };
    fetchBestSellers();
  }, []);

  const filteredProducts = products.filter(p =>
    selectedCategory === 'All' || p.category === selectedCategory
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'Highest Rated': return b.rating - a.rating;
      case 'Price: Low to High': return a.price - b.price;
      case 'Price: High to Low': return b.price - a.price;
      default: return b.sold - a.sold;
    }
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <BestSellersHero />

      {/* Filters Bar */}
      <BestSellersFilters
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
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
      <BestSellersGrid
        products={sortedProducts}
        gridCols={gridCols}
      />
    </div>
  );
};

export default BestSellersPage;
