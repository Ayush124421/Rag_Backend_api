const { QdrantClient } = require("qdrant-client");
const logger = require("../utils/logger");

const QDRANT_URL = process.env.QDRANT_URL || "http://localhost:6333";
const COLLECTION_NAME = "news_articles";
const VECTOR_SIZE = 768; // Jina embedding size

let client = null;

/**
 * Initialize Qdrant client
 */
function initializeClient() {
  if (!client) {
    client = new QdrantClient({
      url: QDRANT_URL
    });
    logger.info(`Qdrant client initialized: ${QDRANT_URL}`);
  }
  return client;
}

/**
 * Create or get collection
 * Collection = table in vector DB
 */
async function initCollection() {
  try {
    const qdrant = initializeClient();

    // Check if collection exists
    try {
      await qdrant.getCollection(COLLECTION_NAME);
      logger.info(`Collection ${COLLECTION_NAME} already exists`);
      return;
    } catch (error) {
      // Collection doesn't exist, create it
    }

    // Create collection
    await qdrant.createCollection(COLLECTION_NAME, {
      vectors: {
        size: VECTOR_SIZE,
        distance: "Cosine"
      }
    });

    logger.info(`Created collection: ${COLLECTION_NAME}`);
  } catch (error) {
    logger.error(`Error initializing collection: ${error.message}`);
    throw error;
  }
}

/**
 * Store article with its embedding in Vector DB
 * @param {number} id - Unique ID
 * @param {Array} embedding - Embedding vector
 * @param {Object} payload - Article metadata (title, link, content, etc.)
 */
async function storeArticle(id, embedding, payload) {
  try {
    const qdrant = initializeClient();

    await qdrant.upsert(COLLECTION_NAME, {
      points: [
        {
          id: id,
          vector: embedding,
          payload: {
            title: payload.title || "",
            description: payload.description || "",
            link: payload.link || "",
            source: payload.source || "",
            pubDate: payload.pubDate || new Date().toISOString(),
            ingested_at: new Date().toISOString()
          }
        }
      ]
    });

    logger.info(`Stored article with ID: ${id}`);
  } catch (error) {
    logger.error(`Error storing article: ${error.message}`);
    throw error;
  }
}

/**
 * Search similar articles by query embedding
 * @param {Array} queryEmbedding - Query embedding vector
 * @param {number} topK - Number of results to return
 * @returns {Promise<Array>} - Similar articles with scores
 */
async function searchSimilar(queryEmbedding, topK = 5) {
  try {
    const qdrant = initializeClient();

    const results = await qdrant.search(COLLECTION_NAME, {
      vector: queryEmbedding,
      limit: topK,
      with_payload: true
    });

    logger.info(`Found ${results.length} similar articles`);

    return results.map((result) => ({
      id: result.id,
      score: result.score,
      ...result.payload
    }));
  } catch (error) {
    logger.error(`Error searching similar articles: ${error.message}`);
    throw error;
  }
}

/**
 * Get all articles (for testing)
 * @returns {Promise<Array>} - All stored articles
 */
async function getAllArticles() {
  try {
    const qdrant = initializeClient();

    const result = await qdrant.scroll(COLLECTION_NAME, {
      limit: 100,
      with_payload: true
    });

    return result.points || [];
  } catch (error) {
    logger.error(`Error fetching articles: ${error.message}`);
    return [];
  }
}

/**
 * Delete collection (for cleanup)
 */
async function deleteCollection() {
  try {
    const qdrant = initializeClient();
    await qdrant.deleteCollection(COLLECTION_NAME);
    logger.info(`Deleted collection: ${COLLECTION_NAME}`);
  } catch (error) {
    logger.error(`Error deleting collection: ${error.message}`);
  }
}

/**
 * Get collection stats
 */
async function getCollectionStats() {
  try {
    const qdrant = initializeClient();
    const stats = await qdrant.getCollection(COLLECTION_NAME);
    return stats;
  } catch (error) {
    logger.error(`Error getting collection stats: ${error.message}`);
    return null;
  }
}

module.exports = {
  initializeClient,
  initCollection,
  storeArticle,
  searchSimilar,
  getAllArticles,
  deleteCollection,
  getCollectionStats
};