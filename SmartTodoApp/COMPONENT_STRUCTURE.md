# Component Structure & Relationships

## 📦 Component Hierarchy

```
App
└─ AppNavigator
    ├─ AuthNavigator (if not authenticated)
    │   ├─ LoginScreen
    │   └─ RegisterScreen
    │
    └─ Stack Navigator (if authenticated)
        ├─ HomeScreen
        │   ├─ Header
        │   │   ├─ Title
        │   │   └─ Task Counter
        │   ├─ Searchbar
        │   ├─ Filter Chips (All/Active/Completed)
        │   ├─ Sort Chips (Deadline/Priority)
        │   ├─ FlatList
        │   │   └─ TaskItem (repeated)
        │   │       ├─ Checkbox
        │   │       ├─ Content
        │   │       │   ├─ Title
        │   │       │   ├─ Description
        │   │       │   └─ Meta
        │   │       │       ├─ PriorityBadge
        │   │       │       └─ Deadline
        │   │       └─ Delete Button
        │   └─ FAB Button
        │
        └─ AddTaskScreen
            ├─ Title Input
            ├─ Description Input
            ├─ Priority Card
            │   └─ SegmentedButtons
            ├─ Deadline Card
            │   ├─ Quick Buttons
            │   ├─ Date Input
            │   ├─ Time Input
            │   └─ Preview
            └─ Action Buttons
```

---

## 🎯 Component Responsibilities

### HomeScreen
**Purpose**: Display and manage task list

**Responsibilities**:
- Fetch tasks from Redux
- Filter tasks by user
- Apply search, filter, and sort
- Render task list with FlatList
- Handle task actions (toggle, delete, edit)
- Navigate to AddTaskScreen

**State**:
- searchQuery: string
- filter: 'all' | 'active' | 'completed'
- sortBy: 'deadline' | 'priority'

**Props**: navigation

---

### TaskItem
**Purpose**: Display individual task with actions

**Responsibilities**:
- Display task information
- Show completion status
- Handle checkbox toggle
- Handle delete action
- Handle edit navigation
- Apply visual styles for completed/overdue

**Props**:
```typescript
{
  task: Task,
  onToggleComplete: (id: string) => void,
  onDelete: (id: string) => void,
  onPress: (task: Task) => void
}
```

**State**: None (stateless component)

---

### PriorityBadge
**Purpose**: Display priority level with color coding

**Responsibilities**:
- Show priority text
- Apply color based on priority
- Support different sizes

**Props**:
```typescript
{
  priority: Priority,
  size?: 'small' | 'medium' | 'large'
}
```

**State**: None (stateless component)

---

### AddTaskScreen
**Purpose**: Create or edit tasks

**Responsibilities**:
- Collect task information
- Validate form inputs
- Create new task or update existing
- Dispatch Redux actions
- Navigate back to HomeScreen

**State**:
- title: string
- description: string
- priority: Priority
- deadlineDate: string
- deadlineTime: string
- validation errors

**Props**: navigation, route

---

### LoginScreen
**Purpose**: User authentication

**Responsibilities**:
- Collect email and password
- Validate inputs
- Dispatch login action
- Handle errors
- Navigate to RegisterScreen

**State**:
- email: string
- password: string
- validation errors

**Props**: navigation

---

### RegisterScreen
**Purpose**: User registration

**Responsibilities**:
- Collect email, password, confirm password
- Validate inputs
- Dispatch register action
- Handle errors
- Navigate to LoginScreen

**State**:
- email: string
- password: string
- confirmPassword: string
- validation errors

**Props**: navigation

---

## 🔄 Data Flow

### Task Creation Flow
```
AddTaskScreen
    ↓ (user fills form)
dispatch(addTask())
    ↓
Redux Store (taskSlice)
    ↓ (state updated)
HomeScreen (re-renders)
    ↓
FlatList (updates)
    ↓
TaskItem (new task appears)
```

### Task Completion Flow
```
TaskItem (checkbox tapped)
    ↓
onToggleComplete(taskId)
    ↓
HomeScreen handler
    ↓
dispatch(toggleComplete(taskId))
    ↓
Redux Store (taskSlice)
    ↓ (task.completed toggled)
TaskItem (re-renders with new style)
```

