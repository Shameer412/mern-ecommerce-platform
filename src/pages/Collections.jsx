import React, { useState } from 'react';
import {
  CollectionsHero,
  CategoryTabs,
  FeaturedLookbooks,
  CategoriesGrid,
  ThemedCollections,
  CuratedSection,
  BestSellers
} from '../components/collections';

const CollectionsPage = () => {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <CollectionsHero />

      {/* Category Navigation Tabs */}
      <CategoryTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* All Categories Grid */}
      <CategoriesGrid activeTab={activeTab} />

      {/* Featured Lookbooks */}
      <FeaturedLookbooks />

      {/* Best Sellers */}
      <BestSellers />

      {/* Themed Collections */}
      <ThemedCollections />

      {/* Curated / Trending Section */}
      <CuratedSection />
    </div>
  );
};

export default CollectionsPage;
