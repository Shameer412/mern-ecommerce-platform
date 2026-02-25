import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutHero from '../components/about/AboutHero';
import AboutMission from '../components/about/AboutMission';
import AboutPillars from '../components/about/AboutPillars';
import AboutCTA from '../components/about/AboutCTA';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const mainRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);

        const ctx = gsap.context(() => {
            // Standard Section Reveal (Matches TrendingProducts / NewArrivals)
            gsap.utils.toArray('.reveal-up').forEach((el) => {
                gsap.fromTo(el,
                    { y: 60, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 85%',
                        }
                    }
                );
            });

            // Hero Animation (Matches BestSellersHero logic, but now elements are inside AboutHero)
            // Note: Since elements are now in a child component, we might need to target them globally or pass a ref.
            // Using global class selectors is fine here for simplicity as long as class names match.
            const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
            tl.fromTo('.hero-badge', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5 })
              .fromTo('.hero-title', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.3')
              .fromTo('.hero-desc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.4');

        }, mainRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-white text-black min-h-screen">
            <AboutHero />
            <AboutMission />
            <AboutPillars />
            <AboutCTA />
        </div>
    );
};

export default About;
