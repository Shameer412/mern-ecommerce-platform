import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white">

      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Brand Section - Large */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block mb-6">
              <h2 className="text-3xl font-black tracking-tighter">LUXE.</h2>
            </Link>
            <p className="text-white/50 mb-8 max-w-sm leading-relaxed">
              Redefining the standard of online shopping with premium quality products and exceptional customer service.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

              {/* Shop */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Shop</h4>
                <ul className="space-y-3">
                  {['New Arrivals', 'Best Sellers', 'Sale', 'Men', 'Women', 'Accessories'].map((item) => (
                    <li key={item}>
                      <Link
                        to="#"
                        className="text-white/50 hover:text-white transition-colors text-sm"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Company</h4>
                <ul className="space-y-3">
                  <li>
                    <Link to="/about" className="text-white/50 hover:text-white transition-colors text-sm">
                      About Us
                    </Link>
                  </li>
                  {['Careers', 'Press', 'Blog', 'Stores'].map((item) => (
                    <li key={item}>
                      <Link
                        to="#"
                        className="text-white/50 hover:text-white transition-colors text-sm"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Support</h4>
                <ul className="space-y-3">
                  {['Contact Us', 'FAQs', 'Shipping', 'Returns', 'Size Guide'].map((item) => (
                    <li key={item}>
                      <Link
                        to={item === 'Contact Us' ? '/contact' : item === 'FAQs' ? '/faqs' : '#'}
                        className="text-white/50 hover:text-white transition-colors text-sm"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Contact</h4>
                <ul className="space-y-3 text-white/50 text-sm">
                  <li>
                    <p className="text-white font-medium">Email</p>
                    <p>support@luxe.com</p>
                  </li>
                  <li>
                    <p className="text-white font-medium">Phone</p>
                    <p>+92 300 123 4567</p>
                  </li>
                  <li>
                    <p className="text-white font-medium">Hours</p>
                    <p>Mon - Sat: 9AM - 9PM</p>
                  </li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            {/* Copyright */}
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} LUXE. All rights reserved.
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-6">
              <span className="text-white/40 text-xs uppercase tracking-wider">We Accept</span>
              <div className="flex gap-3 items-center">
                {/* Visa */}
                <div className="bg-white rounded px-2 py-1.5 flex items-center justify-center h-8">
                  <svg viewBox="0 0 48 32" className="h-5 w-auto">
                    <path fill="#1434CB" d="M17.545 10.327l-5.012 12.346H9.02L6.571 12.94c-.148-.582-.277-.795-.729-1.04-.738-.4-1.956-.776-3.026-1.009l.073-.564h5.366c.684 0 1.3.455 1.456 1.242l1.328 7.058 3.282-8.3h3.224zm12.729 8.318c.013-3.259-4.506-3.439-4.476-4.895.01-.443.432-.915 1.355-1.036.457-.06 1.72-.107 3.151.557l.561-2.62c-.769-.28-1.758-.548-2.989-.548-3.159 0-5.381 1.68-5.398 4.084-.019 1.778 1.587 2.77 2.797 3.362 1.245.604 1.663.992 1.657 1.533-.008.828-.993 1.194-1.912 1.208-1.607.025-2.538-.434-3.281-.781l-.579 2.707c.746.343 2.123.641 3.55.656 3.358 0 5.554-1.659 5.564-4.227zm8.341 4.028h2.957l-2.58-12.346h-2.73c-.614 0-1.132.358-1.362.908l-4.8 11.438h3.356l.667-1.847h4.101l.391 1.847zm-3.567-4.382l1.684-4.643.969 4.643h-2.653zm-13.455-7.964l-2.643 12.346H16.01l2.644-12.346h2.944z"/>
                  </svg>
                </div>
                {/* Mastercard */}
                <div className="bg-white rounded px-2 py-1.5 flex items-center justify-center h-8">
                  <svg viewBox="0 0 48 32" className="h-5 w-auto">
                    <circle cx="18" cy="16" r="10" fill="#EB001B"/>
                    <circle cx="30" cy="16" r="10" fill="#F79E1B"/>
                    <path fill="#FF5F00" d="M24 8.5c2.4 1.8 4 4.6 4 7.5s-1.6 5.7-4 7.5c-2.4-1.8-4-4.6-4-7.5s1.6-5.7 4-7.5z"/>
                  </svg>
                </div>
                {/* American Express */}
                <div className="bg-[#006FCF] rounded px-2 py-1.5 flex items-center justify-center h-8">
                  <svg viewBox="0 0 48 32" className="h-5 w-auto">
                    <text x="24" y="19" fill="white" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="Arial">AMEX</text>
                  </svg>
                </div>
                {/* PayPal */}
                <div className="bg-white rounded px-2 py-1.5 flex items-center justify-center h-8">
                  <svg viewBox="0 0 48 32" className="h-5 w-auto">
                    <path fill="#003087" d="M18.5 7h6.8c3.3 0 5.7 2.2 5.3 5.5-.4 3.8-3.2 6-6.8 6h-2.2c-.5 0-.9.4-1 .9l-.8 5.1c-.1.4-.4.7-.8.7h-3.2c-.4 0-.6-.3-.5-.7l2.5-16.8c.1-.4.4-.7.7-.7z"/>
                    <path fill="#0070E0" d="M35.3 7.5c-.4 3.8-3.2 6-6.8 6h-2.2c-.5 0-.9.4-1 .9l-1.3 8.1c-.1.4.1.7.5.7h3.5c.4 0 .8-.3.8-.7l.7-4.5c.1-.5.5-.9 1-.9h2.2c3.6 0 6.4-2.2 6.8-6 .4-3.3-2-5.6-4.2-3.6z"/>
                  </svg>
                </div>
                {/* JazzCash */}
                <div className="bg-[#e00000] rounded px-2 py-1.5 flex items-center justify-center h-8">
                  <span className="text-white text-[10px] font-bold tracking-tight">JazzCash</span>
                </div>
                {/* Easypaisa */}
                <div className="bg-[#00a651] rounded px-2 py-1.5 flex items-center justify-center h-8">
                  <span className="text-white text-[10px] font-bold tracking-tight">Easypaisa</span>
                </div>
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex gap-6 text-sm text-white/40">
              <Link to="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link to="#" className="hover:text-white transition-colors">Terms</Link>
            </div>

          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
