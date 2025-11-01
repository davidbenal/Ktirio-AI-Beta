import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignUp } from '@/features/authentication';
import { useAuthContext } from '@/features/authentication/components/AuthProvider';
import { useToast } from '@/components/ToastProvider';

/**
 * SignUpPage - Wrapper para componente SignUp
 * Inclui AuthLayout e lógica de navegação
 */
export default function SignUpPage() {
  const navigate = useNavigate();
  const { signUpWithEmail, signInWithGoogle } = useAuthContext();
  const { showError, showSuccess } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignUp = async () => {
    try {
      setIsLoading(true);
      await signInWithGoogle();
      showSuccess('Conta criada!', 'Bem-vindo ao Ktírio AI!');
      navigate('/welcome');
    } catch (error) {
      console.error('Google sign up error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Erro ao criar conta com Google';
      showError('Erro no cadastro', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailSignUp = async (name: string, email: string, password: string) => {
    try {
      setIsLoading(true);
      await signUpWithEmail(email, password, name);
      showSuccess('Conta criada!', 'Bem-vindo ao Ktírio AI!');
      navigate('/welcome');
    } catch (error) {
      console.error('Email sign up error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Erro ao criar conta';
      showError('Erro no cadastro', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignInClick = () => {
    navigate('/login');
  };

  return (
    <SignUp
      onGoogleSignUp={handleGoogleSignUp}
      onEmailSignUp={handleEmailSignUp}
      onSignInClick={handleSignInClick}
      isLoading={isLoading}
    />
  );
}
