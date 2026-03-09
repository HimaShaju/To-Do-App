# Smart Todo App - Git Push Script
# PowerShell script to push project to GitHub

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Smart Todo App - Git Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
Write-Host "Checking Git installation..." -ForegroundColor Yellow
$gitVersion = git --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Git is not installed!" -ForegroundColor Red
    Write-Host "Please install Git from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}
Write-Host "✓ Git is installed: $gitVersion" -ForegroundColor Green
Write-Host ""

# Initialize Git repository
Write-Host "Initializing Git repository..." -ForegroundColor Yellow
git init
Write-Host "✓ Git repository initialized" -ForegroundColor Green
Write-Host ""

# Configure Git (if not already configured)
$userName = git config --global user.name
$userEmail = git config --global user.email

if ([string]::IsNullOrEmpty($userName)) {
    Write-Host "Git user name not configured." -ForegroundColor Yellow
    $name = Read-Host "Enter your name"
    git config --global user.name "$name"
    Write-Host "✓ User name configured" -ForegroundColor Green
}

if ([string]::IsNullOrEmpty($userEmail)) {
    Write-Host "Git user email not configured." -ForegroundColor Yellow
    $email = Read-Host "Enter your email"
    git config --global user.email "$email"
    Write-Host "✓ User email configured" -ForegroundColor Green
}
Write-Host ""

# Add remote repository
Write-Host "Adding remote repository..." -ForegroundColor Yellow
$remoteUrl = "https://github.com/HimaShaju/To-Do-App.git"

# Remove existing remote if it exists
git remote remove origin 2>$null

# Add new remote
git remote add origin $remoteUrl
Write-Host "✓ Remote repository added: $remoteUrl" -ForegroundColor Green
Write-Host ""

# Check status
Write-Host "Checking repository status..." -ForegroundColor Yellow
git status
Write-Host ""

# Add all files
Write-Host "Adding all files to staging..." -ForegroundColor Yellow
git add .
Write-Host "✓ Files added to staging" -ForegroundColor Green
Write-Host ""

# Commit changes
Write-Host "Committing changes..." -ForegroundColor Yellow
$commitMessage = "Initial commit: Complete Smart Todo App with React Native and Node.js backend"
git commit -m "$commitMessage"
Write-Host "✓ Changes committed" -ForegroundColor Green
Write-Host ""

# Create main branch
Write-Host "Creating main branch..." -ForegroundColor Yellow
git branch -M main
Write-Host "✓ Main branch created" -ForegroundColor Green
Write-Host ""

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "You may be prompted for GitHub credentials..." -ForegroundColor Cyan
Write-Host ""
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  SUCCESS! ✓" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your project has been pushed to GitHub!" -ForegroundColor Green
    Write-Host "Repository URL: $remoteUrl" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. Visit: https://github.com/HimaShaju/To-Do-App" -ForegroundColor White
    Write-Host "2. Verify all files are present" -ForegroundColor White
    Write-Host "3. Add repository description and topics" -ForegroundColor White
    Write-Host "4. Share your project! 🚀" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "  ERROR!" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Push failed. Common issues:" -ForegroundColor Yellow
    Write-Host "1. Authentication failed - Use Personal Access Token" -ForegroundColor White
    Write-Host "2. Repository doesn't exist - Create it on GitHub first" -ForegroundColor White
    Write-Host "3. Network issues - Check your internet connection" -ForegroundColor White
    Write-Host ""
    Write-Host "See GIT_SETUP_GUIDE.md for detailed troubleshooting" -ForegroundColor Cyan
    Write-Host ""
}

Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
