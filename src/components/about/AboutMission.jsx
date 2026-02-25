import React from 'react';
import {ArrowRight} from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutMission = () => {
    return (
        <section className="py-24 md:py-32 px-6 md:px-12 reveal-up">
            <div className="container mx-auto grid lg:grid-cols-2 gap-16 md:gap-24 items-center">

                {/* Visual Side */}
                <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-neutral-100 group">
                    <img
                        src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1200"
                        alt="Mission"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-8 left-8 right-8">
                        <div className="bg-white/90 backdrop-blur p-6">
                            <p className="text-xs font-bold tracking-[0.2em] uppercase text-neutral-400 mb-2">Philosophy</p>
                            <p className="text-xl font-bold leading-tight">"We don't follow trends. We set the standard."</p>
                        </div>
                    </div>
                </div>

                {/* Content Side */}
                <div className="space-y-10">
                    <div>
                        <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-400 block mb-3">Who We Are</span>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase leading-tight">
                            Redefining <br/> Modern Luxury.
                        </h2>
                    </div>

                    <div className="space-y-6 text-neutral-500 text-lg leading-relaxed">
                        <p>
                            LUXE Aura was born from a frustration with the ordinary. In a world of fast fashion, we chose to slow down and focus on what matters: <strong>Soul. Craft. Detail.</strong>
                        </p>
                        <p>
                            Our collections are limited runs, sourced from the finest ateliers in Europe and Japan. We prioritize ethical production and radical transparency in every thread.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="/shop"
                            className="group flex items-center gap-3 bg-black text-white px-8 py-4 font-bold text-sm uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                        >
                            Shop Collection
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMission;
