# Navigation Flow Diagram

## Complete Navigation Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                          App.tsx                                 │
│                     (Root Component)                             │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              Redux Provider (store)                     │    │
│  │  ┌──────────────────────────────────────────────────┐  │    │
│  │  │         PaperProvider (UI Theme)                  │  │    │
│  │  │  ┌────────────────────────────────────────────┐  │  │    │
│  │  │  │  GestureHandlerRootView                     │  │    │
│  │  │  │  ┌──────────────────────────────────────┐  │  │  │    │
│  │  │  │  │      AppNavigator                     │  │  │  │    │
│  │  │  │  │  (Main Navigation Logic)              │  │  │  │    │
│  │  │  │  └──────────────────────────────────────┘  │  │  │    │
│  │  │  └────────────────────────────────────────────┘  │  │    │
│  │  └──────────────────────────────────────────────────┘  │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                    Check isAuthenticated
                              ↓
                ┌─────────────┴─────────────┐
                ↓                           ↓
         [NOT AUTHENTICATED]         [AUTHENTICATED]
                ↓                           ↓
        ┌───────────────┐           ┌──────────────┐
        │ AuthNavigator │           │ Main Stack   │
        └───────────────┘           └──────────────┘
```

## Authentication Flow (Not Authenticated)

```
┌─────────────────────────────────────────────────────────────┐
│                      AuthNavigator                           │
│                  (Native Stack Navigator)                    │
│                    headerShown: false                        │
└─────────────────────────────────────────────────────────────┘
                              ↓
                    ┌─────────┴─────────┐
                    ↓                   ↓
            ┌──────────────┐    ┌──────────────┐
            │ LoginScreen  │    │RegisterScreen│
            │   (Initial)  │    │              │
            └──────────────┘    └──────────────┘
                    ↓                   ↓
                    │                   │
                    └─────────┬─────────┘
                              ↓
                    User Signs In/Up Successfully
                              ↓
                    dispatch(signIn/signUp)
                              ↓
                    Redux: isAuthenticated = true
                              ↓
                    AppNavigator Re-renders
                              ↓
                    Shows Main Stack Navigator
```

### LoginScreen Actions

```
LoginScreen
    │
    ├─→ Enter Email & Password
    │
    ├─→ Press "Sign In" Button
    │   └─→ dispatch(signIn({email, password}))
    │       ├─→ Success: isAuthenticated = true → Navigate to HomeScreen
    │       └─→ Error: Show error message (Snackbar)
    │
    └─→ Press "Don't have an account? Sign Up"
        └─→ navigation.navigate('Register')
```

### RegisterScreen Actions

```
RegisterScreen
    │
    ├─→ Enter Email, Password, Confirm Password
    │
    ├─→ Press "Sign Up" Button
    │   └─→ Validate inputs (passwords match, length, etc.)
    │       └─→ dispatch(signUp({email, password}))
    │           ├─→ Success: isAuthenticated = true → Navigate to HomeScreen
    │           └─→ Error: Show error message (Snackbar)
    │
    └─→ Press "Already have an account? Sign In"
        └─→ navigation.navigate('Login')
```

## Main App Flow (Authenticated)

```
┌─────────────────────────────────────────────────────────────┐
│                   Main Stack Navigator                       │
│                (Native Stack Navigator)                      │
│              headerStyle: primary color                      │
└─────────────────────────────────────────────────────────────┘
                              ↓
                    ┌─────────┴─────────┐
                    ↓                   ↓
            ┌──────────────┐    ┌──────────────┐
            │  HomeScreen  │    │AddTaskScreen │
            │   (Initial)  │    │              │
            │              │    │ Create/Edit  │
            └──────────────┘    └──────────────┘
                    ↓                   ↑
                    │                   │
                    └───────────────────┘
                    navigation.navigate()
```

### HomeScreen Actions

```
HomeScreen
    │
    ├─→ View Task List
    │   ├─→ Search Tasks (Searchbar)
    │   ├─→ Filter Tasks (All/Active/Completed)
    │   └─→ Sort Tasks (Deadline/Priority)
    │
    ├─→ Press Task Item
    │   └─→ navigation.navigate('AddTask', {task})
    │       └─→ Opens AddTaskScreen in EDIT mode
    │
    ├─→ Press FAB (+ Button)
    │   └─→ navigation.navigate('AddTask', {})
    │       └─→ Opens AddTaskScreen in CREATE mode
    │
    ├─→ Toggle Task Completion (Checkbox)
    │   └─→ dispatch(toggleTaskComplete(taskId))
    │
    ├─→ Delete Task (Delete Button)
    │   └─→ dispatch(deleteTask(taskId))
    │
    └─→ Press Logout Button (Header)
        └─→ dispatch(signOut())
            └─→ isAuthenticated = false
                └─→ Navigate to LoginScreen
```

### AddTaskScreen Actions

```
AddTaskScreen
    │
    ├─→ CREATE MODE (no task param)
    │   ├─→ Enter Title (required)
    │   ├─→ Enter Description (optional)
    │   ├─→ Select Priority (Low/Medium/High)
    │   ├─→ Enter Deadline (YYYY-MM-DD)
    │   └─→ Press "Create Task"
    │       └─→ dispatch(addTask({...}))
    │           └─→ navigation.goBack() → HomeScreen
    │
    └─→ EDIT MODE (task param provided)
        ├─→ Pre-filled with task data
        ├─→ Modify fields
        ├─→ Press "Update Task"
        │   └─→ dispatch(updateTask({...}))
        │       └─→ navigation.goBack() → HomeScreen
        │
        └─→ Press "Cancel"
            └─→ navigation.goBack() → HomeScreen
```

## Redux State Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      Redux Store                             │
│                                                              │
│  ┌────────────────────┐      ┌────────────────────┐        │
│  │    Auth Slice      │      │    Task Slice      │        │
│  │                    │      │                    │        │
│  │  - user            │      │  - tasks[]         │        │
│  │  - isAuthenticated │      │  - loading         │        │
│  │  - loading         │      │  - error           │        │
│  │  - error           │      │                    │        │
│  └────────────────────┘      └────────────────────┘        │
└─────────────────────────────────────────────────────────────┘
                    ↓                       ↓
            ┌───────────────┐      ┌───────────────┐
            │ AppNavigator  │      │  Screens      │
            │ (reads state) │      │ (read/write)  │
            └───────────────┘      └───────────────┘
```

## Firebase Auth Integration

```
┌─────────────────────────────────────────────────────────────┐
│                    Firebase Auth                             │
└─────────────────────────────────────────────────────────────┘
                              ↓
                    onAuthStateChanged()
                              ↓
                    ┌─────────┴─────────┐
                    ↓                   ↓
              User Signs In        User Signs Out
                    ↓                   ↓
            dispatch(setUser(user))  dispatch(setUser(null))
                    ↓                   ↓
        isAuthenticated = true   isAuthenticated = false
                    ↓                   ↓
            Show Main Stack      Show AuthNavigator
```

## Complete User Journey

### First Time User

```
1. App Opens
   ↓
2. isAuthenticated = false
   ↓
3. Show LoginScreen
   ↓
4. User clicks "Sign Up"
   ↓
5. Navigate to RegisterScreen
   ↓
6. User enters email/password
   ↓
7. User clicks "Sign Up"
   ↓
8. Firebase creates account
   ↓
9. Redux: isAuthenticated = true
   ↓
10. AppNavigator re-renders
   ↓
11. Show HomeScreen (empty task list)
   ↓
12. User clicks FAB (+)
   ↓
13. Navigate to AddTaskScreen
   ↓
14. User creates first task
   ↓
15. Navigate back to HomeScreen
   ↓
16. Task appears in list
```

### Returning User

```
1. App Opens
   ↓
2. Firebase checks auth state
   ↓
3. User still logged in
   ↓
4. dispatch(setUser(user))
   ↓
5. isAuthenticated = true
   ↓
6. Show HomeScreen with tasks
   ↓
7. User interacts with tasks
   ↓
8. User clicks Logout
   ↓
9. dispatch(signOut())
   ↓
10. Firebase signs out
   ↓
11. isAuthenticated = false
   ↓
12. Show LoginScreen
```

## Navigation State Machine

```
┌─────────────────────────────────────────────────────────────┐
│                    Navigation States                         │
└─────────────────────────────────────────────────────────────┘

State: UNAUTHENTICATED
├─ Current: LoginScreen
├─ Can Navigate To: RegisterScreen
└─ Transition: signIn/signUp → AUTHENTICATED

State: AUTHENTICATED
├─ Current: HomeScreen
├─ Can Navigate To: AddTaskScreen
└─ Transition: signOut → UNAUTHENTICATED

State: CREATING_TASK
├─ Current: AddTaskScreen (create mode)
├─ Can Navigate To: HomeScreen (back)
└─ Action: Create task → HomeScreen

State: EDITING_TASK
├─ Current: AddTaskScreen (edit mode)
├─ Can Navigate To: HomeScreen (back)
└─ Action: Update task → HomeScreen
```

## Screen Hierarchy

```
App (Root)
│
└─ AppNavigator (Conditional Router)
    │
    ├─ [NOT AUTHENTICATED]
    │  └─ NavigationContainer
    │     └─ AuthNavigator (Stack)
    │        ├─ LoginScreen
    │        └─ RegisterScreen
    │
    └─ [AUTHENTICATED]
       └─ NavigationContainer
          └─ Stack Navigator
             ├─ HomeScreen
             │  └─ Header with Logout button
             └─ AddTaskScreen
                └─ Header with back button
```

## Navigation Props Flow

```
AppNavigator
    ↓ (provides navigation)
HomeScreen
    ↓ (receives navigation prop)
    navigation.navigate('AddTask', {task})
    ↓ (passes params)
AddTaskScreen
    ↓ (receives navigation + route props)
    route.params.task (optional)
    navigation.goBack()
    ↓ (returns to)
HomeScreen
```

## Summary

✅ **Two Navigation Stacks:**
   - AuthNavigator (Login, Register)
   - Main Stack (Home, AddTask)

✅ **Conditional Rendering:**
   - Based on Redux `isAuthenticated` state

✅ **Firebase Integration:**
   - Auth state listener syncs with Redux

✅ **Type-Safe Navigation:**
   - TypeScript param lists for all routes

✅ **Seamless Transitions:**
   - Automatic navigation on auth state change

✅ **User-Friendly:**
   - Back navigation
   - Header customization
   - Logout functionality
