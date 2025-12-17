const express = require("express");
const router = express.Router();
const { getHistory } = require("../controllers/history.controller");

/**
 * GET /api/history
 * Get conversation history from database
 */
router.get("/", getHistory);

module.exports = router;