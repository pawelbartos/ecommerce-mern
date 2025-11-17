const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('../models/Category');
const Product = require('../models/Product');

dotenv.config();

const categories = [
  {
    name: 'Vegetables & Fruits',
    slug: 'vegetables-fruits',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=200',
    icon: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=100',
    description: 'Fresh vegetables and fruits',
    isActive: true
  },
  {
    name: 'Dairy & Breakfast',
    slug: 'dairy-breakfast',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200',
    icon: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=100',
    description: 'Milk, eggs, and breakfast items',
    isActive: true
  },
  {
    name: 'Munchies',
    slug: 'munchies',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200',
    icon: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=100',
    description: 'Snacks and munchies',
    isActive: true
  },
  {
    name: 'Cold Drinks & Juices',
    slug: 'cold-drinks-juices',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200',
    icon: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100',
    description: 'Cold drinks and fresh juices',
    isActive: true
  },
  {
    name: 'Instant & Frozen Food',
    slug: 'instant-frozen-food',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200',
    icon: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=100',
    description: 'Instant noodles and frozen food',
    isActive: true
  },
  {
    name: 'Tea, Coffee & Milk Drinks',
    slug: 'tea-coffee-milk-drinks',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=200',
    icon: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=100',
    description: 'Tea, coffee, and milk drinks',
    isActive: true
  },
  {
    name: 'Bakery & Biscuits',
    slug: 'bakery-biscuits',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200',
    icon: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=100',
    description: 'Fresh bakery and biscuits',
    isActive: true
  },
  {
    name: 'Sweet Tooth',
    slug: 'sweet-tooth',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=200',
    icon: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=100',
    description: 'Ice cream and chocolates',
    isActive: true
  },
  {
    name: 'Atta, Rice & Dal',
    slug: 'atta-rice-dal',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200',
    icon: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=100',
    description: 'Flour, rice, and lentils',
    isActive: true
  },
  {
    name: 'Dry Fruits, Oils & Ghee',
    slug: 'dry-fruits-oils-ghee',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200',
    icon: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=100',
    description: 'Dry fruits, oils, and ghee',
    isActive: true
  },
  {
    name: 'Sauces & Spreads',
    slug: 'sauces-spreads',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200',
    icon: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=100',
    description: 'Sauces and spreads',
    isActive: true
  },
  {
    name: 'Chicken, Meat & Fish',
    slug: 'chicken-meat-fish',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200',
    icon: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=100',
    description: 'Fresh chicken, meat, and fish',
    isActive: true
  }
];

const products = [
  {
    name: 'Amul Taaza Toned Milk',
    categoryName: 'dairy-breakfast',
    images: ['https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300'],
    units: [
      { unit: '500 ml', price: 29, originalPrice: 35, inStock: true },
      { unit: '1 ltr', price: 57, originalPrice: 65, inStock: true }
    ],
    rating: 4.5,
    reviewCount: 529000,
    deliveryTime: '8 MINS',
    isVegetarian: true,
    brand: 'Amul'
  },
  {
    name: 'Amul Gold Full Cream Milk',
    categoryName: 'dairy-breakfast',
    images: ['https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300'],
    units: [
      { unit: '1 ltr', price: 69, originalPrice: 75, inStock: true }
    ],
    rating: 4.6,
    reviewCount: 425000,
    deliveryTime: '8 MINS',
    isVegetarian: true,
    brand: 'Amul'
  },
  {
    name: 'Amul Cow Milk',
    categoryName: 'dairy-breakfast',
    images: ['https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300'],
    units: [
      { unit: '500 ml', price: 29, originalPrice: 35, inStock: true }
    ],
    rating: 4.4,
    reviewCount: 312000,
    deliveryTime: '8 MINS',
    isVegetarian: true,
    brand: 'Amul'
  },
  {
    name: 'Cabbage',
    categoryName: 'vegetables-fruits',
    images: ['https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=300'],
    units: [
      { unit: '1 piece (400-600 g)', price: 32, originalPrice: 42, inStock: true }
    ],
    rating: 4.2,
    reviewCount: 125000,
    deliveryTime: '8 MINS',
    isVegetarian: true
  },
  {
    name: 'Onion',
    categoryName: 'vegetables-fruits',
    images: ['https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=300'],
    units: [
      { unit: '(0.95-1.05) kg', price: 42, originalPrice: 58, inStock: true }
    ],
    rating: 4.3,
    reviewCount: 189000,
    deliveryTime: '8 MINS',
    isVegetarian: true
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('MongoDB Connected');

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Insert categories
    const insertedCategories = await Category.insertMany(categories);
    console.log(`Inserted ${insertedCategories.length} categories`);

    // Map category names to IDs
    const categoryMap = {};
    insertedCategories.forEach(cat => {
      categoryMap[cat.slug] = cat._id;
    });

    // Update products with category IDs
    const productsWithCategories = products.map(product => ({
      ...product,
      category: categoryMap[product.categoryName]
    }));

    // Insert products
    const insertedProducts = await Product.insertMany(productsWithCategories);
    console.log(`Inserted ${insertedProducts.length} products`);

    console.log('Data seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

