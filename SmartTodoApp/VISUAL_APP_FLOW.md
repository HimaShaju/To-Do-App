# Smart Todo App - Visual Flow Diagram

## 🎯 Complete Application Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      APP LAUNCH                              │
└─────────────────────────────────────────────────────────────┘
                            ↓
                    Check Authentication
                            ↓
              ┌─────────────┴─────────────┐
              ↓                           ↓
        NOT AUTHENTICATED           AUTHENTICATED
              ↓                           ↓
    ┌─────────────────┐         ┌─────────────────┐
    │  LoginScreen    │         │   HomeScreen    │
    │                 │         │                 │
    │ • Email         │         │ • Task List     │
    │ • Password      │         │ • Search        │
    │ • Login Button  │         │ • Filter        │
    │ • Register Link │         │ • Sort          │
    └─────────────────┘         │ • FAB Button    │
              ↓                 │ • Logout        │
    ┌─────────────────┐         └─────────────────┘
    │ RegisterScreen  │                 ↓
    │                 │         ┌───────┴───────┐
    │ • Email         │         ↓               ↓
    │ • Password      │    Tap FAB         Tap Task
    │ • Confirm Pass  │         ↓               ↓
    │ • Register Btn  │    ┌─────────────────┐
    │ • Login Link    │    │ AddTaskScreen   │
    └─────────────────┘    │                 │
              ↓            │ • Title         │
        Success Login      │ • Description   │
              ↓            │ • Priority      │
    ┌─────────────────┐    │ • Date/Time     │
    │   HomeScreen    │    │ • Add/Update    │
    └─────────────────┘    └─────────────────┘
                                    ↓
                            Save to Redux
                                    ↓
                            Back to HomeScreen
```

---

## 📱 Screen Details

### LoginScreen
```
┌──────────────────────────────────┐
│         Welcome Back             │
│      Sign in to continue         │
│                                  │
│  ┌────────────────────────────┐ │
│  │ 📧 Email                   │ │
│  │ [email input]              │ │
│  │                            │ │
│  │ 🔒 Password                │ │
│  │ [password input] 👁        │ │
│  │                            │ │
│  │   [    Login    ]          │ │
│  └────────────────────────────┘ │
│                                  │
│  Don't have an account?          │
│         [Register]               │
└──────────────────────────────────┘
```

### RegisterScreen
```
┌──────────────────────────────────┐
│       Create Account             │
│     Sign up to get started       │
│                                  │
│  ┌────────────────────────────┐ │
│  │ 📧 Email                   │ │
│  │ [email input]              │ │
│  │                            │ │
│  │ 🔒 Password                │ │
│  │ [password input] 👁        │ │
│  │                            │ │
│  │ ✓ Confirm Password         │ │
│  │ [password input] 👁        │ │
│  │                            │ │
│  │   [   Register   ]         │ │
│  └────────────────────────────┘ │
│                                  │
│  Already have an account?        │
│          [Login]                 │
└──────────────────────────────────┘
```

### HomeScreen
```
┌──────────────────────────────────┐
│  Smart Todo            [Logout]  │
├──────────────────────────────────┤
│  My Tasks                        │
│  5 tasks                         │
│                                  │
│  [🔍 Search tasks...]            │
│                                  │
│  [All] [Active] [Completed]      │
│  Sort by: [Deadline] [Priority]  │
│                                  │
│  ┌────────────────────────────┐ │
│  │ ☐ Complete project      🗑 │ │
│  │   Finish all features      │ │
│  │   [HIGH] Today             │ │
│  └────────────────────────────┘ │
│                                  │
│  ┌────────────────────────────┐ │
│  │ ☑ Review code           🗑 │ │
│  │   Check pull requests      │ │
│  │   [MEDIUM] Yesterday       │ │
│  └────────────────────────────┘ │
│                                  │
│                          [  +  ] │
└──────────────────────────────────┘
```

### AddTaskScreen
```
┌──────────────────────────────────┐
│  ← Add Task                      │
├──────────────────────────────────┤
│  📝 Title *                      │
│  [text input]                    │
│                                  │
│  📄 Description                  │
│  [multiline input]               │
│  [                    ]          │
│                                  │
│  ┌────────────────────────────┐ │
│  │ Priority                   │ │
│  │ [Low] [Medium] [High]      │ │
│  └────────────────────────────┘ │
│                                  │
│  ┌────────────────────────────┐ │
│  │ Deadline                   │ │
│  │ [Tomorrow][1 Week][1 Month]│ │
│  │                            │ │
│  │ 📅 Date: 2024-03-09        │ │
│  │ 🕐 Time: 14:30             │ │
│  │                            │ │
│  │ Preview: Mar 09, 2024      │ │
│  │          at 2:30 PM        │ │
│  └────────────────────────────┘ │
│                                  │
│  [      Add Task      ]          │
└──────────────────────────────────┘
```

---

## 🔄 Task Item States

### Normal Task
```
┌────────────────────────────────┐
│ ☐ Complete project          🗑 │
│   Finish all features          │
│   [HIGH] Today                 │
└────────────────────────────────┘
```

### Completed Task (Faded, Strikethrough)
```
┌────────────────────────────────┐
│ ☑ Complete project          🗑 │
│   Finish all features          │
│   [HIGH] Today                 │
└────────────────────────────────┘
(60% opacity, grayed background)
```

### Overdue Task (Red Deadline)
```
┌────────────────────────────────┐
│ ☐ Complete project          🗑 │
│   Finish all features          │
│   [HIGH] 3 days ago (RED)      │
└────────────────────────────────┘
```

---

## 🎯 User Interactions

### Task Actions
```
TaskItem
    ├─ Tap Checkbox → Toggle Complete
    ├─ Tap Delete Icon → Delete Task
    └─ Tap Card → Edit Task
