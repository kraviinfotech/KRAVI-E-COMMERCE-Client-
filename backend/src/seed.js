require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const { connectDatabase } = require('./config/database');
const Category = require('./models/category.model');
const Product = require('./models/product.model');

const categories = [
  "Men's Fashion",
  "Women's Fashion",
  "Kids' Wear",
  'Footwear',
  'Electronics',
  'Beauty & Personal Care',
  'Grocery & Essentials',
  'Home & Kitchen',
  'Furniture & Home Decor',
  'Watches & Accessories',
  'Bags & Luggage',
  'Sports & Fitness',
  'Stationery & Books',
  'Toys & Games',
];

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
];

(async () => {
  await connectDatabase();
  await Product.deleteMany({});
  await Category.deleteMany({});

  const cats = await Category.insertMany(
    categories.map((name) => ({
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    })),
  );

  const docs = [];
  cats.forEach((cat, ci) => {
    for (let i = 0; i < 50; i++) {
      const price = 50 + ((ci * 733 + i * 137) % 8500);
      docs.push({
        name: `${prefixes[Math.floor(i / 5)]} ${cat.name} ${suffixes[i % 5]}`,
        slug: `${cat.slug}-${i + 1}`,
        description: `Quality ${cat.name.toLowerCase()} product curated by CartNova.`,
        brand: ['Urban Loom', 'Nova Tech', 'Mitti & Co.', 'CartNova Select'][i % 4],
        category: cat._id,
        vendorName: ['Urban Loom', 'Nova Tech', 'Mitti & Co.'][i % 3],
        images: [{ url: images[(ci + i) % images.length], alt: cat.name }],
        price,
        mrp: Math.round(price * 1.35),
        stock: 20 + (i % 80),
        sku: `CN-${String(ci + 1).padStart(2, '0')}-${String(i + 1).padStart(3, '0')}`,
        rating: Number((4.1 + ((i % 9) / 10)).toFixed(1)),
        reviewCount: 20 + i,
        status: 'approved',
      });
    }
  });

  await Product.insertMany(docs);
  console.log(`CartNova seed complete: ${docs.length} products across ${cats.length} categories`);
  process.exit(0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
