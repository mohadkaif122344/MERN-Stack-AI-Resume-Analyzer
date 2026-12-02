import express from "express";
import { registerUser, loginUser, logOutUser, getUserProfile } from "../controller/Auth.Controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/logout", logOutUser);

router.get("/profile", authMiddleware, getUserProfile);

export default router;