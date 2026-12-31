const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "email sahi nahi hai"],
    },
    contactNumber: {
      type: String,
      required: true,
      trim: true,
      match: [/^\+?\d{10,15}$/, "contactNumber 10 se 15 digit ka hona chahiye"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
