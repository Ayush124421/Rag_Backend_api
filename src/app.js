const express = require('express');
const cors = require('cors');
const logger = require("./utils/logger");

// Routes
const ingestRoutes = require("./routes/ingest.routes");
const chatRoutes = require("./routes/chat.routes");
const historyRoutes = require("./routes/history.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Routes
app.use("/api/ingest", ingestRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/history", historyRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "News RAG API",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      ingest: "POST /api/ingest",
      chat: "POST /api/chat",
      history: "GET /api/history"
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error(`Error: ${err.message}`);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    path: req.path
  });
});

module.exports = app;

