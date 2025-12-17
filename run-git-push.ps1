$projectPath = "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"
$logFile = "$projectPath\git_push_log.txt"

# Clear any old log
if (Test-Path $logFile) { Remove-Item $logFile }

# Start logging
"=== GIT PUSH LOG ===" | Out-File $logFile -Append
"Time: $(Get-Date)" | Out-File $logFile -Append
"" | Out-File $logFile -Append

# Step 1: Navigate
"[STEP 1] Navigating to project..." | Out-File $logFile -Append
Set-Location $projectPath
"Current location: $(Get-Location)" | Out-File $logFile -Append
"" | Out-File $logFile -Append

# Step 2: Check files exist
"[STEP 2] Checking files..." | Out-File $logFile -Append
$fileCount = (Get-ChildItem -Recurse -File | Measure-Object).Count
"Total files: $fileCount" | Out-File $logFile -Append
"" | Out-File $logFile -Append

# Step 3: Check git
"[STEP 3] Checking Git..." | Out-File $logFile -Append
try {
    $gitVersion = git --version
    "Git version: $gitVersion" | Out-File $logFile -Append
} catch {
    "Git error: $_" | Out-File $logFile -Append
}
"" | Out-File $logFile -Append

# Step 4: Initialize git
"[STEP 4] Initializing git..." | Out-File $logFile -Append
try {
    $output = git init 2>&1
    "Output: $output" | Out-File $logFile -Append
} catch {
    "Error: $_" | Out-File $logFile -Append
}
"" | Out-File $logFile -Append

# Step 5: Check .git folder
"[STEP 5] Checking .git folder..." | Out-File $logFile -Append
$gitExists = Test-Path ".\.git"
".git exists: $gitExists" | Out-File $logFile -Append
"" | Out-File $logFile -Append

# Step 6: Add files
"[STEP 6] Adding files..." | Out-File $logFile -Append
try {
    $output = git add . 2>&1
    "Files added successfully" | Out-File $logFile -Append
} catch {
    "Error: $_" | Out-File $logFile -Append
}
"" | Out-File $logFile -Append

# Step 7: Check status
"[STEP 7] Git status..." | Out-File $logFile -Append
try {
    $status = git status 2>&1
    $status | Out-File $logFile -Append
} catch {
    "Error: $_" | Out-File $logFile -Append
}
"" | Out-File $logFile -Append

# Step 8: Commit
"[STEP 8] Creating commit..." | Out-File $logFile -Append
try {
    $output = git commit -m "Initial commit: RAG Backend with Docker deployment" 2>&1
    "Commit output:" | Out-File $logFile -Append
    $output | Out-File $logFile -Append
} catch {
    "Error: $_" | Out-File $logFile -Append
}
"" | Out-File $logFile -Append

# Step 9: Add remote
"[STEP 9] Adding remote..." | Out-File $logFile -Append
try {
    $output = git remote add origin https://github.com/Ayush124421/Rag_Backend_api.git 2>&1
    "Remote added successfully" | Out-File $logFile -Append
} catch {
    "Error: $_" | Out-File $logFile -Append
}
"" | Out-File $logFile -Append

# Step 10: Check remote
"[STEP 10] Checking remote..." | Out-File $logFile -Append
try {
    $remote = git remote -v 2>&1
    $remote | Out-File $logFile -Append
} catch {
    "Error: $_" | Out-File $logFile -Append
}
"" | Out-File $logFile -Append

# Step 11: Branch
"[STEP 11] Renaming branch to main..." | Out-File $logFile -Append
try {
    $output = git branch -M main 2>&1
    "Branch renamed successfully" | Out-File $logFile -Append
} catch {
    "Error: $_" | Out-File $logFile -Append
}
"" | Out-File $logFile -Append

# Step 12: Push
"[STEP 12] Pushing to GitHub..." | Out-File $logFile -Append
"This step requires authentication. Check if prompted..." | Out-File $logFile -Append
try {
    $output = git push -u origin main 2>&1
    "Push output:" | Out-File $logFile -Append
    $output | Out-File $logFile -Append
} catch {
    "Error: $_" | Out-File $logFile -Append
}
"" | Out-File $logFile -Append

# Final status
"[FINAL] Git log..." | Out-File $logFile -Append
try {
    $log = git log --oneline -5 2>&1
    $log | Out-File $logFile -Append
} catch {
    "Error: $_" | Out-File $logFile -Append
}

"" | Out-File $logFile -Append
"=== END LOG ===" | Out-File $logFile -Append

Write-Host "Log saved to: $logFile"
Write-Host "Check the file to see what happened."
