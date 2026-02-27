const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '../.env' });

const User = require('../models/User.model');
const Student = require('../models/Student.model');

const sampleStudents = [
  { name: 'Alex Johnson', grade: 3, age: 8, progress: 75 },
  { name: 'Sarah Williams', grade: 3, age: 8, progress: 45 },
  { name: 'Michael Brown', grade: 4, age: 9, progress: 90 },
  { name: 'Emily Davis', grade: 4, age: 9, progress: 35 },
  { name: 'James Wilson', grade: 5, age: 10, progress: 80 },
  { name: 'Lisa Anderson', grade: 5, age: 10, progress: 60 }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create demo user
    const hash = await bcrypt.hash('password123', 10);
    await User.create({
      name: 'Demo Teacher',
      email: 'teacher@demo.com',
      password: hash,
      role: 'teacher'
    });
    console.log('✅ Demo user created: teacher@demo.com / password123');

    // Create sample students
    await Student.insertMany(sampleStudents);
    console.log(`✅ ${sampleStudents.length} sample students created`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();