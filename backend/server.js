require("dotenv").config();
const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/api/hello", (req, res) => {
  res.send("hello");
});

app.listen(port, () => {
  console.log(`server runs on port ${port}`);
});
