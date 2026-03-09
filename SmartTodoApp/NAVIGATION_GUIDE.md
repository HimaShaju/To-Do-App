# Navigation Implementation Guide

## Overview

The SmartTodoApp uses React Navigation with Native Stack Navigator and implements conditional navigation based on authentication state stored in Redux.

## Navigation Architecture

```
Root (App.tsx)
│
├── Redux Provider
│   └── PaperProvider
│       └── GestureHandlerRootView
│           └── AppNavigator (Main Router)
│               │
│               ├── [NOT AUTHENTICATED]
│               │   └── AuthNavigator
│               │       ├── LoginScreen
│               │       └── RegisterScreen
│               │
│               └── [AUTHENTICATED]
│                   └── Stack Navigator
│                       ├── HomeScreen
│                       └── AddTaskScreen
```

## Implementation Details

### 1. App.tsx (Root Component)

```typescript
import React from 'react';
import {Provider} from 'react-redux';
import {PaperProvider} from 'react-native-paper';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {store} from './src/store';
import AppNavigator from './src/navigation/AppNavigator';

function App(): React.JSX.Element {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <Provider store={store}>
        <PaperProvider>
          <AppNavigator />
        </PaperProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}
```

**Key Points:**
- Redux Provider wraps entire app for state management
- PaperProvider for Material Design components
- GestureHandlerRootView for gesture support
- AppNavigator handles all navigation logic

### 2. AppNavigator.tsx (Main Navigation Logic)

```typescript
import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {IconButton} from 'react-native-paper';
import HomeScreen from '../screens/HomeScreen';
import AddTaskScreen from '../screens/AddTaskScreen';
import AuthNavigator from './AuthNavigator';
import {useAppSelector, useAppDispatch} from '../store/hooks';
import {setUser} from '../store/authSlice';
import {onAuthStateChanged} from '../services/firebaseConfig';
import {Task} from '../models/Task';
import {colors} from '../theme/colors';
import {signOut} from '../store/authSlice';

export type RootStackParamList = {
  Home: undefined;
  AddTask: {task?: Task};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  // Listen to Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(user => {
      dispatch(setUser(user));
    });

    return () => unsubscribe();
  }, [dispatch]);

  const handleSignOut = () => {
    dispatch(signOut());
  };

  // Conditional Navigation based on auth state
  if (!isAuthenticated) {
    return (
      <NavigationContainer>
        <AuthNavigator />
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.onPrimary,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Smart Todo',
            headerRight: () => (
              <IconButton
                icon="logout"
                iconColor={colors.onPrimary}
                size={24}
                onPress={handleSignOut}
              />
            ),
          }}
        />
        <Stack.Screen
          name="AddTask"
          component={AddTaskScreen}
          options={{
            title: 'Add Task',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
```

**Key Features:**
- ✅ Conditional rendering based on `isAuthenticated` state
- ✅ Firebase auth state listener with Redux sync
- ✅ Sign out functionality in header
- ✅ Typed navigation with `RootStackParamList`
- ✅ Custom header styling
- ✅ Cleanup on unmount

### 3. AuthNavigator.tsx (Authentication Flow)

```typescript
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
};
```

**Key Features:**
- ✅ Separate stack for authentication
- ✅ Headerless screens for clean auth UI
- ✅ Typed navigation with `AuthStackParamList`
- ✅ Login and Register screens

## Navigation Flow

### Authentication Flow

```
1. App Starts
   ↓
2. AppNavigator checks isAuthenticated
   ↓
3. If FALSE → Show AuthNavigator
   ↓
4. User on LoginScreen
   ├── Can navigate to RegisterScreen
   └── On successful login → isAuthenticated = TRUE
   ↓
5. AppNavigator re-renders
   ↓
6. If TRUE → Show Main Stack (HomeScreen)
```

### Main App Flow

```
HomeScreen (Task List)
   ↓
   ├── Press FAB → Navigate to AddTaskScreen (create mode)
   ├── Press Task → Navigate to AddTaskScreen (edit mode)
   └── Press Logout → Sign out → Back to AuthNavigator
```

## Redux Integration

### Auth State Structure

```typescript
interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
```

### Key Actions

1. **setUser(user)** - Set current user and update isAuthenticated
2. **signIn({email, password})** - Async thunk for login
3. **signUp({email, password})** - Async thunk for registration
4. **signOut()** - Async thunk for logout

### Navigation Trigger

