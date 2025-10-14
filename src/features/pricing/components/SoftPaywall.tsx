import { Zap, FolderPlus, Lock, Clock, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SoftPaywallProps } from '../types';

const variantConfig = {
  'no-credits': {
    icon: <Zap className="w-12 h-12 text-orange-600" />,
    title: 'Você ficou sem créditos',
    description: 'Seus créditos mensais acabaram. Faça upgrade para continuar gerando imagens incríveis.',
    ctaText: 'Ver planos',
    bgColor: 'from-orange-50 to-orange-100',
    features: ['Até 500 créditos/mês', 'Resolução 4K', 'Sem marca d\'água'],
  },
  'max-projects': {
    icon: <FolderPlus className="w-12 h-12 text-blue-600" />,
    title: 'Limite de projetos atingido',
    description: 'Você atingiu o número máximo de projetos do plano gratuito. Faça upgrade para criar projetos ilimitados.',
    ctaText: 'Fazer upgrade',
    bgColor: 'from-blue-50 to-blue-100',
    features: ['Projetos ilimitados', 'Histórico completo', 'Compartilhamento'],
  },
  'premium-feature': {
    icon: <Lock className="w-12 h-12 text-purple-600" />,
    title: 'Funcionalidade premium',
    description: 'Esta funcionalidade está disponível apenas em planos pagos. Desbloqueie todo o potencial do Ktírio.',
    ctaText: 'Desbloquear',
    bgColor: 'from-purple-50 to-purple-100',
    features: ['Todas as funcionalidades', 'Estilos customizados', 'API de integração'],
  },
  'trial-ended': {
    icon: <Clock className="w-12 h-12 text-red-600" />,
    title: 'Período de teste encerrado',
    description: 'Seu período de teste de 7 dias acabou. Continue aproveitando todos os recursos com um plano pago.',
    ctaText: 'Escolher plano',
    bgColor: 'from-red-50 to-red-100',
    features: ['7 dias de garantia', 'Cancele a qualquer momento', 'Suporte prioritário'],
  },
};

export default function SoftPaywall({ variant, onUpgrade, onClose }: SoftPaywallProps) {
  const config = variantConfig[variant];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div
        className="bg-white rounded-2xl max-w-md w-full p-8 relative shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button (optional) */}
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-[#F3F3F5] transition-colors"
            aria-label="Fechar"
          >
            <X className="w-4 h-4 text-[#717182]" />
          </button>
        )}

        {/* Icon with gradient background */}
        <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${config.bgColor} flex items-center justify-center mx-auto mb-6`}>
          {config.icon}
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-[#030213] text-center mb-3">
          {config.title}
        </h2>

        {/* Description */}
        <p className="text-sm text-[#717182] text-center mb-6">
          {config.description}
        </p>

        {/* Features */}
        <div className="space-y-2 mb-6 py-4 px-4 bg-[#FAFAFA] rounded-xl">
          {config.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#030213]" />
              <span className="text-sm text-[#252525]">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          className="w-full h-12 text-base gap-2"
          onClick={onUpgrade}
        >
          {config.ctaText}
          <ArrowRight className="w-4 h-4" />
        </Button>

        {/* Footer */}
        <p className="text-xs text-[#717182] text-center mt-4">
          7 dias de garantia de reembolso • Cancele a qualquer momento
        </p>
      </div>
    </div>
  );
}
