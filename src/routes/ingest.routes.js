const express = require("express");
const router = express.Router();
const { ingestNews } = require("../controllers/ingest.controller");

/**
 * POST /api/ingest
 * Ingest news from RSS feed
 *
 * Request body:
 * {
 *   "url": "https://feeds.bbci.co.uk/news/world/rss.xml"
 * }
 */
router.post("/", ingestNews);

module.exports = router;
