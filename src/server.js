require("dotenv").config();
const app = require("./app");
const logger = require("./utils/logger");

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  logger.info(`================================`);
  logger.info(`🚀 NEWS RAG API Server`);
  logger.info(`================================`);
  logger.info(`✅ Server running on port ${PORT}`);
  logger.info(`📍 Environment: ${process.env.NODE_ENV || "development"}`);
  logger.info(`📍 Qdrant URL: ${process.env.QDRANT_URL || "http://localhost:6333"}`);
  logger.info(`📍 Redis URL: ${process.env.REDIS_URL || "redis://localhost:6379"}`);
  logger.info(`================================`);
  logger.info(`API Docs: http://localhost:${PORT}`);
  logger.info(`Health Check: http://localhost:${PORT}/health`);
  logger.info(`================================`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  logger.warn("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  logger.warn("SIGINT signal received: closing HTTP server");
  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
});