/**
 * Authentication Feature
 *
 * Public API for authentication functionality
 */

// Components
export { Login } from './components/Login';
export { SignUp } from './components/SignUp';
export { AuthProvider, useAuthContext } from './components/AuthProvider';

// Hooks
export { useAuth } from './hooks/useAuth';

// Types
export type {
  AuthState,
  AuthContextType,
  LoginProps,
  SignUpProps,
} from './types';
