import User from "../models/User.js";

const getUsers = async (req, res) => {
  const users = await User.find().sort({ createdAt: 1 });
  res.json(users);
};

export { getUsers };
