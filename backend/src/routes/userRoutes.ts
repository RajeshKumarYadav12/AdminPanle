import express from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getDashboardRecords,
  getProfile,
  updateRecordStatus,
} from "../controllers/userController";
import { authMiddleware } from "../middleware/auth";
import { adminMiddleware } from "../middleware/admin";

const router = express.Router();

// Protected routes
router.use(authMiddleware);

// User routes
router.get("/profile", getProfile);
router.get("/records", getDashboardRecords);
router.put("/records/:recordId", updateRecordStatus);

// Admin routes
router.get("/", adminMiddleware, getAllUsers);
router.get("/:id", adminMiddleware, getUserById);
router.post("/", adminMiddleware, createUser);
router.put("/:id", adminMiddleware, updateUser);
router.delete("/:id", adminMiddleware, deleteUser);

export default router;
