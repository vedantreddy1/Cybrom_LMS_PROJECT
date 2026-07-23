
const mongoose = require('mongoose');
const Program = require('./models/Program').default;

async function checkSlugs() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/learning-platform');
  const programs = await Program.find().lean();
  process.exit(0);
}

checkSlugs().catch(console.error);
