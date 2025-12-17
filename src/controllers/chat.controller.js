const { generateEmbedding } = require("../services/embedding.service");
const { searchSimilar } = require("../services/vector.service");
const { generateResponse } = require("../services/llm.service");
const logger = require("../utils/logger");

/**
 * POST /api/chat
 * RAG Chat endpoint: Search articles + Generate response with LLM
 *
 * Request body:
 * {
 *   "query": "What is the latest news on AI?"
 * }
 */
async function chatWithArticles(req, res) {
  const startTime = Date.now();

  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    logger.info(`Chat query: ${query}`);

    // Step 1: Generate embedding for user query
    const queryEmbedding = await generateEmbedding(query);
    logger.info(`✓ Generated query embedding`);

    // Step 2: Search similar articles in Vector DB
    const similarArticles = await searchSimilar(queryEmbedding, 5);
    logger.info(`✓ Found ${similarArticles.length} similar articles`);

    if (similarArticles.length === 0) {
      return res.status(404).json({
        message: "No relevant articles found",
        query: query,
        timestamp: new Date().toISOString()
      });
    }

    // Step 3: Generate response using LLM with context
    logger.info(`Generating LLM response...`);
    const llmResponse = await generateResponse(query, similarArticles);
    logger.info(`✓ Generated LLM response (${llmResponse.length} chars)`);

    // Calculate response time
    const responseTime = (Date.now() - startTime) / 1000;

    // Step 4: Return complete response
    const response = {
      query: query,
      llm_response: llmResponse,
      retrieved_articles: similarArticles.map((article) => ({
        title: article.title,
        description: article.description,
        link: article.link,
        source: article.source,
        relevance_score: (article.score * 100).toFixed(2) + "%"
      })),
      metadata: {
        articles_retrieved: similarArticles.length,
        response_time_seconds: responseTime.toFixed(2),
        timestamp: new Date().toISOString()
      }
    };

    logger.info(`Chat response complete (${responseTime.toFixed(2)}s)`);

    res.status(200).json(response);
  } catch (error) {
    logger.error(`Chat error: ${error.message}`);
    res.status(500).json({
      error: "Failed to process chat request",
      details: error.message
    });
  }
}

module.exports = {
  chatWithArticles
};