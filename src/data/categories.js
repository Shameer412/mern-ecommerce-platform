// Shop mega-menu categories with subcategories
export const shopCategories = [
  {
    name: 'Men',
    items: ['T-Shirts', 'Shirts', 'Jeans', 'Suits', 'Jackets', 'Ethnic Wear']
  },
  {
    name: 'Women',
    items: ['Dresses', 'Tops', 'Jeans', 'Kurtis', 'Sarees', 'Jackets']
  },
  {
    name: 'Kids',
    items: ['Boys Clothing', 'Girls Clothing', 'Baby Wear', 'School Uniforms']
  },
  {
    name: 'Shoes',
    items: ['Men\'s Shoes', 'Women\'s Shoes', 'Kids\' Shoes', 'Sports Shoes', 'Sandals']
  },
  {
    name: 'Watches',
    items: ['Luxury', 'Smart Watches', 'Casual', 'Sports', 'Classic']
  },
  {
    name: 'Perfumes',
    items: ['Men\'s Fragrance', 'Women\'s Fragrance', 'Unisex', 'Gift Sets', 'Body Mists']
  },
];

// Main navbar tabs
export const navTabs = [
  { id: 'new-arrivals', name: 'New Arrivals', link: '/new-arrivals', hasDropdown: false },
  { id: 'shop', name: 'Shop', link: '/shop', hasDropdown: true },
  { id: 'collections', name: 'Collections', link: '/collections', hasDropdown: false },
  { id: 'best-sellers', name: 'Best Sellers', link: '/best-sellers', hasDropdown: false },
  { id: 'lookbook', name: 'Lookbook', link: '/lookbook', hasDropdown: false },
  { id: 'sale', name: 'Sale', link: '/sale', hasDropdown: false },
];

// Legacy export for backward compatibility
export const categories = navTabs;
