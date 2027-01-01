import mongoose from "mongoose";

const getDbHealth = (_req, res) => {
  const ok = mongoose.connection.readyState === 1;
  res.status(ok ? 200 : 503).json({ db: ok ? "connected" : "disconnected" });
};

export { getDbHealth };
