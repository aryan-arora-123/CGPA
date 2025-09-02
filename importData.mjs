import fs from "fs";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { studentModel } from "./db.mjs";

dotenv.config();

// ✅ load from .env
const MONGO_URL = process.env.MONGO_URL;

async function importData() {
  try {
    await mongoose.connect(MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Read JSON file
    const data = JSON.parse(fs.readFileSync("students_clean.json", "utf-8"));

    // Clear old data (optional, remove if you don’t want this)
    await studentModel.deleteMany();

    // Insert into Mongo
    await studentModel.insertMany(data);

    console.log("✅ Data imported successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error importing data:", err);
    process.exit(1);
  }
}

importData();
