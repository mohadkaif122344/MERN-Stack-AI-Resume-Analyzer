import mongoose from "mongoose";
import Analysis from "../models/Analyser.model.js";
import { analyzeResumeWithAI } from "../services/ResumeAnalyzer.Service.js";
export const analyzeResume = async (req, res) => {
  try {
    const { resumeText, jobDescription, resumeLabel, jobLabel } = req.body;
    const file = req.file;

    let text = resumeText?.trim() || "";
    const originalFileName = file?.originalname;

    if (file && !["application/pdf", "text/plain"].includes(file.mimetype))
      return res.status(400).json({ success: false, message: "Only PDF and TXT files are allowed." });

    if (file?.mimetype === "text/plain")
      text = file.buffer.toString("utf-8").trim();
    
    if (!text && !file)
      return res.status(400).json({ success: false, message: "Please upload or paste your resume." });

    if (!process.env.GEMINI_API_KEY)
      return res.status(500).json({ success: false, message: "Gemini API key is missing." });

    const job = jobDescription?.trim() || "";
    const { analysis, resumeText: extractedResumeText } = await analyzeResumeWithAI({
      resumeText: text,
      jobDescription: job,
      pdfBuffer: file?.mimetype === "application/pdf" ? file.buffer : null,
    });

    return res.status(200).json({success: true, message: "Resume analyzed successfully.",
      analysis,
      resumeText: extractedResumeText,
      jobDescription: job,
      resumeLabel,
      jobLabel,
      originalFileName,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message,});
  }
};

export const getUserAnalyses = async (req, res) => {
  try {
    const analyses = await Analysis.find({user: req.user.userId,
    }).sort({ createdAt: -1 });
    return res.status(200).json(analyses);
  } catch {
    return res.status(500).json({success: false, message: "Failed to fetch analysis history."});
  }
};

export const deleteAnalysis = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ success: false, message: "Invalid analysis ID." });
    const deleted = await Analysis.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId,
    });
    if (!deleted)
      return res.status(404).json({ success: false, message: "Analysis not found." });

    return res.status(200).json({ success: true, message: "Analysis deleted successfully." });
  } catch {
    return res.status(500).json({ success: false, message: "Failed to delete analysis." });
  }
};


export const saveAnalysis = async (req, res) => {
  try {
    const { resumeText, jobDescription, analysisResult, resumeLabel, jobLabel, originalFileName } = req.body;

    if (!resumeText?.trim() || !analysisResult || typeof analysisResult !== "object" || Array.isArray(analysisResult))
      return res.status(400).json({ success: false, message: "Missing required data to save analysis." });
    const saved = await Analysis.create({
      user: req.user.userId,
      resumeText: resumeText.trim(),
      jobDescription,
      analysisResult,
      resumeLabel,
      jobLabel,
      originalFileName,
    });
    return res.status(201).json({ success: true, message: "Analysis saved successfully.", savedAnalysisId: saved._id });
  } catch {
    return res.status(500).json({ success: false, message: "Failed to save analysis." });
  }
};