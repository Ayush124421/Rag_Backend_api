@echo off
cd /d "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"
echo.
echo ===================================
echo GIT PUSH TO GITHUB
echo ===================================
echo.

echo Step 1: Removing old .git folder if exists...
if exist .git (
    rmdir /s /q .git
    echo Removed old .git folder
) else (
    echo No old .git folder found
)
echo.

echo Step 2: Initializing git...
git init
echo.

echo Step 3: Configuring git...
git config user.name "Ayush124421"
git config user.email "ayush@github.com"
echo.

echo Step 4: Adding all files...
git add .
echo.

echo Step 5: Checking git status...
git status
echo.

echo Step 6: Creating commit...
git commit -m "Initial commit: RAG Backend with Docker deployment - Complete RAG system with BBC News RSS feed, embeddings, vector search, LLM integration, Redis caching, and Docker containerization"
echo.

echo Step 7: Adding GitHub remote...
git remote add origin https://github.com/Ayush124421/Rag_Backend_api.git
echo.

echo Step 8: Renaming branch to main...
git branch -M main
echo.

echo Step 9: Pushing to GitHub...
git push -u origin main
echo.

echo ===================================
echo PUSH COMPLETE!
echo ===================================
echo Repository: https://github.com/Ayush124421/Rag_Backend_api
pause
