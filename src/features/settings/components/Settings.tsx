import { useState } from 'react';
import { ChevronLeft, User, CreditCard, Bell, Shield } from 'lucide-react';
import SettingsProfile from './SettingsProfile';
import SettingsBilling from './SettingsBilling';
import SettingsNotifications from './SettingsNotifications';
import SettingsSecurity from './SettingsSecurity';
import type { SettingsTab } from '../types';

interface SettingsProps {
  onBack: () => void;
  onSignOut?: () => void;
}

export default function Settings({ onBack, onSignOut }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

  const navItems = [
    { id: 'profile' as SettingsTab, icon: User, label: 'Perfil' },
    { id: 'billing' as SettingsTab, icon: CreditCard, label: 'Faturamento' },
    { id: 'notifications' as SettingsTab, icon: Bell, label: 'Notificações' },
    { id: 'security' as SettingsTab, icon: Shield, label: 'Segurança' },
  ];

  return (
    <div className="h-full bg-white flex flex-col overflow-hidden">
      {/* HEADER */}
      <header
        className="bg-white rounded-2xl border border-black/[0.06] flex items-center px-6 py-4 gap-4 m-6 mb-0 shrink-0"
        style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}
      >
        <button
          onClick={onBack}
          className="p-2 rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
          aria-label="Voltar"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-foreground">Configurações</h1>
      </header>

      {/* BODY */}
      <div className="flex gap-6 p-6 flex-1 min-h-0">
        {/* SIDEBAR */}
        <aside
          className="w-60 bg-[#FAFAFA] rounded-2xl border border-black/[0.06] flex flex-col gap-1 p-4 shrink-0 h-full"
          style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}
        >
          <nav className="flex flex-col gap-1" role="navigation" aria-label="Navegação de configurações">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`
                    w-full h-10 px-3 rounded-lg flex items-center gap-3 transition-all
                    ${
                      isActive
                        ? 'bg-accent text-primary'
                        : 'bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }
                  `}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* CONTENT AREA */}
        <main className="flex-1 min-w-0 overflow-y-auto">
          <div className="max-w-[800px] pb-6">
            {activeTab === 'profile' && <SettingsProfile onSignOut={onSignOut} />}
            {activeTab === 'billing' && <SettingsBilling />}
            {activeTab === 'notifications' && <SettingsNotifications />}
            {activeTab === 'security' && <SettingsSecurity />}
          </div>
        </main>
      </div>
    </div>
  );
}
