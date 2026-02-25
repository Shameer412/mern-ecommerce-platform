import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import NewArrivals from './pages/NewArrivals';
import Collections from './pages/Collections';
import BestSellers from './pages/BestSellers';
import Sale from './pages/Sale';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import CategoryPage from './pages/CategoryPage';
import Login from './pages/Login';
import About from './pages/About';
import Contact from './pages/Contact';
import Lookbook from './pages/Lookbook';
import FAQ from './pages/FAQ';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AdminProvider } from './context/AdminContext';
import { ShopProvider } from './context/ShopContext';

// Admin imports
import AdminLayout from './components/admin/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import ProductForm from './pages/admin/ProductForm';
import AdminOrders from './pages/admin/AdminOrders';
import AdminCustomers from './pages/admin/AdminCustomers';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminMarketing from './pages/admin/AdminMarketing';
import AdminLogin from './pages/admin/AdminLogin';

import { Toaster } from 'sonner';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Smooth Scroll Wrapper
const SmoothScroll = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateLenis);
    };
  }, []);

  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <Toaster
        position="top-center"
        richColors
        closeButton
        offset="120px"
        duration={3000}
        toastOptions={{
          style: {
            background: '#000',
            color: '#fff',
            border: 'none',
            borderRadius: '16px',
            padding: '16px 20px',
            fontSize: '14px',
            fontWeight: '500',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          },
          className: 'toast-custom',
        }}
      />
      <CartProvider>
        <WishlistProvider>
          <AdminProvider>
            <ShopProvider>
            <SmoothScroll>
             <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="new-arrivals" element={<NewArrivals />} />
                <Route path="collections" element={<Collections />} />
                <Route path="best-sellers" element={<BestSellers />} />
                <Route path="sale" element={<Sale />} />
                <Route path="product/:id" element={<ProductDetail />} />
                <Route path="cart" element={<Cart />} />
                <Route path="wishlist" element={<Wishlist />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="account" element={<Login />} />
                <Route path="shop/:category" element={<CategoryPage />} />
                <Route path="shop/:category/:subcategory" element={<CategoryPage />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route path="lookbook" element={<Lookbook />} />
                <Route path="faqs" element={<FAQ />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="products/new" element={<ProductForm />} />
                <Route path="products/edit/:id" element={<ProductForm />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="customers" element={<AdminCustomers />} />
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="marketing" element={<AdminMarketing />} />
                <Route path="settings" element={<div className="p-10">Settings Placeholder</div>} />
              </Route>

            </Routes>
          </SmoothScroll>
            </ShopProvider>
          </AdminProvider>
        </WishlistProvider>
      </CartProvider>
    </Router>
  );
}

export default App;
