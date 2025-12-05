// const mongoose = require('mongoose');
// require('dotenv').config();
// const MenuItem = require('./models/MenuItem');

// const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://poovarasan21:poovarasan21@cluster0.o9gfwps.mongodb.net/?appName=Cluster0/restaurant_billing';

// const menuItems = [
//   {
//     name: 'Chicken biriyani',
//     price: 250.00,
//     image: 'https://images.unsplash.com/photo-1563379091339-03246963d19a?w=600&h=400&fit=crop',
//     description: 'Fragrant basmati rice cooked with tender chicken and aromatic spices'
//   },
//   {
//     name: 'Mutton biriyani',
//     price: 350.00,
//     image: 'https://images.unsplash.com/photo-1596797038530-2c107229220b?w=600&h=400&fit=crop',
//     description: 'Rich and flavorful mutton biriyani with premium spices'
//   },
//   {
//     name: 'Chicken friedrice',
//     price: 180.00,
//     image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop',
//     description: 'Delicious chicken fried rice with vegetables'
//   },
//   {
//     name: 'Porotta',
//     price: 30.00,
//     image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop',
//     description: 'Flaky, layered Indian flatbread'
//   },
//   {
//     name: 'Idly',
//     price: 50.00,
//     image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop',
//     description: 'Soft and fluffy steamed rice cakes'
//   },
//   {
//     name: 'Dosa',
//     price: 60.00,
//     image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=600&h=400&fit=crop',
//     description: 'Crispy South Indian crepe made from fermented rice'
//   }
// ];

// async function seed() {
//   try {
//     await mongoose.connect(MONGODB_URI, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });
//     console.log('Connected to MongoDB');

//     // Clear existing menu items
//     await MenuItem.deleteMany({});
//     console.log('Cleared existing menu items');

//     // Insert new menu items
//     await MenuItem.insertMany(menuItems);
//     console.log('Seeded menu items successfully');

//     process.exit(0);
//   } catch (error) {
//     console.error('Error seeding database:', error);
//     process.exit(1);
//   }
// }

// seed();

