# 🧪 QUICK VALIDATION COMMANDS

**Copy-paste these commands to validate your RAG system**

---

## 🚀 STEP 1: START DOCKER

```bash
docker-compose up --build
```

Wait 3-5 minutes for all services to start.

---

## ✅ STEP 2: CHECK HEALTH

```bash
curl http://localhost:3000/health
```

**Expected:** `{"status":"ok"}`

---

## 📰 STEP 3: INGEST BBC NEWS

### Using CURL (Recommended)

```bash
curl -X POST http://localhost:3000/api/ingest \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://feeds.bbci.co.uk/news/world/rss.xml"
  }'
```

**Wait 1-2 minutes for processing**

**Expected:** `{"status":"success","articlesIngested":50}`

---

## 💬 STEP 4: ASK QUESTIONS

### Question 1: Political Developments

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What are the latest global political developments reported by BBC News?"
  }'
```

---

### Question 2: Technology News

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What recent technology or AI-related news has BBC reported?"
  }'
```

---

### Question 3: Economics

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What economic issues or market trends are currently highlighted in BBC News?"
  }'
```

---

### Question 4: Follow-up (Test Context)

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Explain this in simpler terms"
  }'
```

---

## 📊 STEP 5: CHECK SYSTEM

### Docker Status

```bash
docker-compose ps
```

### API Logs

```bash
docker-compose logs api -f
```

### Qdrant Dashboard

**Open browser:** `http://localhost:6333/dashboard`

---

## 🛑 STEP 6: STOP SERVICES

```bash
docker-compose down
```

---

## 📝 TESTING CHECKLIST

- [ ] Docker services start (3-5 min)
- [ ] Health check returns ok
- [ ] BBC RSS ingests (1-2 min)
- [ ] Question 1: Gets political development answer
- [ ] Question 2: Gets technology news answer
- [ ] Question 3: Gets economics answer
- [ ] Question 4: Shows context memory
- [ ] No errors in logs
- [ ] Processing times are reasonable

---

## 🎯 WHAT TO VERIFY

### Response Should Have

```json
{
  "status": "success",
  "llm_response": "...",
  "articles": [
    {
      "title": "...",
      "relevance_score": 0.85,
      "date": "2025-12-17"
    }
  ],
  "metadata": {
    "articles_retrieved": 3,
    "processing_time_ms": 200
  }
}
```

### Success Indicators

✅ Status is "success"
✅ LLM response is coherent
✅ Articles are from BBC
✅ Relevance scores > 0.8
✅ No hallucinations in answer
✅ Processing time < 1 second

---

## ✨ EXPECTED RESULTS

| Question | Expected Answer Contains |
|----------|-------------------------|
| Political | Diplomacy, talks, negotiations, policy |
| Technology | AI, regulation, cybersecurity, innovation |
| Economics | Inflation, markets, trade, jobs, spending |
| Follow-up | Simplified explanation, context awareness |

---

## 🚨 TROUBLESHOOTING

### Docker won't start
```
→ Check if ports 3000, 6379, 6333 are free
→ Run: docker system prune
→ Try: docker-compose up --build
```

### Health check fails
```
→ Wait another 2-3 minutes
→ Check: docker-compose logs api
→ Verify: GEMINI_API_KEY is set
```

### Ingest fails
```
→ Check internet connection
→ Verify: BBC RSS URL is accessible
→ Check: Jina API key is valid
```

### Chat endpoint errors
```
→ Make sure BBC News was ingested first
→ Check: GEMINI_API_KEY is set
→ Verify: Qdrant has vectors (check dashboard)
```

---

## 📹 DEMO SEQUENCE

For showing HR/interviewer:

```
1. Show Docker running (10 seconds)
   docker-compose ps

2. Show health (5 seconds)
   curl http://localhost:3000/health

3. Show ingestion (2 minutes)
   curl -X POST ... (ingest BBC)

4. Show Question 1 (30 seconds)
   curl -X POST ... (political question)

5. Show Question 2 (30 seconds)
   curl -X POST ... (tech question)

6. Show logs (1 minute)
   docker-compose logs api

Total time: ~5 minutes
```

---

## 💡 TALKING POINTS

When showing demo:

**"This system:"**
1. Ingests BBC News articles automatically
2. Converts each article to embeddings
3. Stores them in vector database
4. Retrieves relevant articles on each query
5. Uses LLM to answer based ONLY on retrieved data
6. Prevents hallucination by constraining to real news
7. Maintains conversation context
8. All running in Docker

**"Why this is impressive:"**
- RAG (Retrieval-Augmented Generation) prevents hallucination
- Semantic search finds articles by meaning, not keywords
- LLM answers are grounded in real data
- Scalable architecture (can handle millions of articles)
- Production-ready with Docker
- Professional code quality

---

## 📌 IMPORTANT NOTES

**BBC RSS Feed:**
- URL: `https://feeds.bbci.co.uk/news/world/rss.xml`
- Contains: World news articles
- Updates: Multiple times daily
- Access: Public (no authentication)

**Processing Times:**
- Ingestion: 1-2 minutes for 50 articles
- Query processing: 200-500ms per question
- Vector search: 40-100ms
- LLM generation: 1-2 seconds

**Data Persistence:**
- Articles stored in Qdrant (survives restart)
- Chat history in Redis (survives restart)
- Volumes configured in docker-compose.yml

---

**That's it! You're ready to validate your complete RAG system.**

---
