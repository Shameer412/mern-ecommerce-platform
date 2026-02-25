import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section ref={sectionRef} className="py-20 bg-[#f5f4f2] relative overflow-hidden">

      {/* Background Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large Circle - Top Right */}
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-black rounded-full opacity-[0.03]" />

        {/* Medium Circle - Bottom Left */}
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-black rounded-full opacity-[0.04]" />

        {/* Small Circle - Center */}
        <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-black rounded-full opacity-[0.02]" />

        {/* Rectangle - Top Left */}
        <div className="absolute top-10 left-20 w-32 h-32 bg-black rotate-45 opacity-[0.02]" />

        {/* Small dots pattern */}
        <div className="absolute bottom-10 right-40 flex gap-3">
          <div className="w-2 h-2 bg-black rounded-full opacity-10" />
          <div className="w-2 h-2 bg-black rounded-full opacity-10" />
          <div className="w-2 h-2 bg-black rounded-full opacity-10" />
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* Left - Content */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                <Mail size={18} className="text-white" />
              </div>
              <span className="text-xs font-bold tracking-widest uppercase text-neutral-400">Newsletter</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Get <span className="text-neutral-400">15%</span> Off
            </h2>
            <p className="text-neutral-500 max-w-md">
              Subscribe for exclusive deals, new arrivals, and style inspiration delivered to your inbox.
            </p>
          </div>

          {/* Right - Form */}
          <div>
            {!subscribed ? (
              <form onSubmit={handleSubmit} className="flex gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-4 bg-white border border-neutral-200 focus:outline-none focus:border-black transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="bg-black text-white px-8 py-4 font-bold text-sm uppercase tracking-wider hover:bg-neutral-800 transition-colors flex items-center gap-2 shrink-0"
                >
                  Subscribe
                  <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 px-6 py-4">
                <Check size={20} />
                <span className="font-medium">You're in! Check your inbox for your discount code.</span>
              </div>
            )}
            <p className="text-neutral-400 text-xs mt-3">
              No spam. Unsubscribe anytime.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Newsletter;
