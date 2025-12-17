const { GoogleGenerativeAI } = require("@google/generative-ai");
const logger = require("../utils/logger");

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const MODEL_NAME = "gemini-pro";

let genAI = null;

/**
 * Initialize Gemini client
 */
function initializeClient() {
  if (!genAI && GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    logger.info("Gemini client initialized");
  }
  return genAI;
}

/**
 * Create RAG prompt to prevent hallucination
 * @param {string} userQuery - User's question
 * @param {Array} articles - Retrieved news articles
 * @returns {string} - Formatted prompt
 */
function createRAGPrompt(userQuery, articles) {
  let articlesText = "";

  if (articles && articles.length > 0) {
    articlesText = articles
      .map(
        (article, index) =>
          `Article ${index + 1}:\nTitle: ${article.title}\nContent: ${article.description}\nSource: ${article.source}\n`
      )
      .join("\n");
  } else {
    articlesText = "No relevant articles found.";
  }

  const prompt = `You are a professional news assistant. 

Your task is to answer user questions ONLY based on the news articles provided below.

IMPORTANT RULES:
1. Answer ONLY using information from the provided articles
2. If the information is not in the articles, say "I don't have information about this in the current news articles"
3. Always cite the source of the information
4. Be concise and professional
5. Format your response clearly with line breaks
6. Never make up or assume information

NEWS ARTICLES:
${articlesText}

USER QUESTION:
${userQuery}

ANSWER:`;

  return prompt;
}

/**
 * Generate response using Google Gemini
 * @param {string} userQuery - User's question
 * @param {Array} retrievedArticles - Articles from vector DB
 * @returns {Promise<string>} - AI-generated response
 */
async function generateResponse(userQuery, retrievedArticles) {
  try {
    // Check if API key is available
    if (!GEMINI_API_KEY) {
      logger.warn("GEMINI_API_KEY not set. Using mock response.");
      return generateMockResponse(userQuery, retrievedArticles);
    }

    const client = initializeClient();

    if (!client) {
      logger.warn("Gemini client not available. Using mock response.");
      return generateMockResponse(userQuery, retrievedArticles);
    }

    // Get model
    const model = client.getGenerativeModel({ model: MODEL_NAME });

    // Create RAG prompt
    const prompt = createRAGPrompt(userQuery, retrievedArticles);

    logger.info(`Generating response for query: ${userQuery}`);

    // Generate content
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    logger.info(`Generated response (${text.length} chars)`);

    return text;
  } catch (error) {
    logger.error(`Error generating response: ${error.message}`);
    // Fallback to mock response
    return generateMockResponse(userQuery, retrievedArticles);
  }
}

/**
 * Generate mock response (fallback when API key not available)
 * @param {string} userQuery - User's question
 * @param {Array} articles - Retrieved articles
 * @returns {string} - Mock response
 */
function generateMockResponse(userQuery, articles) {
  let response = `Based on the retrieved news articles related to "${userQuery}":\n\n`;

  if (articles && articles.length > 0) {
    response += `Found ${articles.length} relevant articles:\n\n`;

    articles.forEach((article, index) => {
      response += `${index + 1}. **${article.title}**\n`;
      response += `   ${article.description.substring(0, 200)}...\n`;
      response += `   Source: ${article.source}\n\n`;
    });

    response += `\nTo get a more detailed analysis, please provide a Gemini API key in the .env file.`;
  } else {
    response += `No relevant news articles found for your query. Please try a different search term.`;
  }

  return response;
}

/**
 * Stream response (for real-time generation)
 * @param {string} userQuery - User's question
 * @param {Array} retrievedArticles - Articles from vector DB
 * @param {Function} onChunk - Callback for each chunk
 */
async function generateResponseStream(userQuery, retrievedArticles, onChunk) {
  try {
    if (!GEMINI_API_KEY) {
      const response = generateMockResponse(userQuery, retrievedArticles);
      onChunk(response);
      return;
    }

    const client = initializeClient();

    if (!client) {
      const response = generateMockResponse(userQuery, retrievedArticles);
      onChunk(response);
      return;
    }

    const model = client.getGenerativeModel({ model: MODEL_NAME });
    const prompt = createRAGPrompt(userQuery, retrievedArticles);

    logger.info(`Streaming response for query: ${userQuery}`);

    const result = await model.generateContentStream(prompt);

    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      onChunk(chunkText);
    }

    logger.info("Stream completed");
  } catch (error) {
    logger.error(`Error streaming response: ${error.message}`);
    const response = generateMockResponse(userQuery, retrievedArticles);
    onChunk(response);
  }
}

module.exports = {
  generateResponse,
  generateResponseStream,
  createRAGPrompt,
  initializeClient
};