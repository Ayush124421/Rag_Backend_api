# 🧪 STEP 6 - TESTING & VERIFICATION GUIDE

**Complete RAG Pipeline Testing with LLM Integration**

---

## ✅ Pre-Testing Checklist

- [ ] Node.js installed (v25+)
- [ ] npm packages installed (`npm install`)
- [ ] Qdrant running (localhost:6333) or Docker container
- [ ] Server can start without errors (`npm start`)
- [ ] News articles ingested in vector DB
- [ ] Gemini API key obtained (optional for testing)

---

## 📋 Test Plan Overview

| Test # | Description | API | Expected Result | Notes |
|--------|-------------|-----|-----------------|-------|
| 1 | Server health check | GET / | 404 | Server running |
| 2 | Ingest news from RSS | POST /api/ingest | Stores articles | Populates vector DB |
| 3 | Chat without API key | POST /api/chat | Mock response | Falls back gracefully |
| 4 | Chat with API key | POST /api/chat | AI response | Full RAG pipeline |
| 5 | Response structure | POST /api/chat | Proper JSON | Includes llm_response |
| 6 | Error handling | POST /api/chat (no query) | 400 Bad Request | Validates input |

---

## 🚀 Test Execution

### TEST 1: Server Health Check

**Command:**
```bash
curl -i http://localhost:3000/
```

**Expected Response:**
```
HTTP/1.1 404 Not Found
Content-Type: application/json

{"message":"Cannot GET /"}
```

**Status:** ✅ Server is running

---

### TEST 2: Ingest News from RSS Feed

**Command:**
```bash
curl -X POST http://localhost:3000/api/ingest \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://feeds.bbci.co.uk/news/world/rss.xml"
  }'
```

**Expected Response:**
```json
{
  "message": "✓ Ingested news from BBC World",
  "articles_processed": 50,
  "articles_stored": 45,
  "failed_articles": 5,
  "timestamp": "2025-12-17T14:30:00.000Z"
}
```

**Status:** ✅ News ingested and stored in Qdrant

**Logs to see:**
```
ℹ️ [timestamp] [INFO] Fetching articles from BBC...
ℹ️ [timestamp] [INFO] ✓ Fetched 50 articles
ℹ️ [timestamp] [INFO] Processing article: "Breaking News..."
ℹ️ [timestamp] [INFO] ✓ Stored 45 articles in Qdrant
```

---

### TEST 3: Chat WITHOUT Gemini API Key (Mock Mode)

**Setup:**
```bash
# Make sure .env has GEMINI_API_KEY=your_gemini_api_key_here (not set)
# Or leave it blank
```

**Command:**
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What is the latest news on artificial intelligence?"
  }'
```

**Expected Response:**
```json
{
  "query": "What is the latest news on artificial intelligence?",
  "llm_response": "[MOCK RESPONSE - Gemini API not configured] Based on the retrieved articles, here is an overview...",
  "retrieved_articles": [
    {
      "title": "AI Investment Boom Continues",
      "description": "Major tech companies are investing heavily in AI technologies...",
      "link": "https://example.com/article1",
      "source": "techcrunch.com",
      "relevance_score": "95.23%"
    },
    {
      "title": "GPT-4 Released with Improved Reasoning",
      "description": "OpenAI has released GPT-4...",
      "link": "https://example.com/article2",
      "source": "openai.com",
      "relevance_score": "94.15%"
    }
    // ... more articles
  ],
  "metadata": {
    "articles_retrieved": 5,
    "response_time_seconds": "1.23",
    "timestamp": "2025-12-17T14:35:00.000Z"
  }
}
```

**Status:** ✅ Chat working with fallback

**What we validated:**
- ✅ Query embedding generated
- ✅ Vector search working
- ✅ Articles retrieved
- ✅ Response structure correct
- ✅ Graceful degradation without API key

---

### TEST 4: Chat WITH Gemini API Key (Full RAG)

**Setup:**
1. Go to: https://aistudio.google.com/
2. Click **"Get API key"**
3. Copy the generated key
4. Edit `.env`:
   ```env
   GEMINI_API_KEY=your_actual_key_here
   ```
5. Save and restart server:
   ```bash
   npm start
   ```

**Command:**
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What is the latest news on artificial intelligence?"
  }'
```

