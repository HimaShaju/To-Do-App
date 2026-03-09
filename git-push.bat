@echo off
REM Smart Todo App - Git Push Script
REM Batch script to push project to GitHub

echo ========================================
echo   Smart Todo App - Git Setup
echo ========================================
echo.

REM Check if Git is installed
echo Checking Git installation...
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)
echo Git is installed
echo.

REM Initialize Git repository
echo Initializing Git repository...
git init
echo Repository initialized
echo.

REM Add remote repository
echo Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/HimaShaju/To-Do-App.git
echo Remote repository added
echo.

REM Add all files
echo Adding all files to staging...
git add .
echo Files added
echo.

REM Commit changes
echo Committing changes...
git commit -m "Initial commit: Complete Smart Todo App with React Native and Node.js backend"
echo Changes committed
echo.

REM Create main branch
echo Creating main branch...
git branch -M main
echo Main branch created
echo.

REM Push to GitHub
echo Pushing to GitHub...
echo You may be prompted for GitHub credentials...
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo ========================================
    echo   ERROR!
    echo ========================================
    echo.
    echo Push failed. Common issues:
    echo 1. Authentication failed - Use Personal Access Token
    echo 2. Repository doesn't exist - Create it on GitHub first
    echo 3. Network issues - Check your internet connection
    echo.
    echo See GIT_SETUP_GUIDE.md for detailed troubleshooting
    echo.
) else (
    echo.
    echo ========================================
    echo   SUCCESS!
    echo ========================================
    echo.
    echo Your project has been pushed to GitHub!
    echo Repository URL: https://github.com/HimaShaju/To-Do-App
    echo.
    echo Next steps:
    echo 1. Visit: https://github.com/HimaShaju/To-Do-App
    echo 2. Verify all files are present
    echo 3. Add repository description and topics
    echo 4. Share your project!
    echo.
)

pause
