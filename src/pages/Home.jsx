import React from 'react';
import Hero from '../components/home/Hero';
import FeaturedCategories from '../components/home/FeaturedCategories';
import NewArrivals from '../components/home/NewArrivals';
import SaleBanner from '../components/home/SaleBanner';
import TrendingProducts from '../components/home/TrendingProducts';
import BestSellers from '../components/home/BestSellers';
import Newsletter from '../components/home/Newsletter';
import TrustBadges from '../components/home/TrustBadges';

const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <NewArrivals />
      <SaleBanner />
      <TrendingProducts />
      <BestSellers />
      <Newsletter />
      <TrustBadges />
    </>
  );
};

export default Home;
