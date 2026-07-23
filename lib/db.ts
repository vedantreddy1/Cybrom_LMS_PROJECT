// lib/mongoose.ts
import mongoose from 'mongoose';

const MONGODB_URI =
// `mongodb://localhost:27017/projectCybrom` 
process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error('⚠️ MONGODB_URI not set in .env.local');
}

let cached = (global as any).mongoose || { conn: null, promise: null };

export async function connectDB() {
  // Return existing connection if available
  if (cached.conn) {
    return cached.conn;
  }

  // Check if mongoose is already connected
  if (mongoose.connection.readyState === 1) {
    cached.conn = mongoose.connection;
    return cached.conn;
  }

  // Create new connection if not already in progress
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4, // Use IPv4, skip trying IPv6
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    }).catch((error) => {
      cached.promise = null;
      console.error('MongoDB connection error:', error);
      throw error;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
