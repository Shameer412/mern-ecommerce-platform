import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ArrowLeft, Truck, ShieldCheck, RotateCcw, Tag } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 pt-32 pb-16">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-md mx-auto text-center">
            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
              <ShoppingBag size={48} className="text-neutral-300" />
            </div>
            <h1 className="text-3xl font-bold mb-3">Your Cart is Empty</h1>
            <p className="text-neutral-500 mb-8">Looks like you haven't added anything to your cart yet. Start exploring our collection!</p>
            <Link
              to="/"
              className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white font-bold rounded-2xl hover:bg-neutral-800 transition-all hover:scale-105"
            >
              Start Shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const shipping = cartTotal >= 5000 ? 0 : 500;
  const total = cartTotal + shipping;
  const savings = cartItems.reduce((acc, item) => {
    if (item.originalPrice && item.originalPrice > item.price) {
      return acc + (item.originalPrice - item.price) * item.quantity;
    }
    return acc;
  }, 0);

  return (
    <div className="min-h-screen bg-neutral-50 pt-36 pb-16">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-1">Shopping Cart</h1>
            <p className="text-neutral-500">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart</p>
          </div>
          <button
            onClick={clearCart}
            className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:text-white hover:bg-red-500 border border-red-200 hover:border-red-500 rounded-full font-medium transition-all"
          >
            <Trash2 size={16} />
            Clear All
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {cartItems.map((item) => (
                <motion.div
                  layout
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor?.name}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-5 md:p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-5 md:gap-6">
                    {/* Image */}
                    <Link to={`/product/${item.id}`} className="flex-shrink-0 group">
                      <div className="w-28 h-32 md:w-36 md:h-44 rounded-2xl overflow-hidden bg-neutral-100">
                        <img
                          src={item.images?.[0] || item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link to={`/product/${item.id}`}>
                            <h3 className="font-bold text-lg hover:text-neutral-600 transition-colors line-clamp-1">
                              {item.name}
                            </h3>
                          </Link>
                          {item.brand && (
                            <p className="text-xs text-neutral-400 uppercase tracking-wider">{item.brand}</p>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor?.name)}
                          className="p-2.5 text-neutral-400 hover:text-white hover:bg-red-500 rounded-full transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-3 mb-4">
                        {item.selectedSize && (
                          <span className="px-3 py-1.5 bg-neutral-100 rounded-full text-xs font-medium">
                            Size: {item.selectedSize}
                          </span>
                        )}
                        {item.selectedColor && (
                          <span className="flex items-center gap-2 px-3 py-1.5 bg-neutral-100 rounded-full text-xs font-medium">
                            <span
                              className="w-3 h-3 rounded-full border border-neutral-300"
                              style={{ backgroundColor: item.selectedColor.hex }}
                            />
                            {item.selectedColor.name}
                          </span>
                        )}
                      </div>

                      <div className="mt-auto flex items-end justify-between">
                        {/* Quantity */}
                        <div className="flex items-center bg-neutral-100 rounded-full">
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor?.name, item.quantity - 1)}
                            className="w-10 h-10 flex items-center justify-center hover:bg-neutral-200 rounded-full transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor?.name, item.quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center hover:bg-neutral-200 rounded-full transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="font-black text-xl">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                          {item.quantity > 1 && (
                            <p className="text-xs text-neutral-400">Rs. {item.price.toLocaleString()} each</p>
                          )}
                          {item.originalPrice && item.originalPrice > item.price && (
                            <p className="text-xs text-green-600 font-medium">
                              You save Rs. {((item.originalPrice - item.price) * item.quantity).toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl shadow-sm sticky top-28">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>

              {/* Promo Code */}
              <div className="flex gap-2 mb-6">
                <div className="flex-1 relative">
                  <Tag size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="w-full pl-11 pr-4 py-3 bg-neutral-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <button className="px-5 py-3 bg-black text-white font-bold text-sm rounded-xl hover:bg-neutral-800 transition-colors">
                  Apply
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="font-medium">Rs. {cartTotal.toLocaleString()}</span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-medium">- Rs. {savings.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span className={`font-medium ${shipping === 0 ? 'text-green-600' : ''}`}>
                    {shipping === 0 ? 'FREE' : `Rs. ${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <div className="bg-amber-50 text-amber-700 text-xs p-3 rounded-xl">
                    Add Rs. {(5000 - cartTotal).toLocaleString()} more for FREE shipping!
                  </div>
                )}
                <hr className="border-neutral-200" />
                <div className="flex justify-between text-xl font-black">
                  <span>Total</span>
                  <span>Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full py-4 bg-black text-white font-bold rounded-2xl hover:bg-neutral-800 transition-all mb-4 text-center block hover:scale-[1.02] active:scale-[0.98]"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/"
                className="flex items-center justify-center gap-2 text-neutral-500 hover:text-black transition-colors text-sm py-2"
              >
                <ArrowLeft size={16} />
                Continue Shopping
              </Link>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-neutral-100">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: Truck, text: 'Free Delivery' },
                    { icon: ShieldCheck, text: 'Secure Payment' },
                    { icon: RotateCcw, text: 'Easy Returns' },
                  ].map((badge, i) => (
                    <div key={i} className="text-center">
                      <badge.icon size={20} className="mx-auto mb-1.5 text-neutral-600" />
                      <span className="text-[10px] text-neutral-500 font-medium">{badge.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
