import React, { useEffect } from 'react';
import LookbookHero from '../components/lookbook/LookbookHero';
import LookbookGrid from '../components/lookbook/LookbookGrid';
import { motion } from 'framer-motion';

const Lookbook = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-black text-white min-h-screen"
        >
            <LookbookHero />
            <LookbookGrid />
        </motion.div>
    );
};

export default Lookbook;
