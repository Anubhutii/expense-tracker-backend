import express from "express";
import { registerUser, authUser, googleLogin, updateUserProfile } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", authUser);
router.post("/google", googleLogin);
router.put("/profile", protect, updateUserProfile);

export default router;
