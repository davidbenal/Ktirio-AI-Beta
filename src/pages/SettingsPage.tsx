import { Settings } from '@/features/settings';

/**
 * SettingsPage - Página de configurações do usuário
 * Wrapper para Settings (ETAPA 11)
 */
export default function SettingsPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#030213]">Configurações</h1>
        <p className="text-[#717182] mt-2">
          Gerencie sua conta, preferências e segurança
        </p>
      </div>

      <Settings />
    </div>
  );
}
