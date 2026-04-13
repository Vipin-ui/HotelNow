import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/authMiddleware.js";
import { getUserData, storeRecentSearchedCities } from "../controllers/userController.js";

const userRouter = express.Router();

// Create user
userRouter.post("/create", async (req, res) => {
  try {
    const { cler_id, username, email, image, role, recentSearchedCities } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ cler_id });
    if (existingUser) {
      return res.json({ success: true, message: "User already exists", user: existingUser });
    }

    const user = await User.create({
      cler_id,
      username,
      email,
      image,
      role,
      recentSearchedCities,
    });

    res.json({ success: true, message: "User created", user });
  } catch (error) {
    console.error("Error saving user:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get user data
userRouter.get("/data", protect, getUserData);

// Store recent searched cities
userRouter.post("/recent-cities", protect, storeRecentSearchedCities);

// Get user by ID
userRouter.get("/:id", protect, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, user });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update user
userRouter.put("/:id", protect, async (req, res) => {
  try {
    const { username, email, image, role } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, image, role },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, message: "User updated", user });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete user
userRouter.delete("/:id", protect, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, message: "User deleted" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default userRouter;
