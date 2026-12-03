// 1. Express-ஐ Import செய்யவும்
const express = require("express");
const app = express();

// 2. Root Route (GET Request)
app.get("/", (req, res) => {
  res.send("Backend Server Running");
});

// 3. Health Check API
app.get("/health", (req, res) => {
  res.json({
    status: "success",
    message: "Server Running Successfully"
  });
});

// 4. Server-ஐ Port 5000-ல் இயக்கவும்
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});