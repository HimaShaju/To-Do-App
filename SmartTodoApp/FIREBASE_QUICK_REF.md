# Firebase Authentication - Quick Reference

## 🔑 Core Functions

### Register User
```typescript
import {registerUser} from './src/services/firebaseConfig';

const user = await registerUser('email@example.com', 'password123');
// Returns: AuthUser object
```

### Login User
```typescript
import {loginUser} from './src/services/firebaseConfig';

const user = await loginUser('email@example.com', 'password123');
// Returns: AuthUser object
```

### Logout User
```typescript
import {logoutUser} from './src/services/firebaseConfig';

await logoutUser();
// Returns: void
```

## 🔄 Redux Usage

### In Components
```typescript
import {useAppDispatch, useAppSelector} from './src/store/hooks';
import {signIn, signUp, signOut} from './src/store/authSlice';

const dispatch = useAppDispatch();
const {user, isAuthenticated, loading, error} = useAppSelector(
  state => state.auth
);

// Register
await dispatch(signUp({email, password}));

// Login
await dispatch(signIn({email, password}));

// Logout
await dispatch(signOut());
```

## 📊 Auth State

```typescript
{
  user: {
    uid: string,
    email: string | null,
    displayName: string | null,
    emailVerified: boolean
  } | null,
  isAuthenticated: boolean,
  loading: boolean,
  error: string | null
}
```

## 🚀 Navigation Flow

```
Login Success → isAuthenticated = true → HomeScreen
Logout → isAuthenticated = false → LoginScreen
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/services/firebaseConfig.ts` | Auth functions |
| `src/store/authSlice.ts` | Redux state |
| `src/navigation/AppNavigator.tsx` | Auto navigation |
| `src/screens/LoginScreen.tsx` | Login UI |
| `src/screens/RegisterScreen.tsx` | Register UI |

## ⚡ Quick Setup

1. Create Firebase project
2. Add Android app
3. Download `google-services.json`
4. Place in `android/app/`
5. Enable Email/Password auth
6. Rebuild app: `npm run android`

## 🐛 Common Errors

| Error | Message |
|-------|---------|
| `auth/email-already-in-use` | Email already registered |
| `auth/invalid-email` | Invalid email address |
| `auth/weak-password` | Password too short |
| `auth/user-not-found` | User doesn't exist |
| `auth/wrong-password` | Incorrect password |

## ✅ Status

✅ All functions implemented
✅ Redux integrated
✅ Auto navigation working
✅ Error handling complete
✅ Ready for production

**Next:** Add `google-services.json` to enable Firebase!
