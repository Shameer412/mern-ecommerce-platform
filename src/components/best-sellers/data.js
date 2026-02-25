// Best Sellers Data
export const bestSellersProducts = [
  { id: 501, name: 'Premium Leather Jacket', price: 45900, originalPrice: 65000, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=600', category: 'Men', sold: 1250, rating: 4.9 },
  { id: 502, name: 'Silk Evening Gown', price: 38900, originalPrice: 52000, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600', category: 'Women', sold: 980, rating: 4.8 },
  { id: 503, name: 'Classic White Sneakers', price: 18900, originalPrice: 24000, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600', category: 'Shoes', sold: 2340, rating: 4.9 },
  { id: 504, name: 'Designer Handbag', price: 52000, originalPrice: 68000, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600', category: 'Accessories', sold: 756, rating: 4.7 },
  { id: 505, name: 'Cashmere Sweater', price: 28900, originalPrice: 38000, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600', category: 'Women', sold: 1120, rating: 4.8 },
  { id: 506, name: 'Signature Perfume', price: 15900, originalPrice: 22000, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600', category: 'Perfumes', sold: 1890, rating: 4.9 },
  { id: 507, name: 'Wool Blend Coat', price: 55000, originalPrice: 72000, image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=600', category: 'Women', sold: 890, rating: 4.8 },
  { id: 508, name: 'Leather Oxford Shoes', price: 32000, originalPrice: 42000, image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&q=80&w=600', category: 'Shoes', sold: 1560, rating: 4.9 },
  { id: 509, name: 'Slim Fit Chinos', price: 8900, originalPrice: 12000, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=600', category: 'Men', sold: 2100, rating: 4.7 },
  { id: 510, name: 'Statement Earrings', price: 6500, originalPrice: 9000, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600', category: 'Accessories', sold: 1340, rating: 4.8 },
  { id: 511, name: 'Linen Summer Dress', price: 14900, originalPrice: 19000, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600', category: 'Women', sold: 1780, rating: 4.9 },
  { id: 512, name: 'Chronograph Watch', price: 45000, originalPrice: 58000, image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&q=80&w=600', category: 'Accessories', sold: 670, rating: 4.9 },
];

export const categories = ['All', 'Men', 'Women', 'Shoes', 'Accessories', 'Perfumes'];
export const sortOptions = ['Best Selling', 'Highest Rated', 'Price: Low to High', 'Price: High to Low'];

// Top 3 for hero showcase
export const topSellers = bestSellersProducts.slice(0, 3);
