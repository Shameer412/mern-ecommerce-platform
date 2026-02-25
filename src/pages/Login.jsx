import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 flex items-center justify-center px-6">
      <div className="w-full max-w-md">

        {/* Toggle Login/Register */}
        <div className="flex bg-neutral-100 p-1 rounded-2xl mb-12">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${isLogin ? 'bg-black text-white shadow-lg' : 'text-neutral-500 hover:text-black'}`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${!isLogin ? 'bg-black text-white shadow-lg' : 'text-neutral-500 hover:text-black'}`}
          >
            Register
          </button>
        </div>

        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black tracking-tight mb-3">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-neutral-500 text-sm">
            {isLogin ? 'Enter your credentials to access your account' : 'Join LUXE and start your luxury shopping journey'}
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-12 pr-4 py-4 bg-neutral-50 border-none rounded-xl focus:ring-2 focus:ring-black transition-all"
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full pl-12 pr-4 py-4 bg-neutral-50 border-none rounded-xl focus:ring-2 focus:ring-black transition-all"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-12 pr-4 py-4 bg-neutral-50 border-none rounded-xl focus:ring-2 focus:ring-black transition-all"
            />
          </div>

          {isLogin && (
            <div className="text-right">
              <button className="text-xs font-bold text-neutral-400 hover:text-black transition-colors">
                Forgot Password?
              </button>
            </div>
          )}

          <button className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all mt-6">
            {isLogin ? 'Sign In' : 'Create Account'}
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="mt-10 text-center text-xs text-neutral-400">
          By continuing, you agree to LUXE's <button className="underline text-black font-bold">Terms of Service</button> and <button className="underline text-black font-bold">Privacy Policy</button>.
        </p>
      </div>
    </div>
  );
};

export default Login;
