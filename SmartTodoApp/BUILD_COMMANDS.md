# 🔧 Build Commands for Windows

## ⚠️ Important Notes

1. You're already in the `SmartTodoApp` directory
2. On Windows PowerShell, use `.\gradlew` (with `.\`) not just `gradlew`
3. First build takes 5-10 minutes (downloads dependencies)
4. Subsequent builds are much faster (30-60 seconds)

---

## 📝 Correct Commands to Run

### Step 1: Clean Build (Optional but Recommended)

Open PowerShell in the SmartTodoApp directory and run:

```powershell
cd android
.\gradlew clean
cd ..
```

**What this does:**
- Cleans previous build artifacts
- Prepares for fresh build
- Takes 2-5 minutes first time

**Expected output:**
```
BUILD SUCCESSFUL in Xm Xs
```

---

### Step 2: Start Metro Bundler

Open a **NEW PowerShell window** and run:

```powershell
cd "C:\Users\hp\Desktop\To-Do App\SmartTodoApp"
npm start
```

**What this does:**
- Starts the JavaScript bundler
- Must keep running in background
- Don't close this window!

**Expected output:**
```
Welcome to Metro!
info Waiting for connection from Metro...
```

**Keep this window open!**

---

### Step 3: Build and Run Android App

Open **ANOTHER NEW PowerShell window** and run:

```powershell
cd "C:\Users\hp\Desktop\To-Do App\SmartTodoApp"
npm run android
```

**What this does:**
- Builds the Android app
- Installs on emulator/device
- Launches the app
- Takes 5-10 minutes first time

**Expected output:**
```
info Running jetifier...
info Starting JS server...
info Installing the app...
BUILD SUCCESSFUL in Xm Xs
info Launching app...
```

---

## 🎯 Quick Start (Skip Clean Build)

If you want to skip the clean step and just run the app:

### Terminal 1: Metro Bundler
```powershell
cd "C:\Users\hp\Desktop\To-Do App\SmartTodoApp"
npm start
```

### Terminal 2: Run Android
```powershell
cd "C:\Users\hp\Desktop\To-Do App\SmartTodoApp"
npm run android
```

---

## ⏱️ Expected Time

### First Build:
- Clean: 2-5 minutes
- Metro start: 10-30 seconds
- Android build: 5-10 minutes
- **Total: 7-15 minutes**

### Subsequent Builds:
- Clean: 30 seconds
- Metro start: 10 seconds
- Android build: 30-60 seconds
- **Total: 1-2 minutes**

---

## 🐛 Common Issues & Solutions

### Issue 1: "gradlew: command not found"

**Problem:** Forgot the `.\` before gradlew

**Solution:**
```powershell
# ❌ Wrong
gradlew clean

# ✅ Correct
.\gradlew clean
```

---

### Issue 2: "Cannot find path SmartTodoApp\SmartTodoApp"

**Problem:** Trying to cd into SmartTodoApp when already there

**Solution:**
```powershell
# Check current directory
pwd

# If you're already in SmartTodoApp, don't cd again
# Just run the commands directly
```

---

### Issue 3: Build takes forever

**Problem:** First build downloads many dependencies

**Solution:**
- Be patient, first build takes 5-10 minutes
- Make sure you have good internet connection
- Don't interrupt the build
- Subsequent builds will be much faster

---

### Issue 4: "Port 8081 already in use"

**Problem:** Metro bundler already running

**Solution:**
```powershell
# Kill existing Metro process
npx react-native start --reset-cache
```

Or close the existing Metro window and start again.

---

### Issue 5: Build fails with errors

**Solution 1: Clean everything**
```powershell
cd android
.\gradlew clean
cd ..
Remove-Item -Recurse -Force android\build
Remove-Item -Recurse -Force android\app\build
npm run android
```

**Solution 2: Clear npm cache**
```powershell
Remove-Item -Recurse -Force node_modules
npm install
npm run android
```

---

## 📱 Check Device/Emulator

Before building, make sure you have a device ready:

### Check connected devices:
```powershell
adb devices
```

**Expected output:**
```
List of devices attached
emulator-5554    device
```

If no devices shown:
1. Start Android emulator from Android Studio
2. Or connect physical device with USB debugging enabled

---

## ✅ Success Indicators

### You know it's working when you see:

**Metro Bundler:**
```
Welcome to Metro!
info Waiting for connection from Metro...
```

**Android Build:**
```
BUILD SUCCESSFUL in Xm Xs
info Launching app on [Device Name]...
```

**App Launches:**
- LoginScreen appears
- No red error screens
- Can interact with UI

---

## 🎯 Complete Build Process

Here's the complete process in order:

### 1. Open PowerShell Window 1
```powershell
cd "C:\Users\hp\Desktop\To-Do App\SmartTodoApp"
npm start
```
**Leave this running!**

### 2. Open PowerShell Window 2
```powershell
cd "C:\Users\hp\Desktop\To-Do App\SmartTodoApp"
npm run android
```
**Wait for build to complete**

### 3. Wait for App to Launch
- Build completes (5-10 minutes first time)
- App installs on device
- App launches automatically
- LoginScreen appears

### 4. Test the App
- Try registering a user
- Try logging in
- Test navigation

---

## 🔄 Rebuild After Changes

After making code changes:

### If Metro is still running:
```powershell
# Just press 'r' in Metro window to reload
# Or shake device and select "Reload"
```

### If Metro stopped:
```powershell
# Terminal 1: Restart Metro
npm start

# Terminal 2: Rebuild
npm run android
```

---

## 📊 Build Progress Indicators

### What you'll see during build:

```
> Task :app:checkDebugAarMetadata
> Task :app:generateDebugResources
> Task :app:mergeDebugResources
> Task :app:processDebugManifest
> Task :app:compileDebugJavaWithJavac
> Task :app:dexBuilderDebug
> Task :app:mergeDebugJavaResource
> Task :app:packageDebug
> Task :app:installDebug
```

Each task takes time. Be patient!

---

## 🎉 When Build Succeeds

You'll see:
```
BUILD SUCCESSFUL in 5m 23s
info Launching app on emulator-5554...
info Successfully launched app on emulator-5554
```

Then the app will open on your device/emulator!

---

## 💡 Pro Tips

1. **Keep Metro running** - Don't close it between builds
2. **Use two terminals** - One for Metro, one for commands
3. **First build is slow** - Subsequent builds are much faster
4. **Check device first** - Make sure emulator/device is ready
5. **Good internet needed** - First build downloads many files
6. **Be patient** - Don't interrupt the build process

---

## 🚀 Quick Reference

### Start Metro:
```powershell
npm start
```

### Build Android:
```powershell
npm run android
```

### Clean Build:
```powershell
cd android
.\gradlew clean
cd ..
```

### Check Devices:
```powershell
adb devices
```

### View Logs:
```powershell
npx react-native log-android
```

---

## ✅ Ready to Build!

Now you know:
- ✅ Correct commands for Windows
- ✅ How to use `.\gradlew` properly
- ✅ Expected build times
- ✅ How to troubleshoot issues
- ✅ What success looks like

**Open two PowerShell windows and start building!** 🚀
