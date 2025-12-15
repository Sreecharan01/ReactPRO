const mongoose = require('mongoose');
const User = require('./models/UserModel');

const MONGO_URI = 'mongodb://127.0.0.1:27017/swadeshiLedger';

// Demo users to seed
const demoUsers = [
  {
    fullName: 'Demo User',
    email: 'demo@example.com',
    password: 'Demo123',
    organization: 'Swadeshi Ledger',
    phone: '9876543210',
    role: 'user'
  },
  {
    fullName: 'Admin User',
    email: 'admin@example.com',
    password: 'Admin123',
    organization: 'Swadeshi Ledger',
    phone: '9876543211',
    role: 'admin'
  },
  {
    fullName: 'Auditor User',
    email: 'auditor@example.com',
    password: 'Auditor123',
    organization: 'Swadeshi Ledger',
    phone: '9876543212',
    role: 'auditor'
  }
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      // Clear existing users
      await User.deleteMany({});
      console.log('Cleared existing users');

      // Insert demo users
      const createdUsers = await User.insertMany(demoUsers);
      console.log(`✅ Created ${createdUsers.length} demo users:`);
      
      createdUsers.forEach(user => {
        console.log(`  - ${user.fullName} (${user.email}) - Role: ${user.role}`);
      });

      process.exit(0);
    } catch (err) {
      console.error('Error seeding users:', err);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
