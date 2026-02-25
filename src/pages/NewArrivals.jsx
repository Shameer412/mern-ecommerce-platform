import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import {
  NewArrivalsHero,
  NewArrivalsFilters,
  ProductGrid,
  categories
} from '../components/new-arrivals';

const NewArrivalsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Newest First');
  const [showFilters, setShowFilters] = useState(false);
  const [gridCols, setGridCols] = useState(4);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products?newArrival=true&limit=100');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load new arrivals", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter products
  const filteredProducts = products.filter(
    (product) => selectedCategory === 'All' || product.category === selectedCategory
  );

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'Price: Low to High') return a.price - b.price;
    if (sortBy === 'Price: High to Low') return b.price - a.price;
    return 0; // Newest First - default order
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <NewArrivalsHero />

      {/* Filters Bar */}
      <NewArrivalsFilters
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
      <ProductGrid
        products={sortedProducts}
        gridCols={gridCols}
        onResetCategory={() => setSelectedCategory('All')}
      />
    </div>
  );
};

export default NewArrivalsPage;