### Task Deletion Flow
```
TaskItem (delete icon tapped)
    ↓
onDelete(taskId)
    ↓
HomeScreen handler
    ↓
dispatch(deleteTask(taskId))
    ↓
Redux Store (taskSlice)
    ↓ (task removed from array)
FlatList (re-renders without task)
```

### Task Edit Flow
```
TaskItem (card tapped)
    ↓
onPress(task)
    ↓
HomeScreen handler
    ↓
navigation.navigate('AddTask', {task})
    ↓
AddTaskScreen (form pre-filled)
    ↓ (user edits)
dispatch(updateTask())
    ↓
Redux Store (taskSlice)
    ↓ (task updated)
navigation.goBack()
    ↓
HomeScreen (shows updated task)
```

---

## 📦 Reusable Components

### TaskItem
**Used in**: HomeScreen

**Reusable**: Yes

**Customizable**: Via props (handlers)

**Example**:
```typescript
<TaskItem
  task={task}
  onToggleComplete={handleToggle}
  onDelete={handleDelete}
  onPress={handlePress}
/>
```

---

### PriorityBadge
**Used in**: TaskItem, AddTaskScreen

**Reusable**: Yes

**Customizable**: Via props (size)

**Example**:
```typescript
<PriorityBadge priority={Priority.HIGH} size="small" />
```

---

## 🎨 Styling Architecture

### Theme Colors
```typescript
colors = {
  primary: '#6200EE',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  error: '#B00020',
  textPrimary: '#000000',
  textSecondary: '#666666',
  textHint: '#999999',
  priorityHigh: '#FFCDD2',
  priorityMedium: '#FFF9C4',
  priorityLow: '#C8E6C9',
  disabled: '#BDBDBD',
  onPrimary: '#FFFFFF',
}
```

### Component Styles
- **Cards**: White background, rounded corners, elevation
- **Inputs**: Outlined mode, icons, proper spacing
- **Buttons**: Contained or outlined, proper padding
- **Text**: Variants from react-native-paper

---

## 🔍 Utility Functions

### deadlineSort.ts
```typescript
sortByDeadline(tasks, ascending)
filterOverdueTasks(tasks)
filterUpcomingTasks(tasks, daysAhead)
filterTodayTasks(tasks)
isOverdue(deadline)
getDaysUntilDeadline(deadline)
formatDeadline(deadline)
```

### prioritySort.ts
```typescript
sortByPriority(tasks, ascending)
filterByPriority(tasks, priority)
groupByPriority(tasks)
```

---

## 📊 Redux State Structure

```typescript
{
  auth: {
    user: User | null,
    isAuthenticated: boolean,
    loading: boolean,
    error: string | null
  },
  tasks: {
    tasks: Task[],
    loading: boolean,
    error: string | null
  }
}
```

---

## 🚀 Component Communication

### Parent → Child (Props)
```typescript
HomeScreen → TaskItem
  - task data
  - event handlers

AddTaskScreen → PriorityBadge
  - priority value
  - size preference
```

### Child → Parent (Callbacks)
```typescript
TaskItem → HomeScreen
  - onToggleComplete(id)
  - onDelete(id)
  - onPress(task)
```

### Component → Redux (Dispatch)
```typescript
HomeScreen
  - dispatch(toggleComplete(id))
  - dispatch(deleteTask(id))

AddTaskScreen
  - dispatch(addTask(data))
  - dispatch(updateTask(data))

LoginScreen
  - dispatch(signIn(credentials))

RegisterScreen
  - dispatch(signUp(credentials))
```

### Redux → Component (Selector)
```typescript
const tasks = useAppSelector(state => state.tasks.tasks)
const user = useAppSelector(state => state.auth.user)
const loading = useAppSelector(state => state.tasks.loading)
```

---

## ✅ Component Checklist

- [x] HomeScreen - Task list display
- [x] TaskItem - Reusable task card
- [x] PriorityBadge - Reusable priority indicator
- [x] AddTaskScreen - Task creation/editing
- [x] LoginScreen - User authentication
- [x] RegisterScreen - User registration
- [x] AppNavigator - Navigation management
- [x] AuthNavigator - Auth flow management

All components are production-ready!
