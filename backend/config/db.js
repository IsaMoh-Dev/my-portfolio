import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';

  try {
    await mongoose.connect(uri, {
      // These are the recommended settings for Atlas connections.
      serverSelectionTimeoutMS: 10000, // fail fast if Atlas is unreachable
      socketTimeoutMS: 45000,
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }

  // Log if connection drops after startup (don't crash — Mongoose reconnects).
  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected — attempting to reconnect...');
  });
  mongoose.connection.on('reconnected', () => {
    console.log('MongoDB reconnected');
  });
};

export default connectDB;
