const mongoose = require("mongoose");

const connectDB = async () => {
  if (!process.env.MONGO_URI || process.env.MONGO_URI.includes("YOUR_DB_USER")) {
    console.error("MongoDB skipped: set a real MONGO_URI in backend/.env");
    return false;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully!");
    return true;
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    return false;
  }
};

module.exports = connectDB;
