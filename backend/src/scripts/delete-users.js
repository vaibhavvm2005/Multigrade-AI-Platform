const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' });

const User = require('../models/User.model');

const deleteAllUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const result = await User.deleteMany({});
    console.log(`✅ Deleted ${result.deletedCount} users`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

deleteAllUsers();