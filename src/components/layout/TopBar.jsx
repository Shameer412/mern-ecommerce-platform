import React from 'react';
import { Phone, Truck, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

const TopBar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-black text-white/80 text-xs py-2 border-b border-white/10">
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">

        {/* Left - Promo */}
        <div className="hidden sm:flex items-center space-x-2">
          <Truck size={14} />
          <span>Free Shipping on Orders Over Rs. 5,000</span>
        </div>

        {/* Center - Mobile Promo */}
        <div className="sm:hidden text-center flex-1">
          <span>Free Shipping Over Rs. 5,000</span>
        </div>

        {/* Right - Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/track-order" className="flex items-center space-x-1.5 hover:text-white transition-colors">
            <Package size={14} />
            <span>Track Order</span>
          </Link>
          <a href="tel:+923001234567" className="flex items-center space-x-1.5 hover:text-white transition-colors">
            <Phone size={14} />
            <span>0300-1234567</span>
          </a>
        </div>

      </div>
    </div>
  );
};

export default TopBar;
