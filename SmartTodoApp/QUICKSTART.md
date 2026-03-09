# Quick Start Guide

## Prerequisites Check
Before starting, ensure you have:
- [ ] Node.js installed (v22.11.0 or higher recommended)
- [ ] Android Studio installed
- [ ] Android SDK configured
- [ ] Java Development Kit (JDK 17+)
- [ ] Android device or emulator ready

## Installation (5 minutes)

### Step 1: Install Dependencies
```bash
cd SmartTodoApp
npm install
```

### Step 2: Start Metro Bundler
```bash
npm start
```

### Step 3: Run on Android (in a new terminal)
```bash
npm run android
```

## Firebase Setup (Optional - for Authentication)

If you want to use Firebase Authentication:

1. Go to https://console.firebase.google.com/
2. Create a new project or use existing one
3. Add an Android app
4. Download `google-services.json`
5. Place it in `SmartTodoApp/android/app/`
6. Rebuild the app

## Verify Installation

The app should:
- Launch on your Android device/emulator
- Show "Smart Todo App" title
- Display "Total Todos: 0"
- Have an "Add Todo" button

## Common Issues

### Metro bundler won't start
```bash
npm start -- --reset-cache
```

### Build errors
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Dependencies issues
```bash
rm -rf node_modules
npm install
```

## Development Commands

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android
- `npm run lint` - Check code quality
- `npm test` - Run tests

## Project is Ready!
You now have a working React Native app with:
✓ TypeScript
✓ React Navigation
✓ Redux Toolkit
✓ React Native Paper UI
✓ Firebase Auth (ready to configure)
✓ ESLint & Prettier
