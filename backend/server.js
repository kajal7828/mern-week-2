const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

// API Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/notes", require("./routes/noteRoutes"));

// Home Route
app.get("/", (req, res) => res.send("TaskFlow Pro API is running"));

// Health Check API
app.get("/api/health", (req, res) =>
  res.json({
    success: true,
    message: "Backend API is working",
    databaseConnected: mongoose.connection.readyState === 1,
  })
);

// 404 Handling
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Start Server after MongoDB connects
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () =>
    console.log(`TaskFlow backend running on http://localhost:${PORT}`)
  );
};

startServer();

