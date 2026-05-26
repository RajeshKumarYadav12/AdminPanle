import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User";
import { Record } from "../models/Record";
import { AuthRequest } from "../middleware/auth";

// Get all users
export const getAllUsers = async (req: AuthRequest, res: Response) => {
  try {
    // Simulate async delay
    setTimeout(async () => {
      const users = await User.find().select("-password");
      res.json(users);
    }, 800);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error });
  }
};

// Get user by ID
export const getUserById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user", error });
  }
};

// Create user (Admin only)
export const createUser = async (req: AuthRequest, res: Response) => {
  try {
    const { email, password, name, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      email,
      password: hashedPassword,
      name,
      role: role || "User",
      isActive: true,
    });

    await newUser.save();

    // Simulate async delay
    setTimeout(() => {
      res.status(201).json({
        message: "User created successfully",
        user: {
          id: newUser._id,
          email: newUser.email,
          name: newUser.name,
          role: newUser.role,
        },
      });
    }, 1000);
  } catch (error) {
    res.status(500).json({ message: "Failed to create user", error });
  }
};

// Update user
export const updateUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, role, isActive } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name) user.name = name;
    if (role) user.role = role;
    if (typeof isActive === "boolean") user.isActive = isActive;

    await user.save();

    // Simulate async delay
    setTimeout(() => {
      res.json({
        message: "User updated successfully",
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: user.role,
          isActive: user.isActive,
        },
      });
    }, 800);
  } catch (error) {
    res.status(500).json({ message: "Failed to update user", error });
  }
};

// Delete user
export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Simulate async delay
    setTimeout(() => {
      res.json({ message: "User deleted successfully" });
    }, 800);
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user", error });
  }
};

// Get dashboard records
export const getDashboardRecords = async (req: AuthRequest, res: Response) => {
  try {
    // Simulate async delay for demonstration of loading state
    setTimeout(async () => {
      const records = await Record.find({ userId: req.user.id });
      res.json(records);
    }, 1200);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch records", error });
  }
};

// Get user profile
export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch profile", error });
  }
};

// Update record status
export const updateRecordStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { recordId } = req.params;
    const { status } = req.body;

    if (!["Approved", "Pending", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const record = await Record.findByIdAndUpdate(
      recordId,
      { status },
      { new: true },
    );

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    // Simulate async delay
    setTimeout(() => {
      res.json({
        message: "Record status updated successfully",
        record,
      });
    }, 600);
  } catch (error) {
    res.status(500).json({ message: "Failed to update record status", error });
  }
};
