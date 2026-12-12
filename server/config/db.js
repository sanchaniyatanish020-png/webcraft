import mongoose from 'mongoose';

let isDbConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.warn('[DB] MONGO_URI not set. Running without MongoDB persistence.');
    isDbConnected = false;
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isDbConnected = true;
    console.log(`[DB] MongoDB connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isDbConnected = false;
    console.error(`[DB] Connection error: ${error.message}`);
    return false;
  }
};

export const getDbStatus = () => isDbConnected && mongoose.connection.readyState === 1;
