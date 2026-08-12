require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Product  = require('./models/Product');
const User     = require('./models/User');

const categories = [
  { name: 'Bread',      icon: '🍞', description: 'Fresh baked breads daily' },
  { name: 'Cakes',      icon: '🎂', description: 'Custom & celebration cakes' },
  { name: 'Cupcakes',   icon: '🧁', description: 'Mini cupcakes with frosting' },
  { name: 'Pastries',   icon: '🥐', description: 'Buttery flaky pastries' },
  { name: 'Cookies',    icon: '🍪', description: 'Crunchy homemade cookies' },
  { name: 'Donuts',     icon: '🍩', description: 'Glazed & filled donuts' },
  { name: 'Brownies',   icon: '🍫', description: 'Fudgy chocolate brownies' },
  { name: 'Puffs',      icon: '🥧', description: 'Cream & masala puffs' },
  { name: 'Pizza Base', icon: '🍕', description: 'Hand-tossed pizza bases' },
  { name: 'Baguette',   icon: '🥖', description: 'Classic French baguettes' },
];

const seed = async () => {
  try {
    const uri = process.env.MONGO_URI;
    console.log('Connecting to MongoDB...');
    await mongoose.connect(uri);
    console.log('Connected!');

    // Clear existing
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared old data');

    // Insert categories
    const catsWithSlug = categories.map(c => ({
      ...c,
      slug: c.name.toLowerCase().replace(/\s+/g, '-')
    }));
    const cats = await Category.insertMany(catsWithSlug);
    console.log(`✅ ${cats.length} categories created`);

    const catMap = {};
    cats.forEach(c => catMap[c.name] = c._id);

    // Create admin user
    const adminExists = await User.findOne({ email: 'ayanshaikh0628l@gmail.com' });
    if (!adminExists) {
      await User.create({
        name: 'Ayan Shaikh', email: 'ayanshaikh0628l@gmail.com',
        password: 'admin123', role: 'admin', phone: '+917016373027',
      });
      console.log('✅ Admin user created: ayanshaikh0628l@gmail.com / admin123');
    }

    // Products
    const products = [
      {
        name: 'Chocolate Truffle Cake', category: catMap['Cakes'],
        description: 'Rich dark chocolate layers with ganache frosting. A celebration must-have.',
        ingredients: 'Dark chocolate, cream, flour, sugar, eggs, butter',
        images: ['https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80'],
        price: 550, stock: 12, expiryDays: 3, discount: 10,
        rating: 4.8, numReviews: 24, isFeatured: true, isBestSeller: true,
        weights: [{ label: '500g', price: 550 }, { label: '1kg', price: 1050 }],
        tags: ['chocolate', 'cake', 'celebration'],
      },
      {
        name: 'Blueberry Cheesecake', category: catMap['Cakes'],
        description: 'Creamy New York style cheesecake topped with fresh blueberry compote.',
        ingredients: 'Cream cheese, blueberries, digestive biscuits, sugar, eggs',
        images: ['https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=500&q=80'],
        price: 480, stock: 8, expiryDays: 2, discount: 0,
        rating: 4.6, numReviews: 18, isFeatured: true, isNewArrival: true,
        weights: [{ label: '500g', price: 480 }, { label: '1kg', price: 920 }],
        tags: ['cheesecake', 'blueberry'],
      },
      {
        name: 'Classic Sourdough', category: catMap['Bread'],
        description: 'Traditional slow-fermented sourdough with crispy crust and chewy interior.',
        ingredients: 'Flour, water, salt, sourdough starter',
        images: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80'],
        price: 120, stock: 25, expiryDays: 3, discount: 0,
        rating: 4.9, numReviews: 45, isFeatured: true, isBestSeller: true,
        weights: [{ label: '400g', price: 120 }, { label: '800g', price: 220 }],
        tags: ['sourdough', 'bread', 'artisan'],
      },
      {
        name: 'Butter Croissant', category: catMap['Pastries'],
        description: 'Flaky, buttery French croissants baked fresh every morning.',
        ingredients: 'Flour, butter, milk, yeast, sugar, salt',
        images: ['https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80'],
        price: 45, stock: 50, expiryDays: 1, discount: 0,
        rating: 4.7, numReviews: 62, isFeatured: true, isBestSeller: true,
        weights: [{ label: '1 pc', price: 45 }, { label: '6 pcs', price: 250 }],
        tags: ['croissant', 'pastry', 'butter'],
      },
      {
        name: 'Red Velvet Cupcakes', category: catMap['Cupcakes'],
        description: 'Moist red velvet cupcakes topped with cream cheese frosting.',
        ingredients: 'Flour, cocoa, buttermilk, red food color, cream cheese',
        images: ['https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=500&q=80'],
        price: 60, stock: 30, expiryDays: 2, discount: 15,
        rating: 4.8, numReviews: 38, isNewArrival: true, isFeatured: true,
        weights: [{ label: '1 pc', price: 60 }, { label: '6 pcs', price: 340 }, { label: '12 pcs', price: 650 }],
        tags: ['cupcake', 'red velvet', 'cream cheese'],
      },
      {
        name: 'Choco Chip Cookies', category: catMap['Cookies'],
        description: 'Classic chocolate chip cookies — crispy outside, chewy inside.',
        ingredients: 'Flour, butter, sugar, eggs, chocolate chips, vanilla',
        images: ['https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80'],
        price: 180, stock: 40, expiryDays: 7, discount: 0,
        rating: 4.5, numReviews: 55, isBestSeller: true,
        weights: [{ label: '250g', price: 180 }, { label: '500g', price: 340 }],
        tags: ['cookies', 'chocolate chip'],
      },
      {
        name: 'Glazed Donuts', category: catMap['Donuts'],
        description: 'Soft, pillowy donuts with classic sugar glaze. Freshly fried daily.',
        ingredients: 'Flour, yeast, sugar, eggs, milk, butter, icing sugar',
        images: ['https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&q=80'],
        price: 35, stock: 60, expiryDays: 1, discount: 0,
        rating: 4.4, numReviews: 29, isFeatured: true,
        weights: [{ label: '1 pc', price: 35 }, { label: '6 pcs', price: 200 }],
        tags: ['donut', 'glazed', 'sweet'],
      },
      {
        name: 'Fudgy Brownies', category: catMap['Brownies'],
        description: 'Ultra fudgy dark chocolate brownies with a shiny crackle top.',
        ingredients: 'Dark chocolate, butter, sugar, eggs, flour, cocoa powder',
        images: ['https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80'],
        price: 220, stock: 20, expiryDays: 4, discount: 5,
        rating: 4.9, numReviews: 71, isBestSeller: true, isFeatured: true,
        weights: [{ label: '250g', price: 220 }, { label: '500g', price: 420 }],
        tags: ['brownie', 'chocolate', 'fudgy'],
      },
      {
        name: 'Veg Puff', category: catMap['Puffs'],
        description: 'Crispy puff pastry filled with spiced potato and peas filling.',
        ingredients: 'Puff pastry, potato, peas, onion, spices',
        images: ['https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80'],
        price: 25, stock: 80, expiryDays: 1, discount: 0,
        rating: 4.3, numReviews: 44,
        weights: [{ label: '1 pc', price: 25 }, { label: '6 pcs', price: 140 }],
        tags: ['puff', 'veg', 'snack'],
      },
      {
        name: 'French Baguette', category: catMap['Baguette'],
        description: 'Authentic French baguette with crispy crust and airy interior.',
        ingredients: 'Flour, water, salt, yeast',
        images: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80'],
        price: 85, stock: 15, expiryDays: 1, discount: 0,
        rating: 4.6, numReviews: 22, isNewArrival: true,
        weights: [{ label: '250g', price: 85 }],
        tags: ['baguette', 'french', 'bread'],
      },
      {
        name: 'Mango Pastry', category: catMap['Pastries'],
        description: 'Light sponge cake with fresh mango cream and mango pieces on top.',
        ingredients: 'Sponge, fresh mango, cream, sugar',
        images: ['https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80'],
        price: 75, stock: 18, expiryDays: 1, discount: 0,
        rating: 4.7, numReviews: 33, isNewArrival: true,
        weights: [{ label: '1 pc', price: 75 }, { label: '6 pcs', price: 420 }],
        tags: ['pastry', 'mango', 'cream'],
      },
      {
        name: 'Whole Wheat Bread', category: catMap['Bread'],
        description: 'Healthy whole wheat sandwich bread, soft and nutritious.',
        ingredients: 'Whole wheat flour, yeast, salt, olive oil, honey',
        images: ['https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=500&q=80'],
        price: 95, stock: 30, expiryDays: 4, discount: 0,
        rating: 4.4, numReviews: 28,
        weights: [{ label: '400g', price: 95 }],
        tags: ['wheat', 'healthy', 'bread'],
      },
    ];

    const created = await Product.insertMany(
      products.map(p => ({
        ...p,
        slug: p.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
      }))
    );
    console.log(`✅ ${created.length} products created`);

    console.log('\n🎉 Seed complete!');
    console.log('Admin Login: ayanshaikh0628l@gmail.com / admin123');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
};

seed();
