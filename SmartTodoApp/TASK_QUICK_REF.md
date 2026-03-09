# Task Model & Redux - Quick Reference

## 📋 Task Fields

```typescript
{
  id: string;              // Unique ID
  title: string;           // Task title
  description: string;     // Task description
  dateTimeCreated: string; // ISO timestamp
  deadline: string;        // ISO timestamp
  priority: Priority;      // Low | Medium | High
  completed: boolean;      // true/false
  userId: string;          // Owner ID
}
```

## 🎯 Priority Enum

```typescript
Priority.LOW     // "Low"
Priority.MEDIUM  // "Medium"
Priority.HIGH    // "High"
```

## 🔄 Redux Actions

### addTask()
```typescript
dispatch(addTask({
  title: 'Task title',
  description: 'Task description',
  priority: Priority.HIGH,
  deadline: '2024-12-31T23:59:59.000Z',
  userId: 'user123'
}));
```

### deleteTask()
```typescript
dispatch(deleteTask('taskId'));
```

### toggleComplete()
```typescript
dispatch(toggleComplete('taskId'));
```

### updateTask()
```typescript
dispatch(updateTask({
  id: 'taskId',
  title: 'New title',
  priority: Priority.HIGH
}));
```

## 📦 Import Statements

```typescript
// Hooks
import { useAppDispatch, useAppSelector } from '../store/hooks';

// Actions
import { addTask, deleteTask, toggleComplete, updateTask } from '../store/taskSlice';

// Types
import { Task, Priority } from '../models/Task';
```

## 🎨 Access State

```typescript
const dispatch = useAppDispatch();
const { tasks, loading, error } = useAppSelector(state => state.tasks);
const userId = useAppSelector(state => state.auth.user?.uid || '');
```

## 🔍 Common Filters

```typescript
// High priority tasks
tasks.filter(t => t.priority === Priority.HIGH)

// Completed tasks
tasks.filter(t => t.completed)

// Incomplete tasks
tasks.filter(t => !t.completed)

// Sort by deadline
[...tasks].sort((a, b) => 
  new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
)
```
