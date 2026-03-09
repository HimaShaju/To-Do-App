import auth, {FirebaseAuthTypes} from '@react-native-firebase/auth';

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  emailVerified: boolean;
}

export const firebaseAuth = auth();

// Login user with email and password
export const loginUser = async (
  email: string,
  password: string,
): Promise<AuthUser> => {
  try {
    const userCredential = await firebaseAuth.signInWithEmailAndPassword(
      email,
      password,
    );
    return mapFirebaseUser(userCredential.user);
  } catch (error) {
    throw handleAuthError(error);
  }
};

// Alias for consistency
export const signInWithEmail = loginUser;

// Register new user with email and password
export const registerUser = async (
  email: string,
  password: string,
): Promise<AuthUser> => {
  try {
    const userCredential = await firebaseAuth.createUserWithEmailAndPassword(
      email,
      password,
    );
    return mapFirebaseUser(userCredential.user);
  } catch (error) {
    throw handleAuthError(error);
  }
};

// Alias for consistency
export const signUpWithEmail = registerUser;

// Logout current user
export const logoutUser = async (): Promise<void> => {
  try {
    await firebaseAuth.signOut();
  } catch (error) {
    throw handleAuthError(error);
  }
};

// Alias for consistency
export const signOut = logoutUser;

export const getCurrentUser = (): AuthUser | null => {
  const user = firebaseAuth.currentUser;
  return user ? mapFirebaseUser(user) : null;
};

export const sendPasswordResetEmail = async (email: string): Promise<void> => {
  try {
    await firebaseAuth.sendPasswordResetEmail(email);
  } catch (error) {
    throw handleAuthError(error);
  }
};

export const updateUserProfile = async (
  displayName: string,
): Promise<void> => {
  try {
    const user = firebaseAuth.currentUser;
    if (user) {
      await user.updateProfile({displayName});
    } else {
      throw new Error('No user is currently signed in');
    }
  } catch (error) {
    throw handleAuthError(error);
  }
};

export const onAuthStateChanged = (
  callback: (user: AuthUser | null) => void,
): (() => void) => {
  return firebaseAuth.onAuthStateChanged(user => {
    callback(user ? mapFirebaseUser(user) : null);
  });
};

const mapFirebaseUser = (user: FirebaseAuthTypes.User): AuthUser => {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    emailVerified: user.emailVerified,
  };
};

const handleAuthError = (error: any): Error => {
  let message = 'An error occurred during authentication';

  if (error.code) {
    switch (error.code) {
      case 'auth/email-already-in-use':
        message = 'This email is already registered';
        break;
      case 'auth/invalid-email':
        message = 'Invalid email address';
        break;
      case 'auth/weak-password':
        message = 'Password should be at least 6 characters';
        break;
      case 'auth/user-not-found':
        message = 'No user found with this email';
        break;
      case 'auth/wrong-password':
        message = 'Incorrect password';
        break;
      case 'auth/too-many-requests':
        message = 'Too many attempts. Please try again later';
        break;
      case 'auth/network-request-failed':
        message = 'Network error. Please check your connection';
        break;
      default:
        message = error.message || message;
    }
  }

  return new Error(message);
};
