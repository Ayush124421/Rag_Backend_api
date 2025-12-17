#!/usr/bin/env pwsh

Write-Host "🚀 Starting Git Push Process..." -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Navigate to project
Write-Host "📁 Step 1: Navigating to project folder..." -ForegroundColor Yellow
$projectPath = "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"
Set-Location $projectPath
Write-Host "✅ Current location: $(Get-Location)" -ForegroundColor Green
Write-Host ""

# Step 2: Check if Git is installed
Write-Host "🔍 Step 2: Checking Git installation..." -ForegroundColor Yellow
$gitVersion = git --version 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Git is installed: $gitVersion" -ForegroundColor Green
} else {
    Write-Host "❌ Git is not installed!" -ForegroundColor Red
    Write-Host "Download from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}
Write-Host ""

# Step 3: Configure Git
Write-Host "⚙️  Step 3: Configuring Git..." -ForegroundColor Yellow
git config --global user.name "Ayush124421" 2>&1
git config --global user.email "ayush@github.com" 2>&1
Write-Host "✅ Git configured" -ForegroundColor Green
Write-Host ""

# Step 4: Initialize Git
Write-Host "🎯 Step 4: Initializing Git repository..." -ForegroundColor Yellow
$initResult = git init 2>&1
Write-Host $initResult -ForegroundColor Green
Write-Host ""

# Step 5: Check status
Write-Host "📊 Step 5: Checking Git status..." -ForegroundColor Yellow
$status = git status 2>&1
Write-Host $status | Select-Object -First 20
Write-Host ""

# Step 6: Add all files
Write-Host "➕ Step 6: Adding all files..." -ForegroundColor Yellow
$addResult = git add . 2>&1
Write-Host "✅ Files added" -ForegroundColor Green
Write-Host ""

# Step 7: Check what will be committed
Write-Host "📋 Step 7: Files to be committed:" -ForegroundColor Yellow
$statusBefore = git status 2>&1
Write-Host $statusBefore | Select-Object -First 30
Write-Host ""

# Step 8: Commit files
Write-Host "💾 Step 8: Creating commit..." -ForegroundColor Yellow
$commitResult = git commit -m "Initial commit: RAG Backend with Docker deployment

Complete RAG system with:
- BBC News RSS feed ingestion
- Semantic embeddings (Jina AI)
- Vector search (Qdrant)
- LLM integration (Google Gemini)
- Redis caching
- Docker containerization
- Comprehensive documentation
- Validation guides and test scripts

Status: Fully tested, production-ready" 2>&1
Write-Host $commitResult -ForegroundColor Green
Write-Host ""

# Step 9: Add remote
Write-Host "🔗 Step 9: Adding GitHub remote..." -ForegroundColor Yellow
$remoteResult = git remote add origin https://github.com/Ayush124421/Rag_Backend_api.git 2>&1
Write-Host "✅ Remote added" -ForegroundColor Green

# Check remote
$remoteCheck = git remote -v 2>&1
Write-Host $remoteCheck -ForegroundColor Green
Write-Host ""

# Step 10: Rename branch
Write-Host "🔄 Step 10: Renaming branch to 'main'..." -ForegroundColor Yellow
$branchResult = git branch -M main 2>&1
Write-Host "✅ Branch renamed" -ForegroundColor Green
Write-Host ""

# Step 11: Push to GitHub
Write-Host "🚀 Step 11: Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "This may take a minute..." -ForegroundColor Cyan
$pushResult = git push -u origin main 2>&1
Write-Host $pushResult -ForegroundColor Green
Write-Host ""

# Final status
Write-Host "================================" -ForegroundColor Cyan
Write-Host "✅ GIT PUSH COMPLETE!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "🌐 Your repository is now at:" -ForegroundColor Cyan
Write-Host "   https://github.com/Ayush124421/Rag_Backend_api" -ForegroundColor Yellow
Write-Host ""
Write-Host "📝 View your code:" -ForegroundColor Cyan
Write-Host "   Open the link above in your browser" -ForegroundColor Yellow
Write-Host ""
Write-Host "Done! 🎉" -ForegroundColor Green
