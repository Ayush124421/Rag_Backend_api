const express = require("express");
const router = express.Router();
const { chatWithArticles } = require("../controllers/chat.controller");

/**
 * POST /api/chat
 * Chat with RAG (Query articles + LLM response)
 *
 * Request body:
 * {
 *   "query": "What is the latest news on tech?"
 * }
 */
router.post("/", chatWithArticles);

module.exports = router;