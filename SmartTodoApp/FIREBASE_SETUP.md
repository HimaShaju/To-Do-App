# Firebase Setup Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name: **SmartTodoApp**
4. Disable Google Analytics (optional)
5. Click **"Create project"**

### Step 2: Add Android App

1. In Firebase Console, click **"Add app"** → Select **Android**
2. Enter Android package name: **`com.smarttodoapp`**
   - Find in: `android/app/build.gradle` → `applicationId`
3. Enter app nickname: **SmartTodoApp** (optional)
4. Leave SHA-1 empty for now
5. Click **"Register app"**

### Step 3: Download Configuration File

1. Download **`google-services.json`**
2. Place it in: **`SmartTodoApp/android/app/`**

```
SmartTodoApp/
└── android/
    └── app/
        └── google-services.json  ← Place here
```

### Step 4: Enable Email/Password Authentication

1. In Firebase Console, go to **"Authentication"**
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Click **"Email/Password"**
5. Enable **"Email/Password"** (first toggle)
6. Click **"Save"**

### Step 5: Verify Dependencies

Check `package.json` has Firebase packages (already installed):

```json
{
  "@react-native-firebase/app": "^22.3.0",
  "@react-native-firebase/auth": "^22.3.0"
}
```

### Step 6: Rebuild App

```bash
cd SmartTodoApp

# Clean build
cd android
./gradlew clean
cd ..

# Rebuild and run
npm run android
```

## ✅ Verification

### Test Authentication

1. **Open app** → Should show LoginScreen
2. **Click "Sign Up"** → Navigate to RegisterScreen
3. **Enter email/password** → e.g., test@example.com / password123
4. **Click "Sign Up"** → Should create account and navigate to HomeScreen
5. **Click logout** → Should navigate back to LoginScreen
6. **Login again** → Should work with same credentials

### Check Firebase Console

1. Go to Firebase Console → Authentication → Users
2. You should see the registered user
3. Email should match what you entered

## 🔧 Configuration Files

### android/app/build.gradle (Already configured)

```gradle
apply plugin: 'com.android.application'
apply plugin: 'com.google.gms.google-services'  // ← Firebase plugin

dependencies {
    // Firebase dependencies (auto-linked)
    implementation platform('com.google.firebase:firebase-bom:32.0.0')
}
```

### android/build.gradle (Already configured)

```gradle
buildscript {
    dependencies {
        classpath 'com.google.gms:google-services:4.3.15'  // ← Firebase
    }
}
```

## 📱 Testing on Device/Emulator

### Android Emulator
```bash
# Start emulator
emulator -avd Pixel_5_API_30

# Run app
npm run android
```

### Physical Device
```bash
# Enable USB debugging on device
# Connect via USB
adb devices

# Run app
npm run android
```

## 🐛 Troubleshooting

### Issue: "google-services.json not found"
**Solution:** 
- Ensure file is in `android/app/` directory
- Rebuild: `cd android && ./gradlew clean && cd .. && npm run android`

### Issue: "Firebase not initialized"
**Solution:**
- Check `google-services.json` is in correct location
- Verify package name matches in Firebase Console and `build.gradle`
- Rebuild app

### Issue: "Authentication failed"
**Solution:**
- Check internet connection
- Verify Email/Password is enabled in Firebase Console
- Check Firebase Console for error logs

### Issue: Build errors after adding Firebase
**Solution:**
```bash
cd android
./gradlew clean
cd ..
rm -rf node_modules
npm install
npm run android
```

## 📊 Firebase Console Overview

### Authentication Tab
- **Users:** View registered users
- **Sign-in method:** Enable/disable auth methods
- **Templates:** Customize email templates
- **Usage:** Monitor authentication usage

### Project Settings
- **General:** Project info, apps
- **Service accounts:** API keys
- **Cloud Messaging:** Push notifications (future)

## 🔐 Security Rules (Optional)

### Firestore Rules (if using Firestore later)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{taskId} {
      allow read, write: if request.auth != null 
        && request.auth.uid == resource.data.userId;
    }
  }
}
```

## 📝 Environment Variables (Optional)

Create `.env` file for configuration:

```env
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
```

## 🎯 Next Steps

After Firebase is set up:

1. ✅ Test registration
2. ✅ Test login
3. ✅ Test logout
4. ✅ Test error handling (wrong password, etc.)
5. ✅ Test auth state persistence (close/reopen app)

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Native Firebase](https://rnfirebase.io/)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

## ✅ Setup Checklist

- [ ] Firebase project created
- [ ] Android app added to Firebase
- [ ] `google-services.json` downloaded
- [ ] `google-services.json` placed in `android/app/`
- [ ] Email/Password authentication enabled
- [ ] App rebuilt
- [ ] Registration tested
- [ ] Login tested
- [ ] Logout tested
- [ ] Auth state persistence verified

## 🎉 You're Ready!

Once `google-services.json` is in place and the app is rebuilt, Firebase Authentication will work perfectly!

All the code is already implemented - you just need to:
1. Add `google-services.json`
2. Rebuild the app
3. Start testing!
