import React from 'react';
import { Link } from 'react-router-dom';

const AboutCTA = () => {
    return (
        <section className="py-24 md:py-40 text-center px-6 reveal-up relative overflow-hidden bg-neutral-100">

            {/* Diagonal Image 1 (Top-Left Half) */}
            <div className="absolute inset-0 pointer-events-none select-none mix-blend-multiply" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}>
                <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop"
                    className="w-full h-full object-cover opacity-20"
                    alt=""
                />
            </div>

            {/* Diagonal Image 2 (Bottom-Right Half) */}
            <div className="absolute inset-0 pointer-events-none select-none mix-blend-multiply" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}>
                <img
                    src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2000&auto=format&fit=crop"
                    className="w-full h-full object-cover opacity-20"
                    alt=""
                />
            </div>

            {/* The Diagonal Line Separation */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[150%] h-[2px] bg-black/20 origin-top-right -rotate-45 translate-x-[30%] -translate-y-[30%]" />
                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                    <line x1="0" y1="100%" x2="100%" y2="0" stroke="rgba(0,0,0,0.1)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
            </div>

            <div className="container mx-auto relative z-10">
                <div className="inline-block border border-neutral-300 px-4 py-2 text-[10px] font-bold tracking-[0.3em] uppercase mb-8 bg-white/50 backdrop-blur-sm">
                    Join The Movement
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase mb-10 leading-[0.9]">
                    Ready to <br/> Upgrade?
                </h2>
                <Link
                    to="/shop"
                    className="inline-block bg-black text-white px-12 py-5 text-sm font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-xl"
                >
                    Explore The Shop
                </Link>
            </div>
        </section>
    );
};

export default AboutCTA;
