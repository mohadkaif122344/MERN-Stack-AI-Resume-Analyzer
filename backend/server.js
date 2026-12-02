import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/Auth.Route.js";
import analyzeRoutes from "./src/routes/Analyzer.Route.js";
import messageRoutes from "./src/routes/Message.Route.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true})
);


const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.json("Resume Analyzer API is running...");
});

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/analyzer", analyzeRoutes);
app.use("/api/messages", messageRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});