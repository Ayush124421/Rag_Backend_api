# 🐳 DOCKER QUICK REFERENCE - STEP 7

**Fast Docker Command Reference**

---

## ⚡ Most Used Commands

### Start Everything (Most Important!)
```bash
docker-compose up --build
```

### Stop Everything
```bash
Ctrl+C          # In terminal running docker-compose
# OR
docker-compose down
```

### View Status
```bash
docker-compose ps
```

### View Logs
```bash
docker-compose logs -f api
```

---

## 🚀 Complete Docker Setup

```bash
# 1. Get to project folder
cd news-rag-api

# 2. Build and start
docker-compose up --build

# 3. In new terminal, test
curl http://localhost:3000/health

# 4. Done! 🎉
```

---

## 📝 Available Ports

```
API:     http://localhost:3000
Redis:   localhost:6379
Qdrant:  http://localhost:6333
```

---

## 🧪 Test Commands

```bash
# Health check
curl http://localhost:3000/health

# Ingest news
curl -X POST http://localhost:3000/api/ingest \
  -H "Content-Type: application/json" \
  -d '{"url":"https://feeds.bbci.co.uk/news/world/rss.xml"}'

# Query
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"query":"latest news"}'
```

---

## 🔍 Useful Commands

```bash
# See all containers
docker-compose ps

# See all images
docker images

# See logs
docker-compose logs api

# Follow logs (live)
docker-compose logs -f

# Access API shell
docker-compose exec api sh

# Access Redis CLI
docker-compose exec redis redis-cli

# Check Redis data
docker-compose exec redis redis-cli KEYS *

# See volumes
docker volume ls

# See networks
docker network ls

# Cleanup
docker system prune -a
docker volume prune
```

---

## 📋 Files Needed

```
✅ Dockerfile             (Node.js image)
✅ docker-compose.yml     (All services)
✅ .env.docker            (Configuration)
✅ .dockerignore          (Optimize)
✅ package.json           (Dependencies)
✅ src/                   (Code)
```

---

## 🐳 Service Names Inside Docker

```
API should use:
  REDIS_URL=redis://redis:6379          ✅
  QDRANT_URL=http://qdrant:6333         ✅

NOT:
  REDIS_URL=redis://localhost:6379      ❌
  QDRANT_URL=http://localhost:6333      ❌
```

---

## ✅ Verification

```
✅ API responds:           curl http://localhost:3000/health
✅ Redis working:          docker-compose exec redis redis-cli ping
✅ Qdrant working:         curl http://localhost:6333/health
✅ Logs visible:           docker-compose logs
✅ Data persistent:        docker-compose down && docker-compose up
```

---

## 🆘 Quick Fixes

**Port already in use?**
```bash
# Change in docker-compose.yml: ports: ["3001:3000"]
docker-compose up --build
```

**Container crashes?**
```bash
docker-compose logs api
# Read error message
```

**Slow startup?**
```bash
# Qdrant takes ~30 seconds
# Wait and check: docker-compose ps
```

**Need fresh start?**
```bash
docker-compose down -v    # Removes volumes too
docker-compose up --build
```

---

## 📚 Full Guide

See: [DOCKER_GUIDE.md](DOCKER_GUIDE.md)

---

**That's it! Docker in <1 minute.** 🚀

---