```typescript
const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

if (!isAuthenticated) {
  return <AuthNavigator />;
}

return <MainStack />;
```

## Screen Navigation Examples

### From LoginScreen to RegisterScreen

```typescript
// In LoginScreen.tsx
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AuthStackParamList} from '../navigation/AuthNavigator';

type LoginScreenNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'Login'
>;

interface LoginScreenProps {
  navigation: LoginScreenNavigationProp;
}

// Navigate to Register
navigation.navigate('Register');
```

### From HomeScreen to AddTaskScreen

```typescript
// In HomeScreen.tsx
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

// Navigate to AddTask (create mode)
navigation.navigate('AddTask', {});

// Navigate to AddTask (edit mode)
navigation.navigate('AddTask', {task: selectedTask});
```

### From AddTaskScreen back to HomeScreen

```typescript
// In AddTaskScreen.tsx
navigation.goBack();
```

## Firebase Auth Integration

### Auth State Listener

```typescript
useEffect(() => {
  const unsubscribe = onAuthStateChanged(user => {
    dispatch(setUser(user));
  });

  return () => unsubscribe();
}, [dispatch]);
```

**How it works:**
1. Firebase monitors auth state changes
2. When user signs in/out, callback fires
3. Redux state updates with new user
4. AppNavigator re-renders with new auth state
5. Correct navigator displays automatically

## Type Safety

### Navigation Param Lists

```typescript
// Main App Navigation
export type RootStackParamList = {
  Home: undefined;
  AddTask: {task?: Task};
};

// Auth Navigation
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};
```

### Typed Navigation Props

```typescript
type ScreenNavigationProp = NativeStackNavigationProp<
  ParamList,
  'ScreenName'
>;

interface ScreenProps {
  navigation: ScreenNavigationProp;
  route: RouteProp<ParamList, 'ScreenName'>;
}
```

## Navigation Features

### ✅ Implemented Features

1. **Conditional Navigation** - Auth-based routing
2. **Type Safety** - Full TypeScript support
3. **State Persistence** - Firebase auth state sync
4. **Deep Linking Ready** - Proper navigation structure
5. **Back Navigation** - Automatic back button handling
6. **Header Customization** - Custom headers per screen
7. **Gesture Support** - Swipe back on iOS
8. **Screen Transitions** - Native animations

### 🎨 Styling

- Custom header colors (primary color)
- White text on colored header
- Logout button in header
- Headerless auth screens

## Testing Navigation

### Test Authentication Flow

```typescript
// 1. Start app (not authenticated)
// Should show: LoginScreen

// 2. Navigate to Register
navigation.navigate('Register');
// Should show: RegisterScreen

// 3. Sign up successfully
dispatch(signUp({email, password}));
// Should show: HomeScreen (auto-navigation)

// 4. Sign out
dispatch(signOut());
// Should show: LoginScreen (auto-navigation)
```

### Test Main App Flow

```typescript
// 1. From HomeScreen, add task
navigation.navigate('AddTask', {});
// Should show: AddTaskScreen (create mode)

// 2. Save task
navigation.goBack();
// Should show: HomeScreen with new task

// 3. Edit task
navigation.navigate('AddTask', {task});
// Should show: AddTaskScreen (edit mode)
```

## Common Navigation Patterns

### Navigate with Parameters

```typescript
navigation.navigate('AddTask', {task: selectedTask});
```

### Navigate and Replace

```typescript
navigation.replace('Home');
```

### Go Back

```typescript
navigation.goBack();
```

### Reset Navigation

```typescript
navigation.reset({
  index: 0,
  routes: [{name: 'Home'}],
});
```

## Troubleshooting

### Issue: Navigation not updating after auth change
**Solution:** Ensure Redux state is properly connected and useAppSelector is used

### Issue: Type errors in navigation
**Solution:** Check ParamList types match screen names and params

### Issue: Back button not working
**Solution:** Ensure Stack.Navigator is properly configured

### Issue: Header not showing
**Solution:** Check screenOptions and individual screen options

## Summary

✅ **Native Stack Navigator** - Using @react-navigation/native-stack
✅ **AuthNavigator** - Login and Register screens
✅ **AppNavigator** - Home and AddTask screens
✅ **Conditional Logic** - Based on Redux auth state
✅ **Type Safety** - Full TypeScript support
✅ **Firebase Integration** - Auth state listener
✅ **Proper Navigation** - All screens connected correctly

The navigation is fully implemented and production-ready!
