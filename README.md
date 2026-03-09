# Smart Todo App

A full-stack task management application with React Native mobile app and Node.js backend API.

![React Native](https://img.shields.io/badge/React_Native-0.84-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-47A248?style=flat&logo=mongodb)

---

## 📱 Features

### Mobile App (React Native)
- ✅ **User Authentication** - Register and login with Firebase
- ✅ **Task Management** - Create, edit, delete tasks
- ✅ **Priority Levels** - High (Red), Medium (Orange), Low (Green)
- ✅ **Smart Sorting** - By priority, deadline, and creation time
- ✅ **Task Status** - Mark tasks as completed with visual feedback
- ✅ **Search & Filter** - Find tasks quickly
- ✅ **Modern UI** - Material Design with react-native-paper
- ✅ **Offline Support** - Redux state management

### Backend API (Node.js)
- ✅ **RESTful API** - Complete CRUD operations
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **User Isolation** - Users only see their own tasks
- ✅ **Input Validation** - Comprehensive validation
- ✅ **MongoDB Database** - Scalable data storage

---

## 🚀 Tech Stack

### Mobile App
- **React Native CLI** - Cross-platform mobile framework
- **TypeScript** - Type-safe development
- **Redux Toolkit** - State management
- **Firebase Authentication** - User authentication
- **React Navigation** - Navigation system
- **react-native-paper** - Material Design components
- **Moment.js** - Date/time handling

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for auth
- **bcryptjs** - Password hashing

---

## 📁 Project Structure

```
To-Do-App/
├── SmartTodoApp/          # React Native mobile app
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── screens/       # App screens
│   │   ├── navigation/    # Navigation setup
│   │   ├── store/         # Redux store
│   │   ├── services/      # API services
│   │   ├── models/        # TypeScript models
│   │   ├── utils/         # Utility functions
│   │   └── theme/         # Colors and styling
│   ├── android/           # Android native code
│   ├── ios/               # iOS native code
│   └── package.json
│
└── backend/               # Node.js API server
    ├── models/            # MongoDB models
    ├── routes/            # API routes
    ├── middleware/        # Auth middleware
    ├── server.js          # Entry point
    └── package.json
```

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)
- MongoDB (local or MongoDB Atlas)

### 1. Clone Repository
```bash
git clone https://github.com/HimaShaju/To-Do-App.git
cd To-Do-App
```

### 2. Setup Mobile App

```bash
cd SmartTodoApp
npm install

# For iOS (macOS only)
cd ios && pod install && cd ..
```

#### Configure Firebase
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Add Android app to Firebase project
3. Download `google-services.json`
4. Place it in `SmartTodoApp/android/app/`
5. Enable Email/Password authentication in Firebase Console

#### Run Mobile App
```bash
# Start Metro bundler
npm start

# Run on Android (in another terminal)
npm run android

# Run on iOS (macOS only)
npm run ios
```

### 3. Setup Backend API

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
```

#### Configure Environment Variables
Edit `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/smart-todo-app
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

#### Start MongoDB
```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB

# Or use MongoDB Atlas (cloud)
```

#### Run Backend Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

---

## 📡 API Endpoints

### Authentication
```
POST /api/auth/register  - Register new user
POST /api/auth/login     - Login user
```

### Tasks (Protected)
```
GET    /api/tasks        - Get all user's tasks
POST   /api/tasks        - Create new task
PATCH  /api/tasks/:id    - Update task
DELETE /api/tasks/:id    - Delete task
```

### Health Check
```
GET /api/health          - Server health check
```

See [backend/README.md](backend/README.md) for detailed API documentation.

---

## 🎨 Screenshots

### Mobile App Screens
- **Login Screen** - User authentication
- **Register Screen** - New user registration
- **Home Screen** - Task list with search and filters
- **Add Task Screen** - Create/edit tasks with priority and deadline

### UI Features
- Priority color coding (Red/Orange/Green)
- Status icons (✓ Completed, ○ Pending)
- Floating Action Button (FAB)
- Material Design cards with elevation
- Smart sorting and filtering

---

## 🔒 Security Features

- **Password Hashing** - bcryptjs with salt
- **JWT Authentication** - Secure token-based auth
- **Input Validation** - express-validator
- **User Isolation** - Users only access their own data
- **CORS Configuration** - Configurable origins
- **Environment Variables** - Sensitive data protection

---

## 📚 Documentation

