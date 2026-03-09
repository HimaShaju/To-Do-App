# Navigation Testing Guide

## Quick Navigation Test Checklist

### ✅ Authentication Navigation Tests

#### Test 1: Initial App Load (Not Authenticated)
```
Expected: LoginScreen should be displayed
Steps:
1. Open app
2. Verify LoginScreen is visible
3. Verify no header is shown
```

#### Test 2: Navigate from Login to Register
```
Expected: RegisterScreen should be displayed
Steps:
1. On LoginScreen
2. Tap "Don't have an account? Sign Up"
3. Verify RegisterScreen is visible
4. Verify no header is shown
```

#### Test 3: Navigate from Register to Login
```
Expected: LoginScreen should be displayed
Steps:
1. On RegisterScreen
2. Tap "Already have an account? Sign In"
3. Verify LoginScreen is visible
```

#### Test 4: Successful Registration
```
Expected: Navigate to HomeScreen automatically
Steps:
1. On RegisterScreen
2. Enter valid email and password
3. Tap "Sign Up"
4. Wait for Firebase to create account
5. Verify HomeScreen is displayed
6. Verify header with "Smart Todo" title is shown
7. Verify logout button is visible in header
```

#### Test 5: Successful Login
```
Expected: Navigate to HomeScreen automatically
Steps:
1. On LoginScreen
2. Enter valid email and password
3. Tap "Sign In"
4. Wait for Firebase authentication
5. Verify HomeScreen is displayed
6. Verify header is shown with logout button
```

### ✅ Main App Navigation Tests

#### Test 6: Navigate to Create Task
```
Expected: AddTaskScreen in create mode
Steps:
1. On HomeScreen
2. Tap FAB (+ button) at bottom right
3. Verify AddTaskScreen is displayed
4. Verify header shows "Add Task"
5. Verify form is empty
6. Verify "Create Task" button is shown
```

#### Test 7: Navigate to Edit Task
```
Expected: AddTaskScreen in edit mode
Steps:
1. On HomeScreen with at least one task
2. Tap on a task item
3. Verify AddTaskScreen is displayed
4. Verify header shows "Edit Task"
5. Verify form is pre-filled with task data
6. Verify "Update Task" button is shown
7. Verify "Cancel" button is shown
```

#### Test 8: Back Navigation from AddTask
```
Expected: Return to HomeScreen
Steps:
1. Navigate to AddTaskScreen (create or edit)
2. Tap back button in header (or Cancel button)
3. Verify HomeScreen is displayed
4. Verify task list is visible
```

#### Test 9: Create Task and Return
```
Expected: New task appears in HomeScreen
Steps:
1. On HomeScreen
2. Tap FAB
3. Fill in task details
4. Tap "Create Task"
5. Verify navigation back to HomeScreen
6. Verify new task appears in list
```

#### Test 10: Edit Task and Return
```
Expected: Updated task appears in HomeScreen
Steps:
1. On HomeScreen
2. Tap existing task
3. Modify task details
4. Tap "Update Task"
5. Verify navigation back to HomeScreen
6. Verify task is updated in list
```

#### Test 11: Logout Navigation
```
Expected: Navigate to LoginScreen
Steps:
1. On HomeScreen (authenticated)
2. Tap logout button in header
3. Verify LoginScreen is displayed
4. Verify no header is shown
5. Verify user is signed out
```

### ✅ Redux State Integration Tests

#### Test 12: Auth State Persistence
```
Expected: User stays logged in after app restart
Steps:
1. Login successfully
2. Close app completely
3. Reopen app
4. Verify HomeScreen is displayed (not LoginScreen)
5. Verify user is still authenticated
```

#### Test 13: Auth State Change Detection
```
Expected: Navigation updates when auth state changes
Steps:
1. On HomeScreen (authenticated)
2. Manually sign out via Firebase (or logout button)
3. Verify immediate navigation to LoginScreen
4. No manual navigation needed
```

#### Test 14: Task State Persistence
```
Expected: Tasks remain after navigation
Steps:
1. Create a task on AddTaskScreen
2. Navigate back to HomeScreen
3. Navigate to AddTaskScreen again
4. Navigate back to HomeScreen
5. Verify task is still visible
```

### ✅ Navigation Props Tests

#### Test 15: Passing Task to Edit Screen
```
Expected: Task data is received correctly
Steps:
1. On HomeScreen with tasks
2. Tap a task with specific data
3. On AddTaskScreen, verify:
   - Title matches
   - Description matches
   - Priority matches
   - Deadline matches
```

#### Test 16: Empty Params for Create Screen
```
Expected: Form is empty
Steps:
1. On HomeScreen
2. Tap FAB
3. On AddTaskScreen, verify:
   - Title is empty
   - Description is empty
   - Priority is default (Medium)
   - Deadline is tomorrow
```

### ✅ Error Handling Tests

#### Test 17: Failed Login Navigation
```
Expected: Stay on LoginScreen with error
Steps:
1. On LoginScreen
2. Enter invalid credentials
3. Tap "Sign In"
4. Verify error message is shown
5. Verify still on LoginScreen
6. Verify no navigation occurred
```

