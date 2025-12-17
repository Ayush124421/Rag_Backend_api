const { fetchNews, prepareTextForEmbedding } = require("../services/rss.service");
const { generateEmbedding, generateBatchEmbeddings } = require("../services/embedding.service");
const { storeArticle, initCollection } = require("../services/vector.service");
const logger = require("../utils/logger");

/**
 * POST /ingest
 * Ingest news from RSS feed, generate embeddings, and store in Vector DB
 *
 * Request body:
 * {
 *   "url": "https://feeds.bbci.co.uk/news/world/rss.xml"
 * }
 */
async function ingestNews(req, res) {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "RSS URL is required" });
    }

    logger.info(`Starting ingestion from: ${url}`);

    // Initialize Vector DB collection
    await initCollection();

    // Fetch articles from RSS
    const articles = await fetchNews(url);

    if (articles.length === 0) {
      return res.status(400).json({ error: "No articles found in RSS feed" });
    }

    logger.info(`Fetched ${articles.length} articles`);

    // Store articles with embeddings
    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < articles.length; i++) {
      const article = articles[i];

      try {
        // Prepare text for embedding
        const textForEmbedding = prepareTextForEmbedding(article);

        // Generate embedding
        const embedding = await generateEmbedding(textForEmbedding);

        // Create numeric ID
        const articleId = parseInt(article.id.split("-")[1]) || i;

        // Store in vector DB
        await storeArticle(articleId, embedding, {
          title: article.title,
          description: article.description,
          link: article.link,
          source: article.source,
          pubDate: article.pubDate
        });

        successCount++;

        // Log progress every 10 articles
        if ((i + 1) % 10 === 0) {
          logger.info(`Progress: ${i + 1}/${articles.length} articles processed`);
        }
      } catch (error) {
        logger.warn(`Error processing article ${i}: ${error.message}`);
        errorCount++;
      }
    }

    logger.info(`Ingestion complete: ${successCount} succeeded, ${errorCount} failed`);

    res.status(200).json({
      message: "News ingestion completed",
      total: articles.length,
      success: successCount,
      failed: errorCount,
      articles: articles.slice(0, 5) // Return first 5 for preview
    });
  } catch (error) {
    logger.error(`Ingestion error: ${error.message}`);
    res.status(500).json({
      error: "Failed to ingest news",
      details: error.message
    });
  }
}

module.exports = {
  ingestNews
};