### Mobile App Documentation
- [Complete Build Steps](SmartTodoApp/COMPLETE_BUILD_STEPS.md)
- [Firebase Setup Guide](SmartTodoApp/FIREBASE_SETUP_DETAILED.md)
- [UI Implementation](SmartTodoApp/UI_IMPLEMENTATION_SUMMARY.md)
- [Sorting Algorithm](SmartTodoApp/SORTING_ALGORITHM_GUIDE.md)
- [Component Structure](SmartTodoApp/COMPONENT_STRUCTURE.md)

### Backend Documentation
- [API Documentation](backend/README.md)
- [API Testing Guide](backend/API_TESTING_GUIDE.md)
- [Deployment Guide](backend/DEPLOYMENT_GUIDE.md)
- [Backend Summary](backend/BACKEND_SUMMARY.md)

---

## 🧪 Testing

### Mobile App
```bash
cd SmartTodoApp
npm test
```

### Backend API
```bash
cd backend

# Test with cURL
curl http://localhost:5000/api/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

See [API Testing Guide](backend/API_TESTING_GUIDE.md) for comprehensive testing.

---

## 🚀 Deployment

### Mobile App
- **Android**: Build APK/AAB for Google Play Store
- **iOS**: Build IPA for Apple App Store

```bash
cd SmartTodoApp

# Android Release Build
cd android
./gradlew assembleRelease

# iOS Release Build (macOS only)
cd ios
xcodebuild -workspace SmartTodoApp.xcworkspace -scheme SmartTodoApp -configuration Release
```

### Backend API
Deploy to:
- **Heroku** - Easy deployment with free tier
- **Railway** - Modern platform
- **DigitalOcean** - App Platform or Droplets
- **AWS** - EC2, Elastic Beanstalk

See [Deployment Guide](backend/DEPLOYMENT_GUIDE.md) for detailed instructions.

---

## 🛠️ Development

### Mobile App Development
```bash
cd SmartTodoApp

# Start Metro bundler
npm start

# Run on device/emulator
npm run android  # or npm run ios

# Type checking
npx tsc --noEmit

# Linting
npm run lint
```

### Backend Development
```bash
cd backend

# Development mode with auto-reload
npm run dev

# Check for errors
npm run lint
```

---

## 📦 Dependencies

### Mobile App Key Dependencies
```json
{
  "react": "19.2.3",
  "react-native": "0.84.1",
  "@reduxjs/toolkit": "^2.5.0",
  "@react-navigation/native": "^7.0.13",
  "@react-native-firebase/auth": "^22.3.0",
  "react-native-paper": "^5.12.5",
  "moment": "^2.30.1"
}
```

### Backend Key Dependencies
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.0",
  "jsonwebtoken": "^9.0.2",
  "bcryptjs": "^2.4.3",
  "express-validator": "^7.0.1"
}
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the ISC License.

---

## 👨‍💻 Author

**Hima Shaju**

- GitHub: [@HimaShaju](https://github.com/HimaShaju)
- Repository: [To-Do-App](https://github.com/HimaShaju/To-Do-App)

---

## 🙏 Acknowledgments

- React Native community
- Firebase team
- MongoDB team
- Material Design guidelines
- All open-source contributors

---

## 📞 Support

For issues and questions:
- Open an issue on [GitHub](https://github.com/HimaShaju/To-Do-App/issues)
- Check the [documentation](SmartTodoApp/COMPLETE_BUILD_STEPS.md)

---

## 🎯 Roadmap

### Planned Features
- [ ] Push notifications for task deadlines
- [ ] Task categories and tags
- [ ] Recurring tasks
- [ ] Task sharing between users
- [ ] Dark mode
- [ ] Task statistics and analytics
- [ ] Cloud sync with backend API
- [ ] Offline mode improvements

---

## ⚡ Quick Start

```bash
# Clone repository
git clone https://github.com/HimaShaju/To-Do-App.git
cd To-Do-App

# Setup mobile app
cd SmartTodoApp
npm install
npm run android

# Setup backend (in another terminal)
cd backend
npm install
npm run dev
```

---

## 📊 Project Status

✅ **Mobile App** - Production ready
✅ **Backend API** - Production ready
✅ **Documentation** - Complete
✅ **Testing** - Manual testing complete
🔄 **Deployment** - Ready for deployment

---

**Built with ❤️ using React Native and Node.js**