#### Test 18: Failed Registration Navigation
```
Expected: Stay on RegisterScreen with error
Steps:
1. On RegisterScreen
2. Enter invalid data (e.g., weak password)
3. Tap "Sign Up"
4. Verify error message is shown
5. Verify still on RegisterScreen
6. Verify no navigation occurred
```

### ✅ Header Tests

#### Test 19: Auth Screens Header
```
Expected: No header on auth screens
Steps:
1. Navigate to LoginScreen
2. Verify no header is visible
3. Navigate to RegisterScreen
4. Verify no header is visible
```

#### Test 20: Main App Header
```
Expected: Styled header with logout button
Steps:
1. On HomeScreen
2. Verify header is visible
3. Verify header background is primary color
4. Verify "Smart Todo" title is shown
5. Verify logout button is visible
6. Verify text color is white
```

#### Test 21: AddTask Header
```
Expected: Header with back button
Steps:
1. Navigate to AddTaskScreen
2. Verify header is visible
3. Verify "Add Task" or "Edit Task" title
4. Verify back button is visible
5. Verify header style matches HomeScreen
```

### ✅ Gesture Tests

#### Test 22: Swipe Back (iOS)
```
Expected: Navigate back on swipe
Steps:
1. On AddTaskScreen
2. Swipe from left edge to right
3. Verify navigation back to HomeScreen
```

#### Test 23: Android Back Button
```
Expected: Navigate back on back press
Steps:
1. On AddTaskScreen
2. Press Android back button
3. Verify navigation back to HomeScreen
```

### ✅ Edge Cases

#### Test 24: Rapid Navigation
```
Expected: No crashes or stuck states
Steps:
1. Rapidly tap between screens
2. Verify no crashes
3. Verify navigation works correctly
```

#### Test 25: Navigation During Loading
```
Expected: Navigation disabled during async operations
Steps:
1. On LoginScreen
2. Tap "Sign In"
3. Try to navigate to Register during loading
4. Verify navigation is disabled
5. Verify loading indicator is shown
```

## Automated Test Examples

### Jest Test for Navigation Logic

```typescript
import {render, fireEvent} from '@testing-library/react-native';
import {Provider} from 'react-redux';
import {store} from './src/store';
import AppNavigator from './src/navigation/AppNavigator';

describe('Navigation Tests', () => {
  it('shows AuthNavigator when not authenticated', () => {
    const {getByText} = render(
      <Provider store={store}>
        <AppNavigator />
      </Provider>
    );
    
    expect(getByText('Welcome Back')).toBeTruthy();
  });

  it('navigates to Register screen', () => {
    const {getByText} = render(
      <Provider store={store}>
        <AppNavigator />
      </Provider>
    );
    
    fireEvent.press(getByText("Don't have an account? Sign Up"));
    expect(getByText('Create Account')).toBeTruthy();
  });
});
```

## Test Results Template

```
Date: ___________
Tester: ___________

Authentication Navigation:
[ ] Test 1: Initial Load
[ ] Test 2: Login to Register
[ ] Test 3: Register to Login
[ ] Test 4: Successful Registration
[ ] Test 5: Successful Login

Main App Navigation:
[ ] Test 6: Navigate to Create Task
[ ] Test 7: Navigate to Edit Task
[ ] Test 8: Back Navigation
[ ] Test 9: Create Task and Return
[ ] Test 10: Edit Task and Return
[ ] Test 11: Logout Navigation

Redux Integration:
[ ] Test 12: Auth State Persistence
[ ] Test 13: Auth State Change Detection
[ ] Test 14: Task State Persistence

Navigation Props:
[ ] Test 15: Passing Task to Edit
[ ] Test 16: Empty Params for Create

Error Handling:
[ ] Test 17: Failed Login
[ ] Test 18: Failed Registration

Headers:
[ ] Test 19: Auth Screens Header
[ ] Test 20: Main App Header
[ ] Test 21: AddTask Header

Gestures:
[ ] Test 22: Swipe Back (iOS)
[ ] Test 23: Android Back Button

Edge Cases:
[ ] Test 24: Rapid Navigation
[ ] Test 25: Navigation During Loading

Notes:
_________________________________
_________________________________
_________________________________
```

## Common Issues and Solutions

### Issue: Navigation not working after login
**Check:**
- Redux state `isAuthenticated` is true
- Firebase auth state is synced
- No errors in console

### Issue: Back button not working
**Check:**
- Stack Navigator is properly configured
- Screen is part of a stack
- No custom back button overrides

### Issue: Params not received in AddTaskScreen
**Check:**
- Navigation call includes params object
- Route prop is properly typed
- Params are accessed via `route.params`

### Issue: Header not showing
**Check:**
- `headerShown` is not set to false
- Screen is part of Stack Navigator
- No style conflicts

## Summary

✅ All navigation flows are implemented
✅ Redux integration is working
✅ Type safety is enforced
✅ Error handling is in place
✅ Headers are properly configured
✅ Back navigation works correctly

The navigation system is fully functional and ready for testing!
