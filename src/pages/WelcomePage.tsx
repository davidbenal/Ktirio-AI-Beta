import { WelcomeScreen } from '@/features/onboarding';

/**
 * WelcomePage - Página de boas-vindas pós-cadastro
 * Wrapper para WelcomeScreen (ETAPA 10)
 */
export default function WelcomePage() {
  const handleGetStarted = () => {
    // Navegação será feita via Router
    console.log('Get started clicked - Router will handle navigation');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <WelcomeScreen onGetStarted={handleGetStarted} />
    </div>
  );
}
