import mongoose from 'mongoose';
import 'dotenv/config'


const uri = process.env.MONGODB_URI;

try {
  await mongoose.connect(uri);

  console.log('MongoDB Connected Successfully!');

  await mongoose.disconnect();
} catch (error) {
  console.error('MongoDB Connection Failed:', error);
}