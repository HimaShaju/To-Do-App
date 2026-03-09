# Smart Todo Backend API

A RESTful API built with Node.js, Express, and MongoDB for the Smart Todo application.

---

## 🚀 Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

---

## 📁 Project Structure

```
backend/
├── models/
│   ├── User.js          # User model
│   └── Task.js          # Task model
├── routes/
│   ├── auth.js          # Authentication routes
│   └── tasks.js         # Task CRUD routes
├── middleware/
│   └── auth.js          # JWT authentication middleware
├── .env.example         # Environment variables template
├── .gitignore          # Git ignore file
├── package.json        # Dependencies
├── server.js           # Entry point
└── README.md           # This file
```

---

## 🔧 Installation

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Setup Environment Variables

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/smart-todo-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

### 4. Run the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server will run on `http://localhost:5000`

---

## 📡 API Endpoints

### Base URL
```
http://localhost:5000/api
```

---

### Authentication Endpoints

#### 1. Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2024-03-09T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

#### 2. Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2024-03-09T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Task Endpoints

**All task endpoints require authentication. Include JWT token in header:**
```
Authorization: Bearer <token>
```

---

#### 3. Get All Tasks
```http
GET /api/tasks
```

**Query Parameters (optional):**
- `completed` - Filter by completion status (true/false)
- `priority` - Filter by priority (Low/Medium/High)
- `sortBy` - Sort field (title, priority, deadline, dateTimeCreated)
- `order` - Sort order (asc/desc)

**Example:**
```http
GET /api/tasks?completed=false&priority=High&sortBy=deadline&order=asc
```

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "Complete project",
      "description": "Finish all features",
      "priority": "High",
      "completed": false,
      "deadline": "2024-03-15T17:00:00.000Z",
      "dateTimeCreated": "2024-03-09T10:00:00.000Z",
      "userId": "507f1f77bcf86cd799439012",
      "createdAt": "2024-03-09T10:00:00.000Z",
      "updatedAt": "2024-03-09T10:00:00.000Z"
    }
  ]
}
```

---

#### 4. Create Task
```http
POST /api/tasks
```

**Request Body:**
```json
{
  "title": "Complete project",
  "description": "Finish all features",
  "priority": "High",
  "deadline": "2024-03-15T17:00:00.000Z"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "Complete project",
    "description": "Finish all features",
    "priority": "High",
    "completed": false,
    "deadline": "2024-03-15T17:00:00.000Z",
    "dateTimeCreated": "2024-03-09T10:00:00.000Z",
    "userId": "507f1f77bcf86cd799439012",
    "createdAt": "2024-03-09T10:00:00.000Z",
    "updatedAt": "2024-03-09T10:00:00.000Z"
  }
}
```

---

#### 5. Update Task
```http
PATCH /api/tasks/:id
```

**Request Body (all fields optional):**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "priority": "Medium",
  "completed": true,
  "deadline": "2024-03-20T17:00:00.000Z"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "Updated title",
    "description": "Updated description",
    "priority": "Medium",
    "completed": true,
    "deadline": "2024-03-20T17:00:00.000Z",
    "dateTimeCreated": "2024-03-09T10:00:00.000Z",
    "userId": "507f1f77bcf86cd799439012",
    "createdAt": "2024-03-09T10:00:00.000Z",
    "updatedAt": "2024-03-09T11:00:00.000Z"
  }
}
```

---

#### 6. Delete Task
```http
DELETE /api/tasks/:id
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "Complete project",
    "description": "Finish all features",
    "priority": "High",
    "completed": false,
    "deadline": "2024-03-15T17:00:00.000Z",
    "dateTimeCreated": "2024-03-09T10:00:00.000Z",
    "userId": "507f1f77bcf86cd799439012"
  }
}
```

---

## 🔒 Authentication

### JWT Token

After successful login/register, you'll receive a JWT token. Include this token in the Authorization header for all protected routes:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Token Expiration

Tokens expire after 7 days by default (configurable in `.env`).

---

## 🛡️ Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: express-validator for all inputs
- **CORS**: Configured for specific origins
- **User Isolation**: Users can only access their own tasks
- **Error Handling**: Comprehensive error messages

---

## 📊 Database Models

### User Model
```javascript
{
  email: String (unique, required),
  password: String (hashed, required),
  name: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Model
```javascript
{
  title: String (required, max 200 chars),
  description: String (optional, max 1000 chars),
  priority: String (Low/Medium/High, default: Medium),
  completed: Boolean (default: false),
  deadline: Date (required),
  dateTimeCreated: Date (auto-generated),
  userId: ObjectId (reference to User),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"Test Task","description":"Test Description","priority":"High","deadline":"2024-12-31T23:59:59.000Z"}'
```

### Get Tasks
```bash
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Update Task
```bash
curl -X PATCH http://localhost:5000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"completed":true}'
```

### Delete Task
```bash
curl -X DELETE http://localhost:5000/api/tasks/TASK_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🐛 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route. Please login."
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Task not found or you do not have permission to access it"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error creating task",
  "error": "Detailed error message"
}
```

---

## 🚀 Deployment

### Environment Variables for Production

```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=very-secure-random-string-for-production
JWT_EXPIRE=7d
CLIENT_URL=https://your-frontend-domain.com
```

### Deployment Platforms

- **Heroku**: Easy deployment with MongoDB Atlas
- **DigitalOcean**: App Platform or Droplet
- **AWS**: EC2 or Elastic Beanstalk
- **Vercel**: Serverless functions
- **Railway**: Simple deployment

---

## 📝 License

ISC

---

## 👨‍💻 Author

Smart Todo Backend API