**Expected Response:**
```json
{
  "query": "What is the latest news on artificial intelligence?",
  "llm_response": "According to recent news articles, artificial intelligence continues to be a major area of investment and development. Major technology companies are significantly increasing their investments in AI infrastructure and applications. OpenAI has released GPT-4, which demonstrates improved reasoning capabilities and more nuanced understanding of complex tasks. This advancement is part of a broader trend where AI is becoming increasingly integrated into various industries and applications. Companies are focusing on both developing larger language models and finding practical applications for existing AI technologies. The competitive landscape in AI development is intensifying, with multiple organizations competing to create the most advanced and capable AI systems.",
  "retrieved_articles": [
    {
      "title": "AI Investment Boom Continues Into 2025",
      "description": "Investment in artificial intelligence companies and infrastructure continues to accelerate. Major tech firms like Google, Microsoft, and Amazon are committing billions of dollars to AI research and development...",
      "link": "https://www.bbc.com/news/business/ai-investment",
      "source": "BBC Business",
      "relevance_score": "98.45%"
    },
    {
      "title": "GPT-4 Released: OpenAI's Most Advanced Model Yet",
      "description": "OpenAI has released GPT-4, a significant upgrade from GPT-3.5 that shows improved reasoning and understanding. The new model can handle more complex prompts and produce more nuanced responses...",
      "link": "https://openai.com/gpt4",
      "source": "OpenAI",
      "relevance_score": "97.82%"
    },
    {
      "title": "The AI Revolution in Business",
      "description": "Companies across all sectors are integrating AI into their operations. From customer service chatbots to predictive analytics, AI is transforming how businesses operate...",
      "link": "https://example.com/ai-business",
      "source": "Forbes",
      "relevance_score": "96.23%"
    }
    // ... more articles
  ],
  "metadata": {
    "articles_retrieved": 5,
    "response_time_seconds": "4.56",
    "timestamp": "2025-12-17T14:40:00.000Z"
  }
}
```

**Status:** ✅ Full RAG pipeline working

**What we validated:**
- ✅ Query embedding generated
- ✅ Vector search working
- ✅ Articles retrieved
- ✅ Gemini API called successfully
- ✅ AI-generated response created
- ✅ Response prevents hallucination (uses article context)
- ✅ Proper citations included
- ✅ Response time tracked

**Logs to see:**
```
ℹ️ [timestamp] [INFO] Chat query: What is the latest news on artificial intelligence?
ℹ️ [timestamp] [INFO] ✓ Generated query embedding
ℹ️ [timestamp] [INFO] ✓ Found 5 similar articles
ℹ️ [timestamp] [INFO] Generating LLM response...
ℹ️ [timestamp] [INFO] ✓ Generated LLM response (1245 chars)
ℹ️ [timestamp] [INFO] Chat response complete (4.56s)
```

---

### TEST 5: Response Structure Validation

**Verify response includes all required fields:**

```javascript
// Response structure check
const response = {
  // ✅ Input query echoed back
  query: "...",
  
  // ✅ NEW IN STEP 6: AI-generated response
  llm_response: "According to the articles...",
  
  // ✅ Source articles with context
  retrieved_articles: [
    {
      title: "...",
      description: "...",
      link: "...",
      source: "...",
      relevance_score: "95.23%"
    }
  ],
  
  // ✅ Metadata for tracking
  metadata: {
    articles_retrieved: 5,
    response_time_seconds: "4.56",
    timestamp: "2025-12-17T14:40:00.000Z"
  }
}
```

**Checklist:**
- [ ] `query` is present
- [ ] `llm_response` contains AI-generated text (not placeholder)
- [ ] `llm_response` is based on retrieved articles
- [ ] `retrieved_articles` array has 5 items
- [ ] Each article has title, description, link, source, relevance_score
- [ ] `metadata.articles_retrieved` = 5
- [ ] `metadata.response_time_seconds` is a string
- [ ] `metadata.timestamp` is ISO format

---

### TEST 6: Error Handling

#### Test 6a: Missing Query Parameter

**Command:**
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{}'
```

**Expected Response:**
```json
{
  "error": "Query is required"
}
```

**Status Code:** ✅ 400 Bad Request

---

#### Test 6b: Empty Query

**Command:**
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"query": ""}'
```

**Expected Response:**
```json
{
  "error": "Query is required"
}
```

**Status Code:** ✅ 400 Bad Request

---

#### Test 6c: No Articles Found

