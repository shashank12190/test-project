import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ error: "Not authorized" });
  }
  const secret = process.env.JWT_SECRET;

  let decoded;
  try {
    decoded = jwt.verify(token, secret);
  } catch (err) {
    const error =
      err.name === "TokenExpiredError" ? "Token expired" : "Not authorized";
    return res.status(401).json({ error });
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    return res.status(401).json({ error: "User not found" });
  }

  req.user = user;
  next();
};

export default protect;
