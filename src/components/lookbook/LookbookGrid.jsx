import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useCart } from '../../context/CartContext';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { lookbooks } from '../collections/data';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LookSection = ({ look, index }) => {
    const sectionRef = useRef(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax on Image
            gsap.fromTo(".look-image",
                { y: "-15%" },
                {
                    y: "15%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    }
                }
            );

            // Smooth Content Reveal
            gsap.fromTo(".look-content > *",
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.15,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 bg-black border-t border-white/5 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                <div className={`flex flex-col lg:flex-row items-center gap-12 md:gap-24 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

                    {/* Visual Side */}
                    <div className="w-full lg:w-1/2">
                         <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
                             <img
                                src={look.image}
                                alt={look.title}
                                className="look-image absolute inset-0 w-full h-[130%] object-cover"
                             />
                             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                             <div className="absolute top-8 left-8">
                                 <span className="text-4xl md:text-6xl font-serif italic text-white/20">0{index + 1}</span>
                             </div>
                         </div>
                    </div>

                    {/* Content Side */}
                    <div className={`look-content w-full lg:w-1/2 space-y-8 ${index % 2 === 1 ? 'lg:text-right flex flex-col items-end' : ''}`}>
                        <div className="max-w-xl">
                            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-4">{look.subtitle}</span>
                            <h2 className="text-4xl md:text-6xl font-serif italic text-white mb-6 uppercase tracking-tight leading-none">{look.title}</h2>
                            <p className="text-sm md:text-lg text-white/50 leading-relaxed font-light">
                                {look.description}
                            </p>
                        </div>

                        {/* Shop the Look Box */}
                        <div className="p-8 bg-white/5 border border-white/10 rounded-sm space-y-6 w-full max-w-sm">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/10 pb-4">
                                Shop the Look
                            </p>
                            <div className="space-y-4">
                                {look.products.map((product) => (
                                    <div key={product.id} className="flex items-center gap-4 group cursor-pointer">
                                        <div className="w-16 h-20 overflow-hidden bg-neutral-900 flex-shrink-0">
                                            <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                        <div className="flex-1 text-left">
                                            <h4 className="text-xs font-bold text-white mb-1 uppercase tracking-wider">{product.name}</h4>
                                            <span className="text-[10px] text-white/40 tracking-widest">Rs. {product.price.toLocaleString()}</span>
                                        </div>
                                        <button
                                            onClick={() => addToCart(product)}
                                            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                                        >
                                            <ShoppingBag size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            className={`magnetic-btn flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white group ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
                            onMouseMove={(e) => {
                                const btn = e.currentTarget;
                                const rect = btn.getBoundingClientRect();
                                const x = e.clientX - rect.left - rect.width / 2;
                                const y = e.clientY - rect.top - rect.height / 2;
                                gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: "power2.out" });
                            }}
                            onMouseLeave={(e) => {
                                gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
                            }}
                        >
                            <span className="border-b border-white/30 pb-1 group-hover:border-white transition-colors">Explore Category</span>
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

const LookbookGrid = () => {
    // We add more dynamic looks by reusing the data or mock expanding it
    const extendedLooks = [
        ...lookbooks,
        {
            id: 3,
            title: "Urban Nocturnal",
            subtitle: "City Shadows",
            description: "A deep dive into monochromatic tech-wear. Function meets extreme obsidian aesthetics.",
            image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000",
            products: [
                { id: 301, name: "Matte Tech Parka", price: 42000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400" },
                { id: 302, name: "Combat Pant Noir", price: 15500, image: "https://images.unsplash.com/photo-1624371414361-e6e8ea737887?q=80&w=400" }
            ]
        }
    ];

    return (
        <div className="bg-black">
            {extendedLooks.map((look, index) => (
                <LookSection key={look.id} look={look} index={index} />
            ))}

            {/* Newsletter / Final CTA */}
            <section className="py-32 text-center bg-black border-t border-white/5">
                <div className="max-w-2xl mx-auto px-6">
                    <h3 className="text-4xl md:text-6xl font-serif italic text-white/20 mb-12">The Story Never Ends.</h3>
                    <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/40 mb-12">Sign up for the next chapter</p>
                    <div className="relative flex max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="EMAIL ADDRESS"
                            className="w-full bg-transparent border-b border-white/20 py-4 text-xs tracking-widest text-white focus:outline-none focus:border-white transition-colors"
                        />
                        <button className="absolute right-0 bottom-4 text-white hover:translate-x-1 transition-transform">
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LookbookGrid;
