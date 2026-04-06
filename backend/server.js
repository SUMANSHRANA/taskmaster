
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
// ✅ CORS FIX (works for local + deployed)
app.use(cors({
  origin: "https://taskmaster-1luw.onrender.com",
  credentials: true
}));
// ✅ Request Logger
const requestLogger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
};
app.use(requestLogger);
// Routes
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
// Root Route
app.get("/", (req, res) => {
  res.json({ message: "TaskMaster API Running!", version: "1.0.0" });
});
// ✅ Error Handler
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);
  res.status(res.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined
  });
});
// Port
const PORT = process.env.PORT || 5000;
// ✅ MongoDB Connection + Server Start
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("✅ MongoDB Connected Successfully");
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
})
.catch((err) => {
  console.error("❌ MongoDB Connection Failed:", err.message);
  process.exit(1);
});
