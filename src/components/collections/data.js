// Complete E-commerce Data Structure

// Main Categories with Subcategories
export const mainCategories = [
  {
    id: 'men',
    name: 'Men',
    slug: 'men',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    description: 'Discover our men\'s collection',
    itemCount: 156,
    subcategories: [
      { id: 'men-shirts', name: 'Shirts', slug: 'shirts', itemCount: 45 },
      { id: 'men-pants', name: 'Pants', slug: 'pants', itemCount: 32 },
      { id: 'men-jackets', name: 'Jackets & Coats', slug: 'jackets', itemCount: 28 },
      { id: 'men-tshirts', name: 'T-Shirts', slug: 't-shirts', itemCount: 51 },
    ],
  },
  {
    id: 'women',
    name: 'Women',
    slug: 'women',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800',
    description: 'Explore women\'s fashion',
    itemCount: 234,
    subcategories: [
      { id: 'women-dresses', name: 'Dresses', slug: 'dresses', itemCount: 67 },
      { id: 'women-tops', name: 'Tops & Blouses', slug: 'tops', itemCount: 58 },
      { id: 'women-bottoms', name: 'Pants & Skirts', slug: 'bottoms', itemCount: 45 },
      { id: 'women-outerwear', name: 'Outerwear', slug: 'outerwear', itemCount: 34 },
    ],
  },
  {
    id: 'kids',
    name: 'Kids',
    slug: 'kids',
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=800',
    description: 'Styles for little ones',
    itemCount: 89,
    subcategories: [
      { id: 'kids-boys', name: 'Boys', slug: 'boys', itemCount: 45 },
      { id: 'kids-girls', name: 'Girls', slug: 'girls', itemCount: 44 },
    ],
  },
  {
    id: 'accessories',
    name: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    description: 'Complete your look',
    itemCount: 128,
    subcategories: [
      { id: 'acc-bags', name: 'Bags', slug: 'bags', itemCount: 42 },
      { id: 'acc-jewelry', name: 'Jewelry', slug: 'jewelry', itemCount: 38 },
      { id: 'acc-watches', name: 'Watches', slug: 'watches', itemCount: 24 },
      { id: 'acc-sunglasses', name: 'Sunglasses', slug: 'sunglasses', itemCount: 24 },
    ],
  },
  {
    id: 'shoes',
    name: 'Shoes',
    slug: 'shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    description: 'Step up your style',
    itemCount: 95,
    subcategories: [
      { id: 'shoes-sneakers', name: 'Sneakers', slug: 'sneakers', itemCount: 38 },
      { id: 'shoes-formal', name: 'Formal', slug: 'formal', itemCount: 22 },
      { id: 'shoes-casual', name: 'Casual', slug: 'casual', itemCount: 35 },
    ],
  },
  {
    id: 'perfumes',
    name: 'Perfumes',
    slug: 'perfumes',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
    description: 'Signature scents',
    itemCount: 45,
    subcategories: [
      { id: 'perf-men', name: 'For Him', slug: 'for-him', itemCount: 22 },
      { id: 'perf-women', name: 'For Her', slug: 'for-her', itemCount: 23 },
    ],
  },
];

// Themed Collections
export const themedCollections = [
  {
    id: 1,
    name: 'Summer Essentials',
    slug: 'summer-essentials',
    tagline: 'Beat the Heat',
    description: 'Light, breezy pieces perfect for warm days',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1200',
    itemCount: 48,
    color: '#FF6B35',
  },
  {
    id: 2,
    name: 'Urban Streetwear',
    slug: 'urban-streetwear',
    tagline: 'City Explorer',
    description: 'Bold styles for the modern street',
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&q=80&w=1200',
    itemCount: 36,
    color: '#1A1A2E',
  },
  {
    id: 3,
    name: 'Office Elegance',
    slug: 'office-elegance',
    tagline: 'Power Dressing',
    description: 'Sophisticated looks for professionals',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
    itemCount: 52,
    color: '#16213E',
  },
  {
    id: 4,
    name: 'Weekend Casual',
    slug: 'weekend-casual',
    tagline: 'Relaxed Vibes',
    description: 'Comfortable fits for laid-back moments',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200',
    itemCount: 44,
    color: '#F4A261',
  },
  {
    id: 5,
    name: 'Evening Glamour',
    slug: 'evening-glamour',
    tagline: 'Shine Bright',
    description: 'Statement pieces for special nights',
    image: 'https://images.unsplash.com/photo-1518577915332-c2a19f149a75?auto=format&fit=crop&q=80&w=1200',
    itemCount: 28,
    color: '#2D132C',
  },
  {
    id: 6,
    name: 'Active Life',
    slug: 'active-life',
    tagline: 'Move Freely',
    description: 'Performance gear for active lifestyles',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=1200',
    itemCount: 38,
    color: '#00B4D8',
  },
];

