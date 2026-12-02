import express from "express";
import { analyzeResume, deleteAnalysis, getUserAnalyses, saveAnalysis } from "../controller/Analyser.Controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";


const router = express.Router();

router.post("/", upload.single("resumeFile"), analyzeResume);
router.post("/save", authMiddleware, saveAnalysis);
router.get("/history", authMiddleware, getUserAnalyses);
router.delete("/:id", authMiddleware, deleteAnalysis);

export default router;