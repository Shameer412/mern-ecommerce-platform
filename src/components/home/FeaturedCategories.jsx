import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  {
    id: 1,
    name: 'Men',
    tagline: 'Sharp & Sophisticated',
    itemCount: 240,
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=1000',
    link: '/shop/men',
    size: 'large'
  },
  {
    id: 2,
    name: 'Women',
    tagline: 'Elegant & Bold',
    itemCount: 320,
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000',
    link: '/shop/women',
    size: 'large'
  },
  {
    id: 3,
    name: 'Kids',
    tagline: 'Fun & Playful',
    itemCount: 156,
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=1000',
    link: '/shop/kids',
    size: 'small'
  },
  {
    id: 4,
    name: 'Watches',
    tagline: 'Timeless Pieces',
    itemCount: 89,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1000',
    link: '/shop/watches',
    size: 'small'
  },
  {
    id: 5,
    name: 'Shoes',
    tagline: 'Step in Style',
    itemCount: 178,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1000',
    link: '/shop/shoes',
    size: 'small'
  },
  {
    id: 6,
    name: 'Perfumes',
    tagline: 'Signature Scents',
    itemCount: 64,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1000',
    link: '/shop/perfumes',
    size: 'small'
  },
];

const FeaturedCategories = () => {
  return (
    <section className="py-24 bg-neutral-50">
      <div className="container mx-auto px-4 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-[0.3em] text-neutral-400 uppercase mb-4">
            Explore
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
            Shop by Category
          </h2>
          <p className="text-neutral-500 text-lg max-w-xl mx-auto">
            Discover curated collections crafted for every style and occasion
          </p>
        </motion.div>

        {/* Category Grid - Bento Style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {/* Large Cards - Men & Women */}
          {categories.filter(c => c.size === 'large').map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="col-span-2 row-span-2"
            >
              <Link
                to={category.link}
                className="group relative block h-[500px] md:h-[600px] overflow-hidden bg-neutral-200"
              >
                {/* Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
                  <div className="transform transition-all duration-500 group-hover:-translate-y-2">
                    <span className="text-white/60 text-sm font-medium tracking-wider uppercase mb-2 block">
                      {category.itemCount}+ Items
                    </span>
                    <h3 className="text-4xl md:text-5xl font-black text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-white/70 text-lg mb-4">{category.tagline}</p>

                    {/* Arrow Button */}
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-black transform transition-all duration-300 group-hover:scale-110 group-hover:bg-black group-hover:text-white">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Small Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-4 md:mt-6">
          {categories.filter(c => c.size === 'small').map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
            >
              <Link
                to={category.link}
                className="group relative block h-[280px] overflow-hidden bg-neutral-200"
              >
                {/* Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="text-white/50 text-xs font-medium tracking-wider uppercase mb-1">
                    {category.itemCount} Items
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                    {category.name}
                  </h3>
                  <span className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center">
                    Explore <ArrowUpRight size={14} className="ml-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
