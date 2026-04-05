const mongoose = require("mongoose");
const logger = require("../logger/logger");

const MONGODB_URI = process.env.MONGO_URI;
const DB_NAME = process.env.DB_NAME;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(`${MONGODB_URI}/${DB_NAME}`);
    // console.log(`MongoDB Connected: ${conn.connection.host}`);
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // console.log(`Error while connecting to Database ${error.message}`);
    logger.error(`Error while connecting to Database ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
