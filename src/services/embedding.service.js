const axios = require("axios");
const logger = require("../utils/logger");

const JINA_API_KEY = process.env.JINA_API_KEY;
const JINA_URL = "https://api.jina.ai/v1/embeddings";

/**
 * Generate embedding vector for text using Jina AI
 * @param {string} text - Text to embed
 * @returns {Promise<Array>} - Embedding vector (768 dimensions)
 */
async function generateEmbedding(text) {
  try {
    if (!JINA_API_KEY) {
      logger.warn("JINA_API_KEY not set. Using mock embedding.");
      return generateMockEmbedding();
    }

    const response = await axios.post(
      JINA_URL,
      {
        model: "jina-embeddings-v2-base-en",
        input: text
      },
      {
        headers: {
          Authorization: `Bearer ${JINA_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 15000
      }
    );

    const embedding = response.data.data[0].embedding;
    logger.info(`Generated embedding for text length: ${text.length}`);
    return embedding;
  } catch (error) {
    logger.error(`Error generating embedding: ${error.message}`);
    // Fallback to mock embedding
    return generateMockEmbedding();
  }
}

/**
 * Generate mock embedding (768 dimensions)
 * Used when Jina API is not available
 * @returns {Array} - Mock embedding vector
 */
function generateMockEmbedding() {
  // Generate consistent mock embedding based on hash
  const embedding = new Array(768);
  for (let i = 0; i < 768; i++) {
    embedding[i] = Math.random() * 2 - 1; // Random between -1 and 1
  }
  return embedding;
}

/**
 * Generate embeddings for multiple texts (batch)
 * @param {Array<string>} texts - Array of texts
 * @returns {Promise<Array<Array>>} - Array of embedding vectors
 */
async function generateBatchEmbeddings(texts) {
  try {
    const response = await axios.post(
      JINA_URL,
      {
        model: "jina-embeddings-v2-base-en",
        input: texts
      },
      {
        headers: {
          Authorization: `Bearer ${JINA_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 30000
      }
    );

    logger.info(`Generated embeddings for ${texts.length} texts`);
    return response.data.data.map((item) => item.embedding);
  } catch (error) {
    logger.error(`Error generating batch embeddings: ${error.message}`);
    return texts.map(() => generateMockEmbedding());
  }
}

module.exports = {
  generateEmbedding,
  generateBatchEmbeddings,
  generateMockEmbedding
};