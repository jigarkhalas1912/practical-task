import mongoose from "mongoose";
import Category from "../src/models/Category.js";
import config from "../src/config.js";

const categories = [
  { name: "Electronics" },
  { name: "Clothing" },
  { name: "Mobile" },
  { name: "Home Appliances" },
  { name: "Furniture" },
  { name: "Sports" },
];

const seedCategories = async () => {
  try {
    await mongoose.connect(config.DB_URL);
    console.log("MongoDB Connected");

    await Category.deleteMany();
    console.log("Old categories removed");

    await Category.insertMany(categories);
    console.log("Categories seeded successfully");

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedCategories();
