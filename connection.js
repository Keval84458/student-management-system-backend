const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    console.log(process.env.CONNECTION_STRING);
    try {
        await mongoose.connect(process.env.CONNECTION_STRING);

        console.log("✅ MongoDB connected successfully");
    } catch (error) {
        console.error("❌ MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;