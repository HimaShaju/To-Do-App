# SmartTodoApp - Folder Structure

## Complete Project Structure

```
SmartTodoApp/
├── android/                          # Android native code
├── ios/                              # iOS native code
├── src/
│   ├── components/                   # Reusable UI components
│   │   ├── TaskItem.tsx             # Individual task list item
│   │   └── PriorityBadge.tsx        # Priority indicator badge
│   │
│   ├── screens/                      # Screen components
│   │   ├── LoginScreen.tsx          # User login screen
│   │   ├── RegisterScreen.tsx       # User registration screen
│   │   ├── HomeScreen.tsx           # Main task list screen
│   │   └── AddTaskScreen.tsx        # Add/Edit task screen
│   │
│   ├── navigation/                   # Navigation configuration
│   │   ├── AppNavigator.tsx         # Main app navigation
│   │   └── AuthNavigator.tsx        # Authentication navigation
│   │
│   ├── store/                        # Redux state management
│   │   ├── index.ts                 # Store configuration
│   │   ├── hooks.ts                 # Typed Redux hooks
│   │   ├── authSlice.ts             # Authentication state
│   │   └── taskSlice.ts             # Task management state
│   │
│   ├── services/                     # External services
│   │   └── firebaseConfig.ts        # Firebase configuration & auth
│   │
│   ├── models/                       # TypeScript type definitions
│   │   └── Task.ts                  # Task model and interfaces
│   │
│   ├── utils/                        # Utility functions
│   │   ├── prioritySort.ts          # Priority sorting utilities
│   │   └── deadlineSort.ts          # Deadline sorting utilities
│   │
│   └── theme/                        # Theme configuration
│       └── colors.ts                # Color palette
│
├── App.tsx                           # Root component
├── index.js                          # Entry point
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── babel.config.js                   # Babel config
├── .eslintrc.js                      # ESLint config
└── .prettierrc.js                    # Prettier config
```

## File Descriptions

### Components (`src/components/`)
- **TaskItem.tsx**: Displays individual task with checkbox, title, description, priority badge, deadline, and delete button
- **PriorityBadge.tsx**: Colored badge showing task priority (Low/Medium/High)

### Screens (`src/screens/`)
- **LoginScreen.tsx**: Email/password login with validation and error handling
- **RegisterScreen.tsx**: User registration with password confirmation
- **HomeScreen.tsx**: Main screen showing task list with search, filter, and sort options
- **AddTaskScreen.tsx**: Form for creating new tasks or editing existing ones

### Navigation (`src/navigation/`)
- **AppNavigator.tsx**: Main navigation with auth state management and conditional rendering
- **AuthNavigator.tsx**: Authentication flow navigation (Login/Register)

### Store (`src/store/`)
- **index.ts**: Redux store configuration with auth and task reducers
- **hooks.ts**: Typed `useAppDispatch` and `useAppSelector` hooks
- **authSlice.ts**: Authentication state with async thunks for sign in/up/out
- **taskSlice.ts**: Task management with CRUD operations

### Services (`src/services/`)
- **firebaseConfig.ts**: Firebase authentication service with error handling

### Models (`src/models/`)
- **Task.ts**: Task interface, Priority enum, and related types

### Utils (`src/utils/`)
- **prioritySort.ts**: Functions for sorting and filtering tasks by priority
- **deadlineSort.ts**: Functions for sorting tasks by deadline, checking overdue status

### Theme (`src/theme/`)
- **colors.ts**: Centralized color palette for consistent theming

## Key Features by File

### TaskItem Component
- Checkbox for completion toggle
- Priority badge display
- Deadline with overdue indicator
- Delete functionality
- Tap to edit

### HomeScreen
- Search functionality
- Filter by status (All/Active/Completed)
- Sort by deadline or priority
- Empty state message
- Floating action button for new tasks

### AddTaskScreen
- Title and description inputs
- Priority selection (segmented buttons)
- Deadline input
- Edit mode support
- Form validation

### Authentication Screens
- Email/password validation
- Loading states
- Error handling with Snackbar
- Password visibility toggle
- Navigation between login/register

### State Management
- Typed Redux with TypeScript
- Async thunks for Firebase operations
- Optimistic UI updates
- Error state management

## TypeScript Types

All files use proper TypeScript types:
- Interface definitions in models
- Typed navigation props
- Typed Redux hooks
- Typed component props
- Enum for Priority levels

## Scalability Features

1. **Modular Structure**: Each feature in its own directory
2. **Reusable Components**: Shared UI components
3. **Centralized State**: Redux for predictable state management
4. **Type Safety**: Full TypeScript coverage
5. **Utility Functions**: Reusable business logic
6. **Theme System**: Centralized styling
7. **Service Layer**: Abstracted external dependencies

## Adding New Features

To add a new feature:
1. Create screen in `src/screens/`
2. Add route to `AppNavigator.tsx`
3. Create slice in `src/store/` if needed
4. Add reusable components to `src/components/`
5. Add utilities to `src/utils/` if needed
6. Update types in `src/models/`
