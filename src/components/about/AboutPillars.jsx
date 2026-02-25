import React from 'react';
import { Zap, Target, Heart } from 'lucide-react';

const AboutPillars = () => {
    return (
        <section className="py-24 md:py-32 bg-neutral-50 px-6 md:px-12 reveal-up">
            <div className="container mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-400 block mb-3">Our DNA</span>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase mb-6">Built Different.</h2>
                    <p className="text-neutral-500 text-lg">
                        The three pillars that hold up the LUXE Aura universe.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <Zap size={24} className="text-white" />,
                            title: "Radical Quality",
                            desc: "Top 1% of materials sourced globally. We obsess over every micron of fabric.",
                            bg: "bg-neutral-900"
                        },
                        {
                            icon: <Target size={24} className="text-white" />,
                            title: "Future Vision",
                            desc: "Designs that anticipate the next decade. We don't chase the new; we create it.",
                            bg: "bg-neutral-800"
                        },
                        {
                            icon: <Heart size={24} className="text-white" />,
                            title: "Authentic Soul",
                            desc: "A brand for the leaders, not the followers. Wearing LUXE is a statement of intent.",
                            bg: "bg-neutral-900"
                        }
                    ].map((item, i) => (
                        <div key={i} className={`${item.bg} text-white p-10 group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden`}>
                            <div className="mb-8 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">{item.title}</h3>
                            <p className="text-white/60 leading-relaxed text-sm">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutPillars;
