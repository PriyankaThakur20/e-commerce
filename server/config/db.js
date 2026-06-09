import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/clothing-store', {
      serverSelectionTimeoutMS: 2000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    global.useMockDb = false;
  } catch (error) {
    console.warn('\n================================================================');
    console.warn(`WARNING: MongoDB connection failed: ${error.message}`);
    console.warn('FALLING BACK TO IN-MEMORY MOCK DATABASE FOR DEMO STABILITY.');
    console.warn('================================================================\n');
    global.useMockDb = true;
  }
};

export default connectDB;
