const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.log("MongoDB URI not found. Starting server without database connection.");
    return null;
  }

  try {
    const connectionInstance = await mongoose.connect(mongoUri);
    console.log(`Database connected successfully: ${connectionInstance.connection.host}`);
    return connectionInstance;
  } catch (error) {
    console.warn("MongoDB connection skipped. Set a valid MONGODB_URI to enable database access.");
    return null;
  }
};

module.exports = connectDB;