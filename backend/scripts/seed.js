require('dotenv').config({ override: true });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Product = require('../models/Product');
const User = require('../models/User');

const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 79.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    stock: 50,
    rating: 4.5
  },
  {
    name: 'USB-C Fast Charging Cable',
    description: 'Durable USB-C cable for fast charging and data transfer.',
    price: 12.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1625948515291-33613d3d63b1?w=400&h=400&fit=crop',
    stock: 100,
    rating: 4.2
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB mechanical keyboard with customizable switches and premium build.',
    price: 129.99,
    category: 'Gaming',
    imageUrl: 'https://images.unsplash.com/photo-1587829191301-71ec6347fdb9?w=400&h=400&fit=crop',
    stock: 30,
    rating: 4.7
  },
  {
    name: 'Portable Laptop Stand',
    description: 'Adjustable aluminum laptop stand for ergonomic workspace setup.',
    price: 39.99,
    category: 'Office',
    imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    stock: 40,
    rating: 4.3
  },
  {
    name: 'Wireless Mouse Pro',
    description: 'Precision wireless mouse with ergonomic design and long battery life.',
    price: 49.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
    stock: 60,
    rating: 4.4
  },
  {
    name: 'Monitor Light Bar',
    description: 'Auto-dimming monitor light bar for reduced eye strain.',
    price: 89.99,
    category: 'Office',
    imageUrl: 'https://images.unsplash.com/photo-1565182999555-2894f3fa205d?w=400&h=400&fit=crop',
    stock: 25,
    rating: 4.6
  },
  {
    name: 'External SSD 1TB',
    description: 'Fast external solid-state drive with USB 3.1 connectivity.',
    price: 119.99,
    category: 'Storage',
    imageUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop',
    stock: 35,
    rating: 4.5
  },
  {
    name: 'Webcam 4K',
    description: '4K ultra HD webcam with auto-focus and built-in microphone.',
    price: 99.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1618789225946-c3e7c2514f45?w=400&h=400&fit=crop',
    stock: 20,
    rating: 4.4
  },
  {
    name: 'Desk Organizer Set',
    description: 'Multi-compartment desk organizer for cables and office supplies.',
    price: 24.99,
    category: 'Office',
    imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop',
    stock: 70,
    rating: 4.2
  },
  {
    name: 'USB Hub 7-in-1',
    description: 'Multi-port USB hub with fast charging and data transfer.',
    price: 34.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1625948515291-33613d3d63b1?w=400&h=400&fit=crop',
    stock: 55,
    rating: 4.3
  },
  {
    name: 'Gaming Mouse Pad',
    description: 'Large extended gaming mouse pad with non-slip base.',
    price: 19.99,
    category: 'Gaming',
    imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
    stock: 80,
    rating: 4.1
  },
  {
    name: 'Portable Phone Charger',
    description: '20000mAh power bank with fast charging for all devices.',
    price: 29.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1609042231571-f5b86df09e9b?w=400&h=400&fit=crop',
    stock: 90,
    rating: 4.5
  }
];

const seedDatabase = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not set');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    await Product.insertMany(products);
    console.log(`${products.length} products inserted successfully`);

    const adminName = process.env.ADMIN_NAME || 'Store Administrator';
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@estore.local').trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';

    if (adminPassword.length < 6) {
      throw new Error('ADMIN_PASSWORD must be at least 6 characters long');
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    await User.findOneAndUpdate(
      { email: adminEmail },
      {
        $set: {
          name: adminName,
          email: adminEmail,
          password: hashedPassword,
          role: 'admin'
        }
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    console.log(`Admin account ready: ${adminEmail}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
