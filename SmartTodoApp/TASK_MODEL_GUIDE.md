# Task Data Model & Redux State Management Guide

## ✅ Implementation Complete

The Task model and Redux state management have been fully implemented with TypeScript.

---

## 📋 Task Data Model

### Task Interface

```typescript
export interface Task {
  id: string;                    // Unique identifier
  title: string;                 // Task title
  description: string;           // Task description
  dateTimeCreated: string;       // ISO timestamp when created
  deadline: string;              // ISO timestamp for deadline
  priority: Priority;            // Low | Medium | High
  completed: boolean;            // Completion status
  userId: string;                // User who owns the task
}
```

### Priority Enum

```typescript
export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}
```

### Helper Interfaces

```typescript
// For creating a new task
export interface CreateTaskInput {
  title: string;
  description: string;
  priority: Priority;
  deadline: string;
}

// For updating an existing task
export interface UpdateTaskInput {
  id: string;
  title?: string;
  description?: string;
  priority?: Priority;
  completed?: boolean;
  deadline?: string;
}
```

---

## 🔄 Redux State Management

### TaskState Interface

```typescript
export interface TaskState {
  tasks: Task[];              // Array of all tasks
  loading: boolean;           // Loading state for async operations
  error: string | null;       // Error message if any
}
```

### Initial State

```typescript
const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};
```

---

## 🎯 Redux Actions (Required Functions)

### 1. addTask()

**Purpose**: Add a new task to the state

**Parameters**:
```typescript
CreateTaskInput & { userId: string }
```

**Usage**:
```typescript
import { addTask } from '../store/taskSlice';
import { Priority } from '../models/Task';

dispatch(addTask({
  title: 'Complete project',
  description: 'Finish the React Native app',
  priority: Priority.HIGH,
  deadline: '2024-12-31T23:59:59.000Z',
  userId: 'user123'
}));
```

**What it does**:
- Generates unique ID using `Date.now().toString()`
- Sets `completed` to `false`
- Sets `dateTimeCreated` to current timestamp
- Adds task to the tasks array

---

### 2. deleteTask()

**Purpose**: Remove a task from the state

**Parameters**:
```typescript
string (task ID)
```

**Usage**:
```typescript
import { deleteTask } from '../store/taskSlice';

dispatch(deleteTask('1234567890'));
```

**What it does**:
- Filters out the task with matching ID
- Updates the tasks array

---

### 3. toggleComplete()

**Purpose**: Toggle the completion status of a task

**Parameters**:
```typescript
string (task ID)
```

**Usage**:
```typescript
import { toggleComplete } from '../store/taskSlice';

dispatch(toggleComplete('1234567890'));
```

**What it does**:
- Finds task by ID
- Toggles `completed` between `true` and `false`

---

### 4. updateTask()

**Purpose**: Update one or more fields of a task

**Parameters**:
```typescript
UpdateTaskInput
```

**Usage**:
```typescript
import { updateTask } from '../store/taskSlice';
import { Priority } from '../models/Task';

// Update multiple fields
dispatch(updateTask({
  id: '1234567890',
  title: 'Updated title',
  priority: Priority.HIGH,
  deadline: '2024-12-31T23:59:59.000Z'
}));

// Update single field
dispatch(updateTask({
  id: '1234567890',
  completed: true
}));
```

**What it does**:
- Finds task by ID
- Merges new values with existing task
- Only updates provided fields

---

## 🛠️ Additional Helper Actions

### setTasks()
Load tasks from storage or Firebase
```typescript
dispatch(setTasks(tasksArray));
```

### clearTasks()
Clear all tasks (useful on logout)
```typescript
dispatch(clearTasks());
```

### setLoading()
Set loading state for async operations
```typescript
dispatch(setLoading(true));
```

### setError()
Set error message
```typescript
dispatch(setError('Failed to load tasks'));
```

---

## 📦 Usage in Components

### Import Required Items

```typescript
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addTask, deleteTask, toggleComplete, updateTask } from '../store/taskSlice';
import { Task, Priority } from '../models/Task';
```

### Access State

```typescript
const dispatch = useAppDispatch();
const { tasks, loading, error } = useAppSelector(state => state.tasks);
const userId = useAppSelector(state => state.auth.user?.uid || '');
```

### Complete Example

```typescript
import React from 'react';
import { View, Button } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addTask, deleteTask, toggleComplete, updateTask } from '../store/taskSlice';
import { Priority } from '../models/Task';

const TaskExample = () => {
  const dispatch = useAppDispatch();
  const { tasks, loading } = useAppSelector(state => state.tasks);
  const userId = useAppSelector(state => state.auth.user?.uid || '');

  const handleAddTask = () => {
    dispatch(addTask({
      title: 'New Task',
      description: 'Task description',
      priority: Priority.MEDIUM,
      deadline: new Date().toISOString(),
      userId: userId
    }));
  };

  const handleToggle = (taskId: string) => {
    dispatch(toggleComplete(taskId));
  };

  const handleDelete = (taskId: string) => {
    dispatch(deleteTask(taskId));
  };

  const handleUpdate = (taskId: string) => {
    dispatch(updateTask({
      id: taskId,
      title: 'Updated Title',
      priority: Priority.HIGH
    }));
  };

  return (
    <View>
      <Button title="Add Task" onPress={handleAddTask} />
      {tasks.map(task => (
        <View key={task.id}>
          <Button title="Toggle" onPress={() => handleToggle(task.id)} />
          <Button title="Delete" onPress={() => handleDelete(task.id)} />
          <Button title="Update" onPress={() => handleUpdate(task.id)} />
        </View>
      ))}
    </View>
  );
};
```

---

## 🎨 TypeScript Benefits

### Type Safety
- All functions are fully typed
- TypeScript will catch errors at compile time
- Autocomplete in your IDE

### Interface Validation
```typescript
// ✅ Valid
dispatch(addTask({
  title: 'Task',
  description: 'Description',
  priority: Priority.HIGH,
  deadline: '2024-12-31T23:59:59.000Z',
  userId: 'user123'
}));

// ❌ TypeScript Error - missing required fields
dispatch(addTask({
  title: 'Task'
}));

// ❌ TypeScript Error - invalid priority value
dispatch(addTask({
  title: 'Task',
  description: 'Description',
  priority: 'invalid',  // Must be Priority enum
  deadline: '2024-12-31T23:59:59.000Z',
  userId: 'user123'
}));
```

---

## 📊 State Structure Example

```typescript
{
  tasks: [
    {
      id: "1234567890",
      title: "Complete project",
      description: "Finish the React Native app",
      dateTimeCreated: "2024-03-09T10:00:00.000Z",
      deadline: "2024-12-31T23:59:59.000Z",
      priority: "High",
      completed: false,
      userId: "user123"
    },
    {
      id: "1234567891",
      title: "Review code",
      description: "Review pull requests",
      dateTimeCreated: "2024-03-09T11:00:00.000Z",
      deadline: "2024-03-15T17:00:00.000Z",
      priority: "Medium",
      completed: true,
      userId: "user123"
    }
  ],
  loading: false,
  error: null
}
```

---

## 🔍 Accessing Specific Tasks

### Filter by Priority
```typescript
const highPriorityTasks = tasks.filter(task => task.priority === Priority.HIGH);
```

### Filter by Completion
```typescript
const completedTasks = tasks.filter(task => task.completed);
const incompleteTasks = tasks.filter(task => !task.completed);
```

### Sort by Deadline
```typescript
const sortedTasks = [...tasks].sort((a, b) => 
  new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
);
```

### Find by ID
```typescript
const task = tasks.find(t => t.id === '1234567890');
```

---

## ✅ Checklist

- [x] Task interface with all required fields
- [x] Priority enum (Low | Medium | High)
- [x] CreateTaskInput interface
- [x] UpdateTaskInput interface
- [x] TaskState interface
- [x] addTask() function
- [x] deleteTask() function
- [x] toggleComplete() function
- [x] updateTask() function
- [x] Full TypeScript typing
- [x] Redux Toolkit integration
- [x] No TypeScript errors

---

## 🚀 Ready to Use

The Task model and Redux state management are fully implemented and ready to use in your app!

All functions are properly typed with TypeScript interfaces, ensuring type safety throughout your application.
