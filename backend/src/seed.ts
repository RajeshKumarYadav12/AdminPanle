import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { User } from "./models/User";
import { Record } from "./models/Record";

dotenv.config();

const seedDatabase = async () => {
  try {
    const mongoURI =
      process.env.MONGODB_URI || "mongodb://localhost:27017/admin-panel";
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected successfully");

    // Clear existing data
    await User.deleteMany({});
    await Record.deleteMany({});
    console.log("Cleared existing users and records");

    // Hash passwords
    const adminPassword = await bcrypt.hash("admin123", 10);
    const userPassword = await bcrypt.hash("user123", 10);

    // Create users
    const users = await User.insertMany([
      {
        email: "admin@example.com",
        password: adminPassword,
        name: "Admin User",
        role: "Admin",
        isActive: true,
      },
      {
        email: "user@example.com",
        password: userPassword,
        name: "Regular User",
        role: "User",
        isActive: true,
      },
      {
        email: "john@example.com",
        password: await bcrypt.hash("john123", 10),
        name: "John Doe",
        role: "User",
        isActive: true,
      },
    ]);

    console.log(" Users created successfully!");

    // Create dummy records for users
    const records = [
      {
        documentName: "Q1 Report 2024",
        status: "Approved",
        accessLevel: "Admin",
        userId: users[0]._id.toString(),
      },
      {
        documentName: "Employee List",
        status: "Approved",
        accessLevel: "User",
        userId: users[1]._id.toString(),
      },
      {
        documentName: "Budget Proposal",
        status: "Pending",
        accessLevel: "Admin",
        userId: users[1]._id.toString(),
      },
      {
        documentName: "Performance Review",
        status: "Approved",
        accessLevel: "User",
        userId: users[2]._id.toString(),
      },
      {
        documentName: "Project Timeline",
        status: "Pending",
        accessLevel: "User",
        userId: users[2]._id.toString(),
      },
      {
        documentName: "Annual Compliance Report",
        status: "Rejected",
        accessLevel: "Admin",
        userId: users[1]._id.toString(),
      },
      {
        documentName: "Department Expenses",
        status: "Approved",
        accessLevel: "Admin",
        userId: users[0]._id.toString(),
      },
      {
        documentName: "Team Feedback Form",
        status: "Pending",
        accessLevel: "User",
        userId: users[0]._id.toString(),
      },
    ];

    await Record.insertMany(records);
    console.log(" Records created successfully!");

    console.log("\n Database Seeding Complete!");
    console.log("\n Test Credentials:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("Admin Account:");
    console.log("  Email: admin@example.com");
    console.log("  Password: admin123");
    console.log("  Role: Admin");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("User Accounts:");
    console.log("  Email: user@example.com");
    console.log("  Password: user123");
    console.log("  Role: User");
    console.log("");
    console.log("  Email: john@example.com");
    console.log("  Password: john123");
    console.log("  Role: User");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedDatabase();
