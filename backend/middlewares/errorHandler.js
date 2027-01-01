const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: "Email is already registered" });
  }

  const status = err.status || 500;
  res
    .status(status)
    .json({ error: status < 500 ? err.message : "Internal server error" });
};

export default errorHandler;
