# 🤖 Android Setup Guide

## Issues Found

1. ✅ **Gradle version** - Fixed (updated to 8.13)
2. ⚠️ **ADB not found** - Need to add Android SDK to PATH
3. ⚠️ **No emulator** - Need to create/start Android emulator

---

## 🔧 Fix 1: Add Android SDK to PATH

### Step 1: Find Android SDK Location

Your Android SDK is likely in one of these locations:
- `C:\Users\hp\AppData\Local\Android\Sdk`
- `C:\Program Files\Android\Android Studio\sdk`
- `C:\Android\sdk`

### Step 2: Add to System PATH

**Option A: Using PowerShell (Temporary - for current session)**

```powershell
$env:ANDROID_HOME = "C:\Users\hp\AppData\Local\Android\Sdk"
$env:Path += ";$env:ANDROID_HOME\platform-tools"
$env:Path += ";$env:ANDROID_HOME\emulator"
```

**Option B: Using System Settings (Permanent)**

1. Press `Windows + R`
2. Type `sysdm.cpl` and press Enter
3. Click "Advanced" tab
4. Click "Environment Variables"
5. Under "System variables", click "New"
6. Variable name: `ANDROID_HOME`
7. Variable value: `C:\Users\hp\AppData\Local\Android\Sdk` (adjust if different)
8. Click OK
9. Find "Path" in System variables, click "Edit"
10. Click "New" and add: `%ANDROID_HOME%\platform-tools`
11. Click "New" and add: `%ANDROID_HOME%\emulator`
12. Click OK on all windows
13. **Restart PowerShell**

### Step 3: Verify ADB Works

```powershell
adb version
```

Should show:
```
Android Debug Bridge version 1.0.41
```

---

## 📱 Fix 2: Create Android Emulator

### Option A: Using Android Studio (Recommended)

1. **Open Android Studio**
2. Click "More Actions" → "Virtual Device Manager"
3. Click "Create Device"
4. Select "Phone" → "Pixel 5" → Click "Next"
5. Select System Image:
   - Release Name: "Tiramisu" (API 33) or "UpsideDownCake" (API 34)
   - Click "Download" if not downloaded
   - Click "Next"
6. Name: "Pixel_5_API_33"
7. Click "Finish"

### Option B: Using Command Line

```powershell
# List available system images
sdkmanager --list | findstr "system-images"

# Install system image (if not installed)
sdkmanager "system-images;android-33;google_apis;x86_64"

# Create AVD
avdmanager create avd -n Pixel_5_API_33 -k "system-images;android-33;google_apis;x86_64" -d "pixel_5"
```

---

## 🚀 Quick Fix: Start Emulator Before Building

### Method 1: From Android Studio
1. Open Android Studio
2. Click "Device Manager" (phone icon on right side)
3. Click ▶️ (play button) next to your emulator
4. Wait for emulator to fully boot (shows home screen)

### Method 2: From Command Line
```powershell
# List available emulators
emulator -list-avds

# Start emulator
emulator -avd Pixel_5_API_33
```

---

## ✅ Complete Setup Process

### Step 1: Set Environment Variables (One Time)

**Quick PowerShell Setup (Current Session Only):**
```powershell
$env:ANDROID_HOME = "C:\Users\hp\AppData\Local\Android\Sdk"
$env:Path += ";$env:ANDROID_HOME\platform-tools"
$env:Path += ";$env:ANDROID_HOME\emulator"
$env:Path += ";$env:ANDROID_HOME\tools"
$env:Path += ";$env:ANDROID_HOME\tools\bin"
```

### Step 2: Verify Setup

```powershell
# Check Android SDK
echo $env:ANDROID_HOME

# Check ADB
adb version

# Check emulator
emulator -list-avds
```

### Step 3: Start Emulator

```powershell
# Start your emulator
emulator -avd Pixel_5_API_33
```

**Or** open Android Studio and start emulator from Device Manager

### Step 4: Verify Device Connected

```powershell
adb devices
```

Should show:
```
List of devices attached
emulator-5554    device
```

### Step 5: Build and Run App

**Terminal 1: Start Metro**
```powershell
npm start
```

**Terminal 2: Build App**
```powershell
npm run android
```

---

## 🐛 Troubleshooting

### "adb is not recognized"

**Solution:**
```powershell
# Set Android SDK path
$env:ANDROID_HOME = "C:\Users\hp\AppData\Local\Android\Sdk"
$env:Path += ";$env:ANDROID_HOME\platform-tools"

# Verify
adb version
```

### "No emulators found"

**Solution 1: Create emulator in Android Studio**
- Open Android Studio
- Tools → Device Manager
- Create Device

**Solution 2: Check if emulator exists**
```powershell
emulator -list-avds
```

If empty, create one using Android Studio.

### "Emulator won't start"

**Check:**
1. Virtualization enabled in BIOS
2. Hyper-V disabled (for Intel HAXM)
3. Enough RAM available (4GB+ recommended)

**Solution:**
```powershell
# Check if emulator is already running
adb devices

# If stuck, kill and restart
adb kill-server
adb start-server
```

### Build still fails

**Clean everything:**
```powershell
cd android
.\gradlew clean
cd ..
Remove-Item -Recurse -Force android\build -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force android\app\build -ErrorAction SilentlyContinue
npm run android
```

---

## 📋 Quick Reference

### Set Android SDK Path (Every PowerShell Session)
```powershell
$env:ANDROID_HOME = "C:\Users\hp\AppData\Local\Android\Sdk"
$env:Path += ";$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator"
```

### Check Setup
```powershell
adb version
emulator -list-avds
adb devices
```

### Start Emulator
```powershell
emulator -avd Pixel_5_API_33
```

### Build App
```powershell
# Terminal 1
npm start

# Terminal 2
npm run android
```

---

## ✅ Complete Checklist

Before running `npm run android`:

- [ ] Android Studio installed
- [ ] Android SDK installed
- [ ] ANDROID_HOME environment variable set
- [ ] platform-tools added to PATH
- [ ] emulator added to PATH
- [ ] `adb version` works
- [ ] Emulator created
- [ ] Emulator started and running
- [ ] `adb devices` shows device
- [ ] Gradle updated to 8.13

---

## 🎯 Recommended: Permanent Setup

To avoid setting environment variables every time:

1. Add to System Environment Variables (see Step 2 above)
2. Restart computer
3. Open PowerShell and verify:
   ```powershell
   adb version
   emulator -list-avds
   ```

---

## 🚀 Ready to Build!

Once you have:
1. ✅ Android SDK in PATH
2. ✅ Emulator created and running
3. ✅ `adb devices` shows your device

Then run:
```powershell
npm run android
```

And your app will build and install! 🎉
