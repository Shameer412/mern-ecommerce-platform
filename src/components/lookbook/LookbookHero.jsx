import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
    {
        id: 1,
        title: "Aura Noir",
        subtitle: "Minimalism Redefined",
        image: "https://images.unsplash.com/photo-1539109132332-629ppk20m3df?q=80&w=2670&auto=format&fit=crop",
        meta: "Collection 01 // Autumn 2026"
    },
    {
        id: 2,
        title: "Midnight Velvet",
        subtitle: "Gothic Renaissance",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2670&auto=format&fit=crop",
        meta: "Collection 02 // Winter 2026"
    },
    {
        id: 3,
        title: "Modern Sculpt",
        subtitle: "Brutalist Elegance",
        image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=2670&auto=format&fit=crop",
        meta: "Collection 03 // Spring 2026"
    }
];

const LookbookHero = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen bg-black overflow-hidden select-none">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    className="absolute inset-0 flex"
                    initial="initial"
                    animate="animate"
                    exit="exit"
                >
                    {/* Left Split: Image */}
                    <div className="relative w-full h-full md:w-[60%] overflow-hidden">
                        <motion.img
                            src={slides[current].image}
                            alt={slides[current].title}
                            className="w-full h-full object-cover"
                            initial={{ scale: 1.2, x: 20 }}
                            animate={{ scale: 1, x: 0 }}
                            exit={{ scale: 1.1, x: -20 }}
                            transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
                        />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>

                    {/* Right Split: Content (Hidden on Mobile, overlay instead) */}
                    <div className="hidden md:flex w-[40%] h-full bg-black flex-col justify-center px-20 border-l border-white/5">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 1 }}
                        >
                            <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/30 block mb-8 italic">
                                {slides[current].meta}
                            </span>
                            <h2 className="text-[5vw] font-serif italic text-white leading-tight mb-4 lowercase tracking-tighter">
                                {slides[current].title}
                            </h2>
                            <p className="text-xs uppercase tracking-[0.4em] text-white/50 font-light">
                                {slides[current].subtitle}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 1, duration: 1.5 }}
                            className="w-24 h-[1px] bg-white/20 mt-16 origin-left"
                        />
                    </div>

                    {/* Mobile Overlay Content */}
                    <div className="md:hidden absolute inset-0 flex flex-col justify-center items-center text-center p-6 bg-black/40">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                        >
                             <h2 className="text-5xl font-serif italic text-white mb-2">{slides[current].title}</h2>
                             <p className="text-[10px] uppercase tracking-widest text-white/60">{slides[current].subtitle}</p>
                        </motion.div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Slider Indicators */}
            <div className="absolute bottom-12 right-12 z-20 flex gap-4">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`group relative h-12 w-[2px] transition-all duration-500 overflow-hidden ${current === i ? 'bg-white/40' : 'bg-white/10 hover:bg-white/20'}`}
                    >
                        {current === i && (
                            <motion.div
                                layoutId="activeInd"
                                className="absolute inset-x-0 top-0 bg-white"
                                initial={{ height: "0%" }}
                                animate={{ height: "100%" }}
                                transition={{ duration: 6, ease: "linear" }}
                            />
                        )}
                    </button>
                ))}
            </div>

            {/* Global Branding / Minimalist Overlays */}
            <div className="absolute top-12 left-12 z-20 pointer-events-none">
                <span className="text-[10px] font-bold tracking-[1em] text-white/20 uppercase">Cinematic Sequence // 04</span>
            </div>

            {/* Bottom Gradient for Scroll Indication */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
        </section>
    );
};

export default LookbookHero;
