import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'sonner';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Fetching with a large limit to simulate "all products" for legacy context support if needed,
                // or just accept it's paginated. For now, let's try to get a reasonable amount or handle the pagination.
                // Or better, let's keep the context simple and just store the first page, but warn that helpers might be incomplete.
                // Ideally, we move away from client-side filtering in Context.
                const { data } = await api.get('/products?limit=100'); // Temporary fix: fetch 100 to cover most existing items
                setProducts(data.products || data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch products", err);
                setError(err.message);
                setLoading(false);
                toast.error('Failed to load products');
            }
        };

        fetchProducts();
    }, []);

    // Helper functions - These now rely on the 'products' state which might be partial
    const getProductById = (id) => products.find(p => p.id === Number(id) || p._id === id);
    // These should definitely be replaced by direct API calls in components for accuracy
    const getTrendingProducts = () => products.filter(p => p.trending);
    const getNewArrivals = () => products.filter(p => p.newArrival);
    const getBestSellers = () => products.filter(p => p.bestSeller);
    const getRelatedProducts = (category, currentId) =>
        products.filter(p => p.category === category && p.id !== currentId).slice(0, 4);

    return (
        <ShopContext.Provider value={{
            products,
            loading,
            error,
            getProductById,
            getTrendingProducts,
            getNewArrivals,
            getBestSellers,
            getRelatedProducts
        }}>
            {children}
        </ShopContext.Provider>
    );
};
