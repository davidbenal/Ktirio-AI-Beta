import { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

/**
 * Layout para páginas de autenticação (Login, SignUp)
 * Design minimalista focado no formulário
 */
export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FAFAFA] to-[#ECECF0]">
      <div className="w-full max-w-md px-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#030213]">
            Ktírio AI
          </h1>
          <p className="text-sm text-[#717182] mt-2">
            Staging virtual com IA para arquitetura
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
          {children}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-xs text-[#717182]">
          <p>© 2025 Ktírio AI. Todos os direitos reservados.</p>
        </div>
      </div>
    </div>
  );
}
