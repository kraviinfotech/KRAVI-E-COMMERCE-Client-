const catalog = {
  "Men's Fashion": [
    'Classic Cotton Shirt',
    'Slim Fit Denim Jacket',
    'Relaxed Linen Trousers',
    'Everyday Polo T-Shirt',
    'Regular Fit Chinos',
  ],
  "Women's Fashion": [
    'Printed Midi Dress',
    'Cotton Kurta Set',
    'High Waist Jeans',
    'Silk Blend Saree',
    'Relaxed Cardigan',
  ],
  "Kids' Wear": [
    'Bear Print Hoodie',
    'Cotton Party Dress',
    'Kids Denim Set',
    'Graphic T-Shirt',
    'School Jacket',
  ],
  Footwear: [
    'Sports Running Shoes',
    'Casual Canvas Sneakers',
    'Leather Loafers',
    'Comfort Sandals',
    'Everyday Trainers',
  ],
  Electronics: [
    'Wireless Headphones',
    'Smartwatch Pro',
    'Portable Bluetooth Speaker',
    'USB-C Fast Charger',
    'Wireless Keyboard',
  ],
};

const extra = {
  'Beauty & Personal Care': [
    'Face Care Combo',
    'Hydra Glow Skin Kit',
    'Hair Repair Serum',
    'Daily Wellness Lotion',
    'Matte Lip Collection',
  ],
  'Grocery & Essentials': [
    'Premium Basmati Rice',
    'Organic Green Tea',
    'Cold Pressed Oil',
    'Breakfast Cereal Pack',
    'Kitchen Storage Set',
  ],
  'Home & Kitchen': [
    'Ceramic Calm Mug Set',
    'Digital Air Fryer 4.5L',
    'Cotton Cushion Covers',
    'Non-Stick Cookware Set',
    'Aroma Table Lamp',
  ],
};

Object.assign(catalog, extra, {
  'Furniture & Home Decor': [
    'Minimal Accent Chair',
    'Wooden Side Table',
    'Textured Wall Frame',
    'Soft Area Rug',
    'Modern Planter',
  ],
  'Watches & Accessories': [
    'Classic Analog Watch',
    'Leather Wallet',
    'Minimal Sunglasses',
    'Steel Bracelet',
    'Everyday Belt',
  ],
  'Bags & Luggage': [
    'Aurora Everyday Tote',
    'Travel Backpack',
    'Cabin Trolley Bag',
    'Laptop Messenger Bag',
    'Canvas Sling Bag',
  ],
  'Sports & Fitness': [
    'Yoga Mat Pro',
    'Adjustable Dumbbell',
    'Gym Training Gloves',
    'Insulated Water Bottle',
    'Resistance Band Set',
  ],
  'Stationery & Books': [
    'Premium Notebook Set',
    'Hardcover Journal',
    'Study Planner',
    'Desk Organizer',
    'Fountain Pen Set',
  ],
  'Toys & Games': [
    'Build & Learn Blocks',
    'Strategy Board Game',
    'Remote Control Car',
    'Plush Animal Toy',
    'Creative Art Kit',
  ],
});

const prefixes = [
  'Urban',
  'Classic',
  'Premium',
  'Modern',
  'Essential',
  'Signature',
  'Weekend',
  'Heritage',
  'Smart',
  'Daily',
];
const suffixes = ['Edit', 'Collection', 'Edition', 'Choice', 'Series'];
const images = [
  'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=700&q=80',
];

export const categories = Object.keys(catalog);

export const products = categories.flatMap((category, categoryIndex) =>
  Array.from({ length: 50 }, (_, i) => {
    const base = catalog[category][i % 5];
    const name = `${prefixes[Math.floor(i / 5)]} ${base} ${suffixes[i % 5]}`;
    const price = ['Home & Kitchen', 'Grocery & Essentials', 'Stationery & Books'].includes(
      category,
    )
      ? 50 + ((i * 83) % 900)
      : 50 + ((categoryIndex * 733 + i * 137) % 8500);
    const sizes = ['S', 'M', 'L', 'XL', 'XXL'].slice(0, (i % 5) + 1);
    return [
      name,
      category,
      price,
      Math.round(price * 1.35),
      images[(categoryIndex + i) % images.length],
      [
        'Urban Loom',
        'Nova Tech',
        'Mitti & Co.',
        'Glow Theory',
        'CartNova Select',
        'Nora Studio',
        'Timecraft',
        'HomeCraft',
        'Stride Lab',
        'Daily Edit',
      ][i % 10],
      Number((4.1 + (((i + categoryIndex) % 9) / 10)).toFixed(1)),
      `Premium ${category.toLowerCase()} selected for everyday quality and comfort. Designed with reliable materials and thoughtful details.`,
      sizes,
      `CN-${String(categoryIndex + 1).padStart(2, '0')}-${String(i + 1).padStart(3, '0')}`,
      category.includes('Kids')
        ? `${2 + (i % 15)}-${5 + (i % 15)} years`
        : category.includes('Women') || category.includes('Men')
          ? 'Adult'
          : 'All ages',
    ];
  }),
);
