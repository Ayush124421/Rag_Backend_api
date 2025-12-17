const logger = require("../utils/logger");

/**
 * GET /api/history
 * Get conversation history from database
 * TODO: Implement with PostgreSQL
 */
async function getHistory(req, res) {
  try {
    logger.info("Fetching conversation history");

    // TODO: Query PostgreSQL for history
    const history = [];

    res.status(200).json({
      message: "History retrieved successfully",
      count: history.length,
      history: history,
      note: "PostgreSQL integration coming soon"
    });
  } catch (error) {
    logger.error(`History error: ${error.message}`);
    res.status(500).json({
      error: "Failed to fetch history",
      details: error.message
    });
  }
}

module.exports = {
  getHistory
};