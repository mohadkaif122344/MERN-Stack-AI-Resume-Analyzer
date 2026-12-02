import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.Model.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({success: false,message: "Name, email, and password are required.",});
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({success: false, message: "Please enter a valid email address."});
    }
    if (password.length < 6) {
      return res.status(400).json({success: false, message: "Password must be at least 6 characters long."});
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({success: false,message: "An account with this email already exists."});
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET,
      { expiresIn:"7d" }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(201).json({success: true, message: "User registered successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({success: false, message: "Error registering user."});
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({success: false, message: "Email and password are required."});
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({success: false, message: "Please enter a valid email address."});
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({success: false, message: "Invalid email or password."});
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({success: false,message: "Invalid email or password."});
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET,
      { expiresIn:"7d" }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    return res.status(200).json({success: true, message: "Login successful.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({success:false, message: "Error logging in user."});
  }
};

export const logOutUser = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    return res.status(200).json({success: true, message: "Logout successful."});
  } catch (error) {
    console.error("Logout Error:", error);
    return res.status(500).json({success: false, message: "Error logging out user."});
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) {
      return res.status(404).json({success: false,message: "User not found."});
    }
    return res.status(200).json({success: true, user});
  } catch (error) {
    console.error("Get User Profile Error:", error);
    return res.status(500).json({success: false, message: "Error fetching user profile."});
  }
};