**Command:**
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"query": "xyzabc impossible query with random words that dont exist"}'
```

**Expected Response:**
```json
{
  "message": "No relevant articles found",
  "query": "xyzabc impossible query...",
  "timestamp": "2025-12-17T14:45:00.000Z"
}
```

**Status Code:** ✅ 404 Not Found

---

## 🧪 Automated Testing Script

**Save as `test-rag.sh` (macOS/Linux):**
```bash
#!/bin/bash

BASE_URL="http://localhost:3000"

echo "🧪 Testing RAG Pipeline..."
echo ""

# Test 1: Health check
echo "1️⃣  Server Health Check"
curl -i "$BASE_URL/" 2>/dev/null | head -1
echo ""
echo ""

# Test 2: Chat query
echo "2️⃣  Chat Query"
curl -X POST "$BASE_URL/api/chat" \
  -H "Content-Type: application/json" \
  -d '{"query":"What is latest AI news?"}' \
  2>/dev/null | jq .
echo ""
echo ""

# Test 3: Missing query
echo "3️⃣  Error Handling (Missing Query)"
curl -X POST "$BASE_URL/api/chat" \
  -H "Content-Type: application/json" \
  -d '{}' \
  2>/dev/null | jq .
echo ""

echo "✅ Tests Complete!"
```

**Run:**
```bash
chmod +x test-rag.sh
./test-rag.sh
```

---

## 🔍 Debugging Tips

### Issue: "Gemini API key not found"
**Solution:**
1. Set `GEMINI_API_KEY` in `.env`
2. Restart server
3. Check logs for "Gemini client initialized"

### Issue: No articles retrieved
**Solution:**
1. Ingest news first: `POST /api/ingest`
2. Verify with curl: check response shows articles stored
3. Try a different query (e.g., "news" instead of specific query)

### Issue: Very slow response (>10s)
**Solution:**
1. Check if Gemini API is responding
2. Check vector DB response time
3. Monitor logs for bottlenecks

### Issue: Mock response instead of real LLM
**Solution:**
1. Verify `GEMINI_API_KEY` is set correctly
2. Test the key at: https://aistudio.google.com/
3. Restart server after setting key

---

## 📊 Performance Benchmarks

### Expected Timings
```
Query Embedding:      100-500ms  (Jina API)
Vector Search:        10-50ms    (Qdrant)
LLM Generation:       2-5s       (Gemini API)
─────────────────────────────────
Total Response Time:  3-6 seconds
```

### How to Optimize
```
If embedding slow:
  → Pre-cache embeddings
  → Use local model instead

If search slow:
  → Increase Qdrant resources
  → Use SQL filters

If LLM slow:
  → Use streaming mode
  → Cache common queries
  → Use faster model
```

---

## ✅ Success Criteria

**Test is considered PASSED when:**

1. ✅ Server starts without errors
2. ✅ Ingest endpoint stores articles
3. ✅ Chat endpoint returns valid JSON
4. ✅ Response includes all required fields
5. ✅ llm_response is not empty
6. ✅ retrieved_articles has 5 items
7. ✅ metadata shows correct response time
8. ✅ Error handling works for missing queries
9. ✅ Response time is <6 seconds
10. ✅ LLM response uses article context (not hallucinated)

---

## 🎯 Final Validation

**Run this exact sequence:**

```bash
# 1. Start server
npm start

# 2. In another terminal, ingest news
curl -X POST http://localhost:3000/api/ingest \
  -H "Content-Type: application/json" \
  -d '{"url":"https://feeds.bbci.co.uk/news/world/rss.xml"}'

# 3. Wait 5 seconds for processing

# 4. Test chat
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"query":"What is latest technology news?"}'

# 5. Verify response has:
#    - query field
#    - llm_response with actual text
#    - retrieved_articles array with 5+ items
#    - metadata with response_time_seconds
```

**If all 5 steps succeed:** ✅ **RAG Pipeline is operational!**

---

## 📝 Test Results Log

Use this template to document your tests:

```
Date: _______________
Tester: _______________

Test 1 (Server Health):    [ ] Pass [ ] Fail
Test 2 (Ingest News):      [ ] Pass [ ] Fail
Test 3 (Chat - Mock):      [ ] Pass [ ] Fail
Test 4 (Chat - Real LLM):  [ ] Pass [ ] Fail
Test 5 (Response Format):  [ ] Pass [ ] Fail
Test 6 (Error Handling):   [ ] Pass [ ] Fail

Overall: ________________
Issues: ________________
Notes: ________________
```

---

**✅ STEP 6 Testing Complete!**

**Ready for:** Production deployment / Presentation / Submission

---