```

### HomeScreen Actions
```
HomeScreen
    ├─ Type in Search → Filter Tasks
    ├─ Tap Filter Chip → Show All/Active/Completed
    ├─ Tap Sort Chip → Sort by Deadline/Priority
    ├─ Tap FAB → Navigate to AddTaskScreen
    └─ Tap Logout → Sign Out
```

### AddTaskScreen Actions
```
AddTaskScreen
    ├─ Fill Form Fields
    ├─ Tap Quick Deadline → Auto-fill Date/Time
    ├─ Tap Priority → Select Priority Level
    ├─ Tap Add Task → Create Task & Go Back
    └─ Tap Cancel → Go Back (edit mode)
```

---

## 📊 Data Flow Diagram

```
┌─────────────┐
│   User      │
└──────┬──────┘
       │ Interacts
       ↓
┌─────────────┐
│  Component  │
└──────┬──────┘
       │ Dispatches Action
       ↓
┌─────────────┐
│   Redux     │
│   Store     │
└──────┬──────┘
       │ Updates State
       ↓
┌─────────────┐
│  Component  │
│  Re-renders │
└─────────────┘
```

### Example: Mark Task Complete
```
User taps checkbox
    ↓
TaskItem.onToggleComplete(taskId)
    ↓
HomeScreen.handleToggleComplete(taskId)
    ↓
dispatch(toggleComplete(taskId))
    ↓
Redux Store updates task.completed
    ↓
HomeScreen re-renders with new state
    ↓
TaskItem shows completed style
```

---

## 🎨 Visual States

### Priority Colors
```
[HIGH]   → Red background    (#FFCDD2)
[MEDIUM] → Yellow background (#FFF9C4)
[LOW]    → Green background  (#C8E6C9)
```

### Task States
```
Normal    → White background, full opacity
Completed → Gray background, 60% opacity, strikethrough
Overdue   → Red deadline text, bold
```

### Button States
```
Enabled  → Full color, clickable
Disabled → Gray, not clickable
Loading  → Spinner, not clickable
```

---

## 🔐 Authentication Flow

```
App Launch
    ↓
Check Firebase Auth State
    ↓
┌───────────┴───────────┐
↓                       ↓
No User              Has User
↓                       ↓
Show LoginScreen    Show HomeScreen
↓                       ↓
User Logs In        User Uses App
↓                       ↓
Firebase Auth       User Logs Out
↓                       ↓
Set User in Redux   Clear User
↓                       ↓
Navigate to Home    Back to Login
```

---

## 📱 Navigation Stack

```
NavigationContainer
    ├─ AuthNavigator (not authenticated)
    │   ├─ LoginScreen
    │   └─ RegisterScreen
    │
    └─ Stack Navigator (authenticated)
        ├─ HomeScreen
        └─ AddTaskScreen
```

---

## ✅ Complete Feature Map

```
Smart Todo App
├─ Authentication
│   ├─ Login
│   ├─ Register
│   └─ Logout
│
├─ Task Management
│   ├─ Create Task
│   ├─ Edit Task
│   ├─ Delete Task
│   └─ Toggle Complete
│
├─ Task Display
│   ├─ List View (FlatList)
│   ├─ Search
│   ├─ Filter (All/Active/Completed)
│   └─ Sort (Deadline/Priority)
│
├─ Task Details
│   ├─ Title
│   ├─ Description
│   ├─ Priority (Low/Medium/High)
│   ├─ Deadline (Date + Time)
│   └─ Completion Status
│
└─ UI Components
    ├─ TaskItem (reusable)
    ├─ PriorityBadge (reusable)
    ├─ Forms (TextInput, Button)
    └─ Navigation (Stack, FAB)
```

---

## 🚀 Ready to Launch!

All screens, components, and features are implemented and working perfectly. The app is production-ready!
