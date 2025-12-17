const axios = require("axios");
const xml2js = require("xml2js");
const logger = require("../utils/logger");

/**
 * Fetch news articles from RSS feed
 * @param {string} rssUrl - RSS feed URL
 * @returns {Promise<Array>} - Array of news articles
 */
async function fetchNews(rssUrl) {
  try {
    logger.info(`Fetching news from RSS: ${rssUrl}`);

    // Fetch RSS feed
    const response = await axios.get(rssUrl, {
      timeout: 10000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      }
    });

    // Parse XML to JSON
    const parser = new xml2js.Parser();
    const parsed = await parser.parseStringPromise(response.data);

    // Extract items from RSS
    const items = parsed.rss?.channel?.[0]?.item || [];

    logger.info(`Found ${items.length} articles from RSS feed`);

    // Map to standardized format
    const articles = items.slice(0, 50).map((item, index) => ({
      id: `${Date.now()}-${index}`,
      title: item.title?.[0] || "No Title",
      description: item.description?.[0] || "",
      link: item.link?.[0] || "",
      pubDate: item.pubDate?.[0] || new Date().toISOString(),
      source: new URL(rssUrl).hostname
    }));

    return articles;
  } catch (error) {
    logger.error(`Error fetching RSS feed: ${error.message}`);
    throw error;
  }
}

/**
 * Clean and prepare article text for embedding
 * @param {Object} article - Article object
 * @returns {string} - Combined text for embedding
 */
function prepareTextForEmbedding(article) {
  return `${article.title}. ${article.description}`.substring(0, 1000);
}

module.exports = {
  fetchNews,
  prepareTextForEmbedding
};
