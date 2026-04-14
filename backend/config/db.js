const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const connectDB = async () => {
  try {
    // Read MongoDB URI from the text file in project root
    const uriFilePath = path.join(__dirname, "..", "..", "mongodb-atlas.txt");
    const fileContent = fs.readFileSync(uriFilePath, "utf-8");

    // Extract the SRV connection string (line 5 of the file)
    const lines = fileContent.split("\n").map((line) => line.trim());
    let mongoURI = "";

    // Look for the mongodb+srv:// URI first, fallback to standard URI
    for (const line of lines) {
      if (line.startsWith("mongodb+srv://")) {
        mongoURI = line;
        break;
      }
      if (line.startsWith("mongodb://")) {
        mongoURI = line;
      }
    }

    if (!mongoURI) {
      throw new Error(
        "No valid MongoDB connection string found in mongodb-atlas.txt"
      );
    }

    const conn = await mongoose.connect(mongoURI, {
      dbName: "fashion_ecommerce",
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
