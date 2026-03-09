# SmartTodoApp Setup Guide

## Prerequisites
- Node.js >= 22.11.0
- Android Studio with Android SDK
- JDK 17 or higher
- React Native CLI

## Installation Steps

### 1. Install Dependencies
```bash
cd SmartTodoApp
npm install
```

### 2. Android Setup
Make sure you have Android Studio installed with:
- Android SDK
- Android SDK Platform
- Android Virtual Device (AVD)

### 3. Firebase Setup (Required for Authentication)
1. Create a Firebase project at https://console.firebase.google.com/
2. Add an Android app to your Firebase project
3. Download `google-services.json`
4. Place it in `android/app/` directory
5. Follow Firebase setup instructions for React Native

### 4. Run the Application

Start Metro bundler:
```bash
npm start
```

In a new terminal, run Android:
```bash
npm run android
```

## Project Structure
```
SmartTodoApp/
├── src/
│   ├── navigation/      # Navigation setup
│   ├── screens/         # Screen components
│   ├── store/           # Redux store and slices
│   └── services/        # Firebase and other services
├── android/             # Android native code
├── ios/                 # iOS native code (not configured)
└── App.tsx             # Root component
```

## Key Features
- TypeScript support
- React Navigation for routing
- Redux Toolkit for state management
- Firebase Authentication
- React Native Paper UI components
- ESLint and Prettier configured

## Available Scripts
- `npm start` - Start Metro bundler
- `npm run android` - Run on Android
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## Troubleshooting
- If you encounter build errors, try `cd android && ./gradlew clean`
- Clear Metro cache: `npm start -- --reset-cache`
- Ensure all dependencies are installed: `npm install`
