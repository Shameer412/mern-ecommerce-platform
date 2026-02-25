import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=2070',
    title: 'ELEGANCE',
    subtitle: 'Fall Collection 2026',
    description: 'Redefining luxury through minimalist design.'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=2071',
    title: 'BOLDNESS',
    subtitle: 'Urban Series',
    description: 'Strike a pose with our avant-garde street wear.'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=2070',
    title: 'TIMELESS',
    subtitle: 'Heritage Line',
    description: 'Classics that never fade away.'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2070',
    title: 'ICONIC',
    subtitle: 'Signature Accessories',
    description: 'Details that define your personal style.'
  }
];

const Hero = () => {
  const containerRef = useRef(null);

  // Track scroll progress within the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map vertical scroll to horizontal movement (0% to -300% for 4 slides)
  // We want to show 4 slides, so we move 3 full widths to left
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-300%"]);

  // Parallax / Opacity effects for text
  const opacity = useTransform(smoothProgress, [0.9, 1], [1, 0]);
  const scale = useTransform(smoothProgress, [0.9, 1], [1, 0.9]);

  return (
    // Height set to 400vh to give enough scroll distance for 4 slides
    <section ref={containerRef} className="relative h-[400vh] bg-black">

      {/* Sticky Container */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">

        {/* Scrim for Navbar Visibility - CRITICAL for "Flow" + "Visibility" */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-40 pointer-events-none" />

        {/* Horizontal Moving Track */}
        <motion.div
          style={{ x, opacity, scale }}
          className="flex h-full w-full"
        >
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="flex-shrink-0 w-full h-full relative flex items-center justify-center overflow-hidden"
            >
              {/* Image with slight parallax against the slide movement for depth */}
              {/* Note: We can add local parallax here too if desired, but let's keep it clean first */}
              <div className="absolute inset-0">
                 <img
                   src={slide.image}
                   alt={slide.title}
                   className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                 />
                 {/* Removed dark overlay for vibrant look as requested */}
              </div>

              {/* Centered Content */}
              <div className="relative z-10 text-center px-4 max-w-4xl mix-blend-difference text-white">
                 <motion.p
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.5, delay: 0.2 }}
                   className="text-lg md:text-xl font-mono tracking-widest uppercase mb-4"
                 >
                   {slide.subtitle}
                 </motion.p>
                 <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="text-7xl md:text-9xl font-black tracking-tighter mb-6"
                 >
                    {slide.title}
                 </motion.h2>
                 <motion.p
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   transition={{ duration: 0.5, delay: 0.4 }}
                   className="text-xl md:text-2xl font-light italic text-gray-200"
                 >
                   &ldquo;{slide.description}&rdquo;
                 </motion.p>
              </div>

              {/* Progress Indicator Specific to Slide */}
              <div className="absolute bottom-12 left-12 text-white/50 text-9xl font-bold opacity-20 pointer-events-none select-none">
                0{index + 1}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Floating Scroll Indicator */}
        <motion.div
           style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
           className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white flex flex-col items-center pointer-events-none"
        >
           <span className="text-xs uppercase tracking-widest mb-2">Scroll to Explore</span>
           <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
        </motion.div>

        {/* Global Progress Bar */}
        <div className="absolute bottom-0 left-0 h-1 bg-white/20 w-full z-50">
           <motion.div
             style={{ scaleX: scrollYProgress }}
             className="h-full bg-white origin-left"
           />
        </div>

      </div>
    </section>
  );
};

export default Hero;
