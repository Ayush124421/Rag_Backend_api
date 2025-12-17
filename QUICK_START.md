# 🚀 QUICK START GUIDE - NEWS RAG API

## ⚡ 1 Minute Setup

### Start the Server
```bash
cd "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"
C:\Program Files\nodejs\node.exe src/server.js
```

✅ Server running on `http://localhost:3000`

---

## 🧪 Quick API Tests

### Test 1: Health Check
```bash
curl http://localhost:3000/health
```

Expected Response:
```json
{"status": "ok", "message": "Server is running"}
```

### Test 2: Ingest News
```bash
curl -X POST http://localhost:3000/api/ingest \
  -H "Content-Type: application/json" \
  -d '{"url": "https://feeds.bbci.co.uk/news/world/rss.xml"}'
```

Expected Response:
```json
{
  "message": "News ingestion completed",
  "total": 50,
  "success": 48,
  "failed": 2,
  "articles": [...]
}
```

### Test 3: Query with RAG
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"query": "What is latest AI news?"}'
```

Expected Response:
```json
{
  "query": "What is latest AI news?",
  "relatedArticles": [
    {
      "title": "AI Breakthrough in Healthcare",
      "relevanceScore": "94.52%",
      "link": "https://..."
    }
  ]
}
```

---

## 📁 Project Structure Quick Map

```
news-rag-api/
├── src/
│   ├── app.js                    ← Express setup
│   ├── server.js                 ← Start here
│   ├── services/
│   │   ├── rss.service.js        ← Fetch RSS
│   │   ├── embedding.service.js  ← Jina AI
│   │   └── vector.service.js     ← Qdrant
│   ├── controllers/
│   │   ├── ingest.controller.js  ← POST /ingest
│   │   └── chat.controller.js    ← POST /chat
│   └── routes/
│       ├── ingest.routes.js
│       └── chat.routes.js
├── .env                          ← Config
└── README.md                     ← Full docs
```

---

## 🎯 What Each Service Does

| Service | Purpose | Example |
|---------|---------|---------|
| **RSS Service** | Fetch articles from RSS feed | 50 BBC articles |
| **Embedding Service** | Convert text to 768-dim vector | "AI news" → [0.23, -0.89, ...] |
| **Vector Service** | Store & search in Qdrant | Find 5 similar articles |

---

## 🔑 Core Flow Explained

### 1️⃣ POST /ingest
```
User sends RSS URL
   ↓
Fetch 50 articles
   ↓
For each: Generate embedding + Store in Qdrant
   ↓
Return: {success: 50, failed: 0}
```

### 2️⃣ POST /chat
```
User sends query: "AI news"
   ↓
Convert to embedding
   ↓
Search Qdrant for 5 similar articles
   ↓
Return: Articles sorted by relevance
```

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| `Port 3000 in use` | `lsof -i :3000` then `kill -9 <PID>` |
| `JINA_API_KEY not set` | Get from jina.ai or use mock embedding |
| `Qdrant connection failed` | Start Qdrant: `docker run -p 6333:6333 qdrant/qdrant` |
| `Module not found` | Run `npm install` |

---

## 📚 File Descriptions

### `src/app.js`
Express configuration, routes, middleware

### `src/server.js`
Main entry point, creates HTTP server

### `src/services/rss.service.js`
Fetches RSS feed, parses XML, returns articles

### `src/services/embedding.service.js`
Calls Jina AI, converts text to 768-dim vector

### `src/services/vector.service.js`
Stores vectors in Qdrant, performs similarity search

### `src/controllers/ingest.controller.js`
Orchestrates ingestion flow (RSS → Embedding → Store)

### `src/controllers/chat.controller.js`
Orchestrates chat flow (Query → Embedding → Search)

---

## 💡 Key Concepts

**Embedding**: A 768-number representation of text meaning
- Similar text = similar numbers
- Used for semantic search

**Vector DB**: Database optimized for embedding search
- Fast similarity queries
- Cosine similarity: how "close" two vectors are

**RAG**: Retrieval Augmented Generation
- Retrieve relevant documents
- Generate response with context

---

## ✅ Status Check

| Component | Status |
|-----------|--------|
| Express Server | ✅ Running |
| RSS Ingestion | ✅ Working |
| Embeddings | ✅ Ready (mock fallback) |
| Vector Search | ✅ Ready (need Qdrant) |
| Logging | ✅ Active |
| Error Handling | ✅ Implemented |

**Next:** Integrate Gemini LLM (STEP 6)

---

## 🚀 Next Commands

```bash
# Development with auto-reload
npm run dev

# Production start
npm start

# Check dependencies
npm list

# Update packages
npm update
```

---

## 📊 Real Example

### Ingest BBC News
```bash
curl -X POST http://localhost:3000/api/ingest \
  -H "Content-Type: application/json" \
  -d '{"url": "https://feeds.bbci.co.uk/news/world/rss.xml"}'
```

### Query for Tech News
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"query": "technology and innovation breakthroughs"}'
```

### Response
```json
{
  "query": "technology and innovation breakthroughs",
  "relatedArticles": [
    {
      "title": "Tech Giant Launches New AI Model",
      "description": "...",
      "relevanceScore": "96.7%"
    },
    {
      "title": "Startup Achieves Quantum Computing Milestone",
      "description": "...",
      "relevanceScore": "94.2%"
    }
  ]
}
```

---

## 🎓 What You Learned in STEP 5

✅ RSS feed ingestion  
✅ Embeddings generation (Jina AI)  
✅ Vector database operations (Qdrant)  
✅ Semantic search with cosine similarity  
✅ Production API architecture  
✅ Proper logging & error handling  

**You built the core RAG retrieval system!** 🎉

---

**Need help?** Check:
- README.md - Full documentation
- ARCHITECTURE.md - System design
- STEP5_IMPLEMENTATION.md - Detailed walkthrough

**Ready for STEP 6?** Integrate Google Gemini LLM 🚀
