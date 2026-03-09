# Quick Android Setup Script for PowerShell

Write-Host "🔧 Setting up Android environment..." -ForegroundColor Cyan

# Set Android SDK path (adjust if your SDK is in a different location)
$androidSdk = "C:\Users\hp\AppData\Local\Android\Sdk"

if (Test-Path $androidSdk) {
    Write-Host "✅ Found Android SDK at: $androidSdk" -ForegroundColor Green
    
    # Set environment variables for current session
    $env:ANDROID_HOME = $androidSdk
    $env:Path += ";$androidSdk\platform-tools"
    $env:Path += ";$androidSdk\emulator"
    $env:Path += ";$androidSdk\tools"
    $env:Path += ";$androidSdk\tools\bin"
    
    Write-Host "✅ Environment variables set" -ForegroundColor Green
    
    # Verify ADB
    Write-Host "`n📱 Checking ADB..." -ForegroundColor Cyan
    try {
        $adbVersion = adb version 2>&1
        Write-Host "✅ ADB is working!" -ForegroundColor Green
        Write-Host $adbVersion
    } catch {
        Write-Host "❌ ADB not found. Please check Android SDK installation." -ForegroundColor Red
    }
    
    # Check for emulators
    Write-Host "`n📱 Checking for emulators..." -ForegroundColor Cyan
    try {
        $emulators = emulator -list-avds 2>&1
        if ($emulators) {
            Write-Host "✅ Found emulators:" -ForegroundColor Green
            Write-Host $emulators
        } else {
            Write-Host "⚠️  No emulators found. Please create one in Android Studio." -ForegroundColor Yellow
        }
    } catch {
        Write-Host "❌ Emulator command not found." -ForegroundColor Red
    }
    
    # Check for running devices
    Write-Host "`n📱 Checking for connected devices..." -ForegroundColor Cyan
    try {
        $devices = adb devices
        Write-Host $devices
        
        if ($devices -match "device$") {
            Write-Host "✅ Device/Emulator is connected!" -ForegroundColor Green
        } else {
            Write-Host "⚠️  No devices connected. Please start an emulator or connect a device." -ForegroundColor Yellow
        }
    } catch {
        Write-Host "❌ Could not check devices." -ForegroundColor Red
    }
    
    Write-Host "`n✅ Setup complete!" -ForegroundColor Green
    Write-Host "`nNext steps:" -ForegroundColor Cyan
    Write-Host "1. If no emulator is running, start one from Android Studio"
    Write-Host "2. Run: npm start (in one terminal)"
    Write-Host "3. Run: npm run android (in another terminal)"
    
} else {
    Write-Host "❌ Android SDK not found at: $androidSdk" -ForegroundColor Red
    Write-Host "`nPlease update the path in this script or install Android Studio." -ForegroundColor Yellow
    Write-Host "`nCommon locations:" -ForegroundColor Cyan
    Write-Host "  - C:\Users\hp\AppData\Local\Android\Sdk"
    Write-Host "  - C:\Program Files\Android\Android Studio\sdk"
    Write-Host "  - C:\Android\sdk"
}
