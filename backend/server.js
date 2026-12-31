require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./db");
const User = require("./models/User");

const app = express();
const port = process.env.PORT || 3000;

connectDB();

app.use(express.json());

app.get("/api/users", async (req, res) => {
  const users = await User.find().sort({ createdAt: 1 });
  res.json(users);
});

app.post("/api/users", async (req, res) => {
  const { userName, email, contactNumber } = req.body || {};

  try {
    const user = await User.create({ userName, email, contactNumber });
    res.status(201).json(user);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: "ye email pehle se hai" });
    }
    throw err;
  }
});

app.get("/api/hello", (req, res) => {
  res.send("hello");
});

app.get("/api/health/db", (req, res) => {
  const ok = mongoose.connection.readyState === 1;
  res.status(ok ? 200 : 503).json({ db: ok ? "connected" : "disconnected" });
});

app.listen(port, () => {
  console.log(`server runs on port ${port}`);
});
