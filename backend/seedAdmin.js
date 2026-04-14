/**
 * Seed Admin User Script
 *
 * Creates a default admin user for testing.
 * Run: node seedAdmin.js
 *
 * Credentials:
 *   Email:    admin@example.com
 *   Password: admin123
 */

const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const User = require("./models/User");
const dotenv = require("dotenv");

dotenv.config();

const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "admin123";
const ADMIN_NAME = "Admin";

async function seedAdmin() {
  try {
    // Read MongoDB URI from the text file in project root
    const uriFilePath = path.join(__dirname, "..", "mongodb-atlas.txt");
    const fileContent = fs.readFileSync(uriFilePath, "utf-8");
    const lines = fileContent.split("\n").map((line) => line.trim());

    let mongoURI = "";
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
      throw new Error("No valid MongoDB connection string found in mongodb-atlas.txt");
    }

    await mongoose.connect(mongoURI, { dbName: "fashion_ecommerce" });
    console.log("✅ Connected to MongoDB");

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: ADMIN_EMAIL });
    if (existingAdmin) {
      console.log(`ℹ️  Admin user already exists (${ADMIN_EMAIL})`);
      if (existingAdmin.role !== "admin") {
        existingAdmin.role = "admin";
        await existingAdmin.save();
        console.log("✅ Updated existing user role to admin");
      }
    } else {
      await User.create({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: "admin",
      });
      console.log(`✅ Admin user created successfully!`);
    }

    console.log(`\n📧 Email:    ${ADMIN_EMAIL}`);
    console.log(`🔑 Password: ${ADMIN_PASSWORD}`);
    console.log(`👑 Role:     admin\n`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    process.exit(1);
  }
}

seedAdmin();
