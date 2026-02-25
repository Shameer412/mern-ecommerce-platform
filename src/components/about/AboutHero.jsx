import React from 'react';

const AboutHero = () => {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 bg-neutral-950 text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2670"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="container mx-auto relative z-10 text-center max-w-4xl mix-blend-difference">
                <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 border border-white rounded-full mb-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Est. 2024</span>
                </div>
                <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] mb-8 uppercase text-white">
                    The Aura of <br/>
                    <span>Excellence.</span>
                </h1>
                <p className="hero-desc text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto font-medium">
                    We are architects of style. LUXE Aura bridges the gap between avant-garde couture and everyday luxury, crafted for those who lead.
                </p>
            </div>
        </section>
    );
};

export default AboutHero;
