import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Login } from '@/features/authentication';
import { useAuthContext } from '@/features/authentication/components/AuthProvider';
import { useToast } from '@/components/ToastProvider';

/**
 * LoginPage - Wrapper para componente Login
 * Inclui AuthLayout e lógica de navegação
 */
export default function LoginPage() {
  const navigate = useNavigate();
  const { signInWithGoogle } = useAuthContext();
  const { showError, showSuccess } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      await signInWithGoogle();
      showSuccess('Login realizado!', 'Bem-vindo de volta!');
      navigate('/');
    } catch (error) {
      console.error('Google sign in error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Erro ao fazer login com Google';
      showError('Erro no login', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailContinue = async (email: string) => {
    // TODO: Navigate to password page or handle email/password login flow
    // For now, just show a message
    showError('Em desenvolvimento', 'Login com email/senha será implementado em breve');
  };

  const handleSignUpClick = () => {
    navigate('/signup');
  };

  return (
    <Login
      onGoogleSignIn={handleGoogleSignIn}
      onEmailContinue={handleEmailContinue}
      onSignUpClick={handleSignUpClick}
      isLoading={isLoading}
    />
  );
}