// Featured Lookbooks
export const lookbooks = [
  {
    id: 1,
    title: 'Spring/Summer 2024',
    subtitle: 'The Art of Light',
    description: 'A celebration of warm tones and flowing silhouettes, designed for the season of renewal.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1920',
    products: [
      { id: 101, name: 'Linen Wrap Dress', price: 18900, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400' },
      { id: 102, name: 'Straw Tote Bag', price: 8900, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=400' },
      { id: 103, name: 'Gold Hoop Earrings', price: 4500, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400' },
    ],
  },
  {
    id: 2,
    title: 'Minimalist Edit',
    subtitle: 'Less is More',
    description: 'Timeless essentials that form the foundation of effortless style.',
    image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?auto=format&fit=crop&q=80&w=1920',
    products: [
      { id: 201, name: 'White Cotton Shirt', price: 7900, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400' },
      { id: 202, name: 'Black Tailored Pants', price: 12900, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=400' },
      { id: 203, name: 'Leather Belt', price: 5900, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400' },
    ],
  },
];

// Curated/Trending Items
export const curatedSections = [
  {
    id: 'editors-picks',
    title: "Editor's Picks",
    subtitle: 'Handpicked favorites',
    products: [
      { id: 301, name: 'Silk Blend Scarf', price: 7900, image: 'https://images.unsplash.com/photo-1601370690183-1c7796ecec61?auto=format&fit=crop&q=80&w=400', category: 'Accessories' },
      { id: 302, name: 'Oversized Wool Coat', price: 35900, image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=400', category: 'Women' },
      { id: 303, name: 'Chronograph Watch', price: 45000, image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&q=80&w=400', category: 'Accessories' },
      { id: 304, name: 'Designer Sunglasses', price: 15900, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400', category: 'Accessories' },
    ],
  },
  {
    id: 'trending-now',
    title: 'Trending Now',
    subtitle: 'Most popular this week',
    products: [
      { id: 401, name: 'Classic Sneakers', price: 21000, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=400', category: 'Shoes' },
      { id: 402, name: 'Floral Midi Dress', price: 18900, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400', category: 'Women' },
      { id: 403, name: 'Linen Summer Blazer', price: 27900, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=400', category: 'Men' },
      { id: 404, name: 'Leather Crossbody', price: 24900, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=400', category: 'Accessories' },
    ],
  },
];

// Category tabs for navigation
export const categoryTabs = ['All', 'Men', 'Women', 'Kids', 'Accessories', 'Shoes', 'Perfumes'];

// Best Sellers
export const bestSellers = [
  { id: 501, name: 'Premium Leather Jacket', price: 45900, originalPrice: 65000, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=400', category: 'Men', sold: 1250, rating: 4.9 },
  { id: 502, name: 'Silk Evening Gown', price: 38900, originalPrice: 52000, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400', category: 'Women', sold: 980, rating: 4.8 },
  { id: 503, name: 'Classic White Sneakers', price: 18900, originalPrice: 24000, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=400', category: 'Shoes', sold: 2340, rating: 4.9 },
  { id: 504, name: 'Designer Handbag', price: 52000, originalPrice: 68000, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=400', category: 'Accessories', sold: 756, rating: 4.7 },
  { id: 505, name: 'Cashmere Sweater', price: 28900, originalPrice: 38000, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=400', category: 'Women', sold: 1120, rating: 4.8 },
  { id: 506, name: 'Signature Perfume', price: 15900, originalPrice: 22000, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400', category: 'Perfumes', sold: 1890, rating: 4.9 },
];
