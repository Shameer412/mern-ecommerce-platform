import React from 'react';
import { motion } from 'framer-motion';

const ContactHero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-50">
           <img
               src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2070&auto=format&fit=crop"
               className="w-full h-full object-cover grayscale"
               alt="Background"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      <div className="container mx-auto relative z-10 text-center max-w-4xl mix-blend-difference">
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
        >
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-white/30 rounded-full mb-8 backdrop-blur-md">
                <span className="text-xs font-bold uppercase tracking-wider text-white">Get in Touch</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-6 leading-none">
                Let's <br/> Connect.
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto">
                Whether you have a question about a product or simply want to say hello, we are here for you.
            </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactHero;
