# 🔧 Fix Your Build Issues - Do This Now!

## What Went Wrong

1. ✅ **Gradle version** - FIXED (updated to 8.13)
2. ❌ **ADB not found** - Need to fix
3. ❌ **No emulator running** - Need to start

---

## 🚀 Quick Fix (5 minutes)

### Step 1: Set Android SDK Path

Copy and paste this into your PowerShell:

```powershell
$env:ANDROID_HOME = "C:\Users\hp\AppData\Local\Android\Sdk"
$env:Path += ";$env:ANDROID_HOME\platform-tools"
$env:Path += ";$env:ANDROID_HOME\emulator"
```

**Then verify it worked:**
```powershell
adb version
```

**Should show:** `Android Debug Bridge version...`

**If it doesn't work**, your Android SDK might be in a different location. Try:
```powershell
$env:ANDROID_HOME = "C:\Program Files\Android\Android Studio\sdk"
$env:Path += ";$env:ANDROID_HOME\platform-tools"
$env:Path += ";$env:ANDROID_HOME\emulator"
adb version
```

---

### Step 2: Start Android Emulator

**Option A: Using Android Studio (Easiest)**

1. Open **Android Studio**
2. Click **Device Manager** (phone icon on right side)
3. Click the **▶️ Play button** next to any emulator
4. Wait for emulator to fully start (shows Android home screen)

**Option B: Using Command Line**

```powershell
# List available emulators
emulator -list-avds

# Start the first one (replace with your emulator name)
emulator -avd Pixel_5_API_33
```

---

### Step 3: Verify Device is Connected

```powershell
adb devices
```

**Should show:**
```
List of devices attached
emulator-5554    device
```

**If it shows "offline" or nothing:**
```powershell
adb kill-server
adb start-server
adb devices
```

---

### Step 4: Build the App

**Terminal 1: Start Metro**
```powershell
npm start
```

**Terminal 2: Build App**
```powershell
npm run android
```

---

## ⚡ Super Quick Method

If you don't want to deal with command line:

1. **Open Android Studio**
2. **Start an emulator** from Device Manager
3. **Wait for it to fully boot**
4. **In PowerShell, run:**
   ```powershell
   .\quick-setup.ps1
   npm run android
   ```

---

## 🐛 Still Not Working?

### If "adb is not recognized"

Your Android SDK is not in the default location. Find it:

1. Open Android Studio
2. Go to: **File → Settings → Appearance & Behavior → System Settings → Android SDK**
3. Look at "Android SDK Location" (e.g., `C:\Users\hp\AppData\Local\Android\Sdk`)
4. Use that path in Step 1 above

### If "No emulators found"

You need to create one:

1. Open Android Studio
2. Click **More Actions** → **Virtual Device Manager**
3. Click **Create Device**
4. Select **Pixel 5** → **Next**
5. Select **Tiramisu (API 33)** → **Next**
6. Click **Finish**
7. Click **▶️** to start it

### If build still fails

```powershell
cd android
.\gradlew clean
cd ..
npm run android
```

---

## ✅ Success Checklist

Before running `npm run android`, make sure:

- [ ] `adb version` works (shows version number)
- [ ] `adb devices` shows a device
- [ ] Emulator is running and showing Android home screen
- [ ] Metro bundler is running (`npm start`)

Then run `npm run android` and it should work!

---

## 🎯 What You Need Right Now

1. **Set Android SDK path** (Step 1 above)
2. **Start emulator** (Step 2 above)
3. **Run the app** (Step 4 above)

That's it! 🚀

---

## 📚 More Help

- Complete guide: `ANDROID_SETUP.md`
- Quick script: Run `.\quick-setup.ps1`
- Build commands: `BUILD_COMMANDS.md`
