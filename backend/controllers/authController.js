import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const setTokenCookie = (res, id) => {
  const token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 24 * 60 * 60 * 1000,
  });
};

const register = async (req, res) => {
  const { userName, email, password, contactNumber } = req.body || {};

  if (!userName || !email || !password || !contactNumber) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email.trim())) {
    return res
      .status(400)
      .json({ error: "Please enter a valid email address" });
  }

  if (
    typeof contactNumber !== "string" ||
    !/^\+?\d{10,15}$/.test(contactNumber.trim())
  ) {
    return res
      .status(400)
      .json({ error: "Contact number must be 10 to 15 digits" });
  }

  if (typeof password !== "string" || password.length < 8) {
    return res
      .status(400)
      .json({ error: "Password must be at least 8 characters long" });
  }

  const existing = await User.findOne({ email: email.trim().toLowerCase() });
  if (existing) {
    return res.status(409).json({ error: "Email is already registered" });
  }

  const user = await User.create({ userName, email, password, contactNumber });
  setTokenCookie(res, user._id);
  res.status(201).json({ message: "User registered" });
};

const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = await User.findOne({
    email: email.trim().toLowerCase(),
  }).select("+password");

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const isMatch = user.password && (await bcrypt.compare(password, user.password));
  if (!isMatch) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  setTokenCookie(res, user._id);
  res.json({
    message: "Login successful",
    user: { id: user._id, name: user.userName, email: user.email },
  });
};

// protect middleware req.user set karta hai
const getMe = (req, res) => {
  const { _id, userName, email } = req.user;
  res.json({ user: { id: _id, name: userName, email } });
};

// httpOnly cookie ko frontend nahi hata sakta, server hi clear karta hai
const logout = (_req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.status(200).json({ message: "Logout successful" });
};

export { register, login, getMe, logout };
