import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Menu, X, ChevronDown, Heart, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navTabs, shopCategories } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import SearchOverlay from './SearchOverlay';

const Navbar = () => {
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const location = useLocation();

  // Pages where navbar should always be solid black (no hero section)
  const solidNavbarPages = ['/cart', '/wishlist', '/login', '/checkout', '/account', '/product', '/about', '/faqs', '/lookbook'];
  const isAlwaysSolid = solidNavbarPages.some(page => location.pathname.startsWith(page));

  // Handle scroll detection - turn black after scrolling past the hero section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSolid = scrolled || shopMenuOpen || isAlwaysSolid;

  return (
    <>
      <nav
        style={{ backgroundColor: isSolid ? '#000000' : 'transparent' }}
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-300 border-none ${scrolled ? 'py-3' : 'py-5'}`}
      >
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-full">

            {/* Logo */}
            <Link to="/" className="text-3xl md:text-4xl font-black tracking-tighter !text-white z-50 relative">
              LUXE.
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-10">
              {navTabs.map((tab) => (
                <div
                  key={tab.id}
                  className="relative group h-full flex items-center"
                  onMouseEnter={() => tab.hasDropdown && setShopMenuOpen(true)}
                  onMouseLeave={() => tab.hasDropdown && setShopMenuOpen(false)}
                >
                  {tab.hasDropdown ? (
                    <button className="flex items-center space-x-2 py-2 text-xs font-bold tracking-[0.15em] uppercase !text-white hover:opacity-70 transition-opacity">
                      <span>{tab.name}</span>
                      <ChevronDown size={10} className={`transition-transform duration-300 ${shopMenuOpen ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <Link
                      to={tab.link}
                      className={`py-2 text-xs font-bold tracking-[0.15em] uppercase !text-white hover:opacity-70 transition-opacity ${tab.id === 'sale' ? '!text-red-400' : ''}`}
                    >
                      {tab.name}
                    </Link>
                  )}

                  {/* Underline Indicator */}
                  <span className={`absolute -bottom-1 left-0 w-full h-[1px] bg-white transform scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100`} />
                </div>
              ))}
            </div>

            {/* Icons - Premium Design */}
            <div className="flex items-center space-x-4 !text-white">

              {/* Search Icon */}
              <button
                onClick={() => setSearchOpen(true)}
                className="group relative p-2 rounded-full hover:bg-white/10 transition-all duration-300"
              >
                <Search size={22} className="group-hover:scale-110 transition-transform duration-300" />
              </button>

              {/* Wishlist Icon */}
              <Link
                to="/wishlist"
                className="group relative p-2 rounded-full hover:bg-white/10 transition-all duration-300"
              >
                <Heart size={22} className="group-hover:scale-110 transition-transform duration-300" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-black group-hover:scale-110 transition-transform duration-300">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* User Icon */}
              <Link
                to="/account"
                className="group relative p-2 rounded-full hover:bg-white/10 transition-all duration-300"
              >
                <User size={22} className="group-hover:scale-110 transition-transform duration-300" />
              </Link>

              {/* Cart Icon */}
              <Link
                to="/cart"
                className="group relative p-2 rounded-full hover:bg-white/10 transition-all duration-300"
              >
                <ShoppingBag size={22} className="group-hover:scale-110 transition-transform duration-300" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-black group-hover:scale-110 transition-transform duration-300">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                 {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

        {/* Shop Mega Menu Dropdown */}
        <AnimatePresence>
          {shopMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute top-full left-0 right-0 bg-black text-white border-t border-white/10 shadow-2xl overflow-hidden"
              onMouseEnter={() => setShopMenuOpen(true)}
              onMouseLeave={() => setShopMenuOpen(false)}
            >
               <div className="container mx-auto px-12 py-12">
                  <div className="grid grid-cols-12 gap-12">

                      {/* Navigation Columns */}
                      <div className="col-span-8 grid grid-cols-3 gap-8">
                          {shopCategories.map((sub, idx) => (
                              <div key={idx} className="space-y-6">
                                  <h4 className="font-bold text-sm uppercase tracking-widest text-white border-b border-white/10 pb-2">{sub.name}</h4>
                                  <ul className="space-y-3">
                                      {sub.items.map((item, i) => (
                                          <li key={i}>
                                              <Link to={`/shop/${sub.name.toLowerCase()}/${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-white/70 hover:text-white hover:translate-x-1 transition-all block text-sm font-light">
                                                  {item}
                                              </Link>
                                          </li>
                                      ))}
                                  </ul>
                              </div>
                          ))}
                      </div>

                      {/* Featured Promo Card */}
                      <div className="col-span-4 relative group cursor-pointer overflow-hidden bg-white/5 min-h-[280px]">
                          <img
                            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
                            alt="Collection"
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 scale-100 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 p-8 flex flex-col justify-end items-start bg-gradient-to-t from-black/80 to-transparent">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-white mb-2">New Season</span>
                              <h3 className="text-2xl font-serif italic mb-4">Spring Collection 2026</h3>
                              <div className="flex items-center gap-2 text-xs font-bold uppercase underline decoration-white/30 underline-offset-4 group-hover:decoration-white transition-all">
                                  Shop Now
                              </div>
                          </div>
                      </div>

                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
         {mobileMenuOpen && (
             <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: "tween", duration: 0.3 }}
                className="fixed inset-0 z-[60] bg-black text-white lg:hidden overflow-y-auto"
             >
                 <div className="flex items-center justify-between p-6 border-b border-white/10">
                     <span className="text-2xl font-black">MENU</span>
                     <button onClick={() => setMobileMenuOpen(false)}>
                         <X size={24} />
                     </button>
                 </div>
                 <div className="p-8 space-y-6">
                     {navTabs.map((tab) => (
                         <div key={tab.id}>
                             <Link
                               to={tab.link}
                               onClick={() => setMobileMenuOpen(false)}
                               className={`text-3xl font-light block py-2 hover:opacity-70 transition-opacity ${tab.id === 'sale' ? 'text-red-400' : ''}`}
                             >
                               {tab.name}
                             </Link>
                             {tab.hasDropdown && (
                               <div className="ml-4 mt-4 space-y-3 border-l border-white/20 pl-4">
                                 {shopCategories.map((cat, idx) => (
                                   <Link
                                     key={idx}
                                     to={`/shop/${cat.name.toLowerCase()}`}
                                     onClick={() => setMobileMenuOpen(false)}
                                     className="text-lg text-white/60 hover:text-white block"
                                   >
                                     {cat.name}
                                   </Link>
                                 ))}
                               </div>
                             )}
                         </div>
                     ))}
                 </div>
             </motion.div>
         )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
