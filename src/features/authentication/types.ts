import { User } from 'firebase/auth';

/**
 * Authentication state interface
 */
export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

/**
 * Authentication context interface
 */
export interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<User>;
  signInWithEmail: (email: string, password: string) => Promise<User>;
  signUpWithEmail: (email: string, password: string, displayName?: string) => Promise<User>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  isAuthenticated: boolean;
}

/**
 * Login component props
 */
export interface LoginProps {
  onGoogleSignIn: () => void;
  onEmailContinue: (email: string) => void;
  onSignUpClick: () => void;
  isLoading?: boolean;
}

/**
 * SignUp component props
 */
export interface SignUpProps {
  onGoogleSignUp: () => void;
  onEmailSignUp: (name: string, email: string, password: string) => void;
  onSignInClick: () => void;
  isLoading?: boolean;
}
