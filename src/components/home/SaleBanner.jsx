import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

gsap.registerPlugin(ScrollTrigger);

// Sale related fashion images
const saleImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200',
    label: 'Women'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800',
    label: 'Men'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?auto=format&fit=crop&q=80&w=800',
    label: 'Shoes'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    label: 'Watches'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    label: 'Bags'
  },
];

const SaleBanner = () => {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const mainImageRef = useRef(null);
  const [activeImage, setActiveImage] = useState(saleImages[0]);

  // Countdown
  const [time, setTime] = useState({ d: 2, h: 18, m: 45, s: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { d, h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; d--; }
        if (d < 0) { d = 0; h = 0; m = 0; s = 0; }
        return { d, h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle image click
  const handleImageClick = (image) => {
    if (image.id !== activeImage.id) {
      gsap.to(mainImageRef.current, {
        opacity: 0,
        duration: 0.15,
        onComplete: () => {
          setActiveImage(image);
          gsap.to(mainImageRef.current, {
            opacity: 1,
            duration: 0.2,
          });
        },
      });
    }
  };

  return (
    <section ref={sectionRef} className="bg-white">
      <div className="grid md:grid-cols-2">

        {/* Left - Content */}
        <div
          ref={leftRef}
          className="bg-black text-white flex items-center p-8 md:p-12 lg:p-16 order-2 md:order-1 min-h-[400px] md:min-h-[600px]"
        >
          <div className="max-w-md">
            {/* Badge */}
            <span className="inline-block border border-white/30 px-4 py-2 text-[10px] tracking-[0.3em] uppercase mb-6">
              Exclusive Offer
            </span>

            {/* Main Text */}
            <h2 className="text-5xl md:text-6xl font-black leading-[0.9] tracking-tight mb-4">
              SEASON
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-400 to-white">
                SALE
              </span>
            </h2>

            {/* Discount */}
            <div className="flex items-baseline gap-3 mb-5">
              <span className="text-6xl font-black">50%</span>
              <span className="text-lg text-white/50 uppercase tracking-widest">Off</span>
            </div>

            {/* Description */}
            <p className="text-white/50 mb-6 text-sm">
              Premium styles at unbeatable prices. Limited time only.
            </p>

            {/* Countdown */}
            <div className="flex gap-4 mb-8">
              {[
                { v: time.d, l: 'Days' },
                { v: time.h, l: 'Hrs' },
                { v: time.m, l: 'Min' },
                { v: time.s, l: 'Sec' },
              ].map((i, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl font-bold mb-1">
                    {i.v.toString().padStart(2, '0')}
                  </div>
                  <div className="text-[9px] uppercase tracking-widest text-white/40">{i.l}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              to="/sale"
              className="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 font-bold text-sm uppercase tracking-widest hover:bg-neutral-200 transition-colors"
            >
              Shop Now
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right - Image Gallery with Medium Zoom */}
        <div className="order-1 md:order-2 p-3 md:p-4 bg-neutral-100 h-[400px] md:h-[600px]">
          <div className="h-full flex flex-col gap-3">

            {/* Main Large Image with Click-to-Zoom */}
            <div
              ref={mainImageRef}
              className="h-[280px] md:h-[480px] overflow-hidden relative"
            >
              <Zoom zoomMargin={40}>
                <img
                  src={activeImage.src}
                  alt={activeImage.label}
                  className="w-full h-[280px] md:h-[480px] object-cover cursor-zoom-in"
                />
              </Zoom>

              {/* Active label */}
              <div className="absolute bottom-4 left-4 bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider pointer-events-none">
                {activeImage.label} Collection
              </div>

              {/* Zoom hint */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 text-xs font-medium pointer-events-none">
                Click to zoom
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-5 gap-2 h-[70px] md:h-[90px]">
              {saleImages.map((img) => (
                <button
                  key={img.id}
                  onClick={() => handleImageClick(img)}
                  className={`overflow-hidden relative group transition-all duration-300 ${
                    activeImage.id === img.id
                      ? 'ring-2 ring-black ring-offset-2'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Label overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white text-[9px] font-bold uppercase tracking-wider">{img.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SaleBanner;
