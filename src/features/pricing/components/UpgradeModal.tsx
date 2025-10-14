import { X, Sparkles, Zap, Users } from 'lucide-react';
import SubscriptionPricing from './SubscriptionPricing';
import type { UpgradeModalProps } from '../types';

const contextMessages = {
  feature: {
    title: 'Upgrade para desbloquear esta funcionalidade',
    description: 'Esta funcionalidade está disponível apenas em planos pagos',
    icon: <Sparkles className="w-8 h-8 text-purple-600" />,
  },
  projects: {
    title: 'Você atingiu o limite de projetos',
    description: 'Faça upgrade para criar projetos ilimitados',
    icon: <Zap className="w-8 h-8 text-yellow-600" />,
  },
  trial: {
    title: 'Seu período de teste acabou',
    description: 'Continue aproveitando todos os recursos com um plano pago',
    icon: <Sparkles className="w-8 h-8 text-blue-600" />,
  },
  credits: {
    title: 'Você ficou sem créditos',
    description: 'Faça upgrade para obter mais créditos mensais',
    icon: <Zap className="w-8 h-8 text-orange-600" />,
  },
  general: {
    title: 'Escolha seu plano ideal',
    description: 'Desbloqueie todo o potencial do Ktírio',
    icon: <Users className="w-8 h-8 text-green-600" />,
  },
};

export default function UpgradeModal({ isOpen, onClose, context = 'general', onSelectPlan }: UpgradeModalProps) {
  if (!isOpen) return null;

  const message = contextMessages[context];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div
        className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-black/[0.06] px-8 py-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-4">
            {message.icon}
            <div>
              <h2 className="text-2xl font-bold text-[#030213]">{message.title}</h2>
              <p className="text-sm text-[#717182] mt-1">{message.description}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#F3F3F5] transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5 text-[#717182]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          <SubscriptionPricing onSelectPlan={onSelectPlan} />
        </div>

        {/* Footer */}
        <div className="border-t border-black/[0.06] px-8 py-4 text-center">
          <p className="text-xs text-[#717182]">
            7 dias de garantia de reembolso • Cancele a qualquer momento
          </p>
        </div>
      </div>
    </div>
  );
}
