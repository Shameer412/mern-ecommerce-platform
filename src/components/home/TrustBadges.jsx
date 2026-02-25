import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Truck, ShieldCheck, RefreshCw, Headphones } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const badges = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Enjoy free delivery on all orders above Rs. 5,000 across Pakistan'
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payment',
    description: 'Your transactions are protected with 256-bit SSL encryption'
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: 'Not satisfied? Return within 30 days for a full refund'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our dedicated team is here to help you anytime, anywhere'
  }
];

const TrustBadges = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-[#111] text-white relative overflow-hidden">

      {/* Background - Diagonal Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[1px] bg-white origin-left"
            style={{
              top: `${i * 5}%`,
              left: 0,
              right: 0,
              transform: 'rotate(-5deg) scaleX(1.5)',
            }}
          />
        ))}
      </div>

      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-white/10" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-white/10" />

      {/* Large "%" watermark */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[300px] font-black text-white/[0.02] leading-none">
        %
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Why Shop With Us?</h2>
          <p className="text-white/50 max-w-xl mx-auto">
            We're committed to providing the best shopping experience with premium quality and exceptional service.
          </p>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {badges.map((badge, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="group relative bg-white/5 border border-white/10 p-6 hover:bg-white hover:text-black transition-all duration-500 text-center"
            >
              {/* Number indicator */}
              <span className="absolute top-3 left-3 text-xs font-bold text-white/20 group-hover:text-black/20 transition-colors">
                0{i + 1}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 mx-auto mb-5 border border-white/20 group-hover:border-black/20 rounded-full flex items-center justify-center transition-all duration-300">
                <badge.icon
                  size={24}
                  className="text-white group-hover:text-black transition-colors duration-300"
                  strokeWidth={1.5}
                />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold mb-2">{badge.title}</h3>

              {/* Description */}
              <p className="text-white/50 group-hover:text-black/60 text-sm leading-relaxed transition-colors">{badge.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustBadges;
