# API Testing Guide

Complete guide for testing the Smart Todo Backend API.

---

## 🧪 Testing Tools

### Recommended Tools
1. **Postman** - GUI-based API testing
2. **cURL** - Command-line testing
3. **Thunder Client** - VS Code extension
4. **Insomnia** - Alternative to Postman

---

## 📋 Test Scenarios

### 1. User Registration Flow

#### Test Case 1.1: Successful Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "email": "john@example.com",
      "name": "John Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Test Case 1.2: Duplicate Email
```bash
# Register same email again
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

#### Test Case 1.3: Invalid Email
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "invalid-email",
    "password": "password123"
  }'
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [...]
}
```

#### Test Case 1.4: Short Password
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "123"
  }'
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Password must be at least 6 characters long"
    }
  ]
}
```

---

### 2. User Login Flow

#### Test Case 2.1: Successful Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {...},
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Save the token for subsequent requests!**

#### Test Case 2.2: Wrong Password
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "wrongpassword"
  }'
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

#### Test Case 2.3: Non-existent User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "nonexistent@example.com",
    "password": "password123"
  }'
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 3. Task Creation Flow

**Note: Replace `YOUR_TOKEN` with the token from login response**

#### Test Case 3.1: Create Task Successfully
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive API docs",
    "priority": "High",
    "deadline": "2024-03-15T17:00:00.000Z"
  }'
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "...",
    "title": "Complete project documentation",
    "description": "Write comprehensive API docs",
    "priority": "High",
    "completed": false,
    "deadline": "2024-03-15T17:00:00.000Z",
    "dateTimeCreated": "2024-03-09T10:00:00.000Z",
    "userId": "..."
  }
}
```

#### Test Case 3.2: Create Task Without Auth
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "deadline": "2024-03-15T17:00:00.000Z"
  }'
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Not authorized to access this route. Please login."
}
```

#### Test Case 3.3: Create Task Without Title
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "description": "No title provided",
    "deadline": "2024-03-15T17:00:00.000Z"
  }'
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [...]
}
```

#### Test Case 3.4: Create Task with Invalid Priority
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Test Task",
    "priority": "VeryHigh",
    "deadline": "2024-03-15T17:00:00.000Z"
  }'
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Priority must be Low, Medium, or High"
    }
  ]
}
```

---

### 4. Get Tasks Flow

#### Test Case 4.1: Get All Tasks
```bash
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Expected Response (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [...]
}
```

#### Test Case 4.2: Get Completed Tasks Only
```bash
curl -X GET "http://localhost:5000/api/tasks?completed=true" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Test Case 4.3: Get High Priority Tasks
```bash
curl -X GET "http://localhost:5000/api/tasks?priority=High" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Test Case 4.4: Get Tasks Sorted by Deadline
```bash
curl -X GET "http://localhost:5000/api/tasks?sortBy=deadline&order=asc" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Test Case 4.5: Get Tasks Without Auth
```bash
curl -X GET http://localhost:5000/api/tasks
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Not authorized to access this route. Please login."
}
```

---

### 5. Update Task Flow

**Note: Replace `TASK_ID` with actual task ID**

#### Test Case 5.1: Update Task Title
```bash
curl -X PATCH http://localhost:5000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Updated task title"
  }'
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {...}
}
```

#### Test Case 5.2: Mark Task as Completed
```bash
curl -X PATCH http://localhost:5000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "completed": true
  }'
```

#### Test Case 5.3: Update Multiple Fields
```bash
curl -X PATCH http://localhost:5000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Updated title",
    "priority": "Low",
    "completed": true
  }'
```

#### Test Case 5.4: Update Non-existent Task
```bash
curl -X PATCH http://localhost:5000/api/tasks/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Updated title"
  }'
```

**Expected Response (404):**
```json
{
  "success": false,
  "message": "Task not found or you do not have permission to update it"
}
```

---

### 6. Delete Task Flow

#### Test Case 6.1: Delete Task Successfully
```bash
curl -X DELETE http://localhost:5000/api/tasks/TASK_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {...}
}
```

#### Test Case 6.2: Delete Non-existent Task
```bash
curl -X DELETE http://localhost:5000/api/tasks/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Expected Response (404):**
```json
{
  "success": false,
  "message": "Task not found or you do not have permission to delete it"
}
```

#### Test Case 6.3: Delete Without Auth
```bash
curl -X DELETE http://localhost:5000/api/tasks/TASK_ID
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Not authorized to access this route. Please login."
}
```

---

## 🔒 User Isolation Testing

### Test Case 7.1: User A Cannot Access User B's Tasks

1. Register User A and get token
2. Create tasks for User A
3. Register User B and get token
4. Try to get tasks with User B's token
5. Verify User B only sees their own tasks (empty list)

```bash
# User A creates task
curl -X POST http://localhost:5000/api/tasks \
  -H "Authorization: Bearer USER_A_TOKEN" \
  -d '{"title":"User A Task","deadline":"2024-12-31T23:59:59.000Z"}'

# User B tries to get all tasks
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer USER_B_TOKEN"

# Should return empty array or only User B's tasks
```

---

## 📊 Complete Test Workflow

### Step-by-Step Testing

```bash
# 1. Register User
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  | jq -r '.data.token')

echo "Token: $TOKEN"

# 2. Create Task
TASK_ID=$(curl -s -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Test Task","priority":"High","deadline":"2024-12-31T23:59:59.000Z"}' \
  | jq -r '.data.id')

echo "Task ID: $TASK_ID"

# 3. Get All Tasks
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer $TOKEN"

# 4. Update Task
curl -X PATCH http://localhost:5000/api/tasks/$TASK_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"completed":true}'

# 5. Delete Task
curl -X DELETE http://localhost:5000/api/tasks/$TASK_ID \
  -H "Authorization: Bearer $TOKEN"
```

---

## ✅ Test Checklist

- [ ] User registration with valid data
- [ ] User registration with duplicate email
- [ ] User registration with invalid email
- [ ] User registration with short password
- [ ] User login with correct credentials
- [ ] User login with wrong password
- [ ] User login with non-existent email
- [ ] Create task with valid data
- [ ] Create task without authentication
- [ ] Create task without required fields
- [ ] Create task with invalid priority
- [ ] Get all tasks
- [ ] Get filtered tasks (completed, priority)
- [ ] Get sorted tasks
- [ ] Get tasks without authentication
- [ ] Update task with valid data
- [ ] Update task without authentication
- [ ] Update non-existent task
- [ ] Delete task successfully
- [ ] Delete task without authentication
- [ ] Delete non-existent task
- [ ] Verify user isolation (User A cannot access User B's tasks)

---

## 🚀 Automated Testing

For automated testing, consider using:
- **Jest** + **Supertest** for unit/integration tests
- **Postman** collection with test scripts
- **Newman** for CI/CD pipeline testing

---

## 📝 Notes

- Always test with fresh database for consistent results
- Save tokens for reuse in subsequent requests
- Test both success and error scenarios
- Verify response status codes and structure
- Check that user isolation works correctly
