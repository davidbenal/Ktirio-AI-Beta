import { X, Lock, Edit3, Layers, Palette, Zap, Headphones, Tag, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { FeatureLockModalProps } from '../types';

const featureConfig = {
  'advanced-editor': {
    icon: <Edit3 className="w-10 h-10 text-blue-600" />,
    title: 'Editor Avançado',
    description: 'Ferramentas profissionais de edição com controles precisos de iluminação, cor e textura.',
    requiredPlan: 'Professional',
    benefits: [
      'Controles avançados de cor e luz',
      'Ajustes de textura e material',
      'Máscaras de seleção',
      'Histórico de edição ilimitado',
    ],
  },
  'batch-processing': {
    icon: <Layers className="w-10 h-10 text-purple-600" />,
    title: 'Processamento em Lote',
    description: 'Processe múltiplas imagens de uma só vez, economizando tempo e aumentando produtividade.',
    requiredPlan: 'Professional',
    benefits: [
      'Até 100 imagens por lote',
      'Aplicar mesmo estilo em várias fotos',
      'Fila de processamento prioritária',
      'Exportação em massa',
    ],
  },
  'custom-styles': {
    icon: <Palette className="w-10 h-10 text-pink-600" />,
    title: 'Estilos Customizados',
    description: 'Crie e salve seus próprios estilos de staging personalizados para reutilizar em projetos futuros.',
    requiredPlan: 'Professional',
    benefits: [
      'Criar estilos personalizados ilimitados',
      'Biblioteca de estilos privada',
      'Compartilhar com equipe',
      'Templates prontos exclusivos',
    ],
  },
  'api-access': {
    icon: <Zap className="w-10 h-10 text-yellow-600" />,
    title: 'Acesso à API',
    description: 'Integre o Ktírio diretamente em seus sistemas e fluxos de trabalho com nossa API REST.',
    requiredPlan: 'Professional',
    benefits: [
      'API REST completa',
      'Webhooks para automação',
      '10.000 chamadas/mês incluídas',
      'Documentação técnica completa',
    ],
  },
  'priority-support': {
    icon: <Headphones className="w-10 h-10 text-green-600" />,
    title: 'Suporte Prioritário',
    description: 'Atendimento rápido e dedicado via chat, email e telefone.',
    requiredPlan: 'Professional',
    benefits: [
      'Resposta em até 2 horas',
      'Chat ao vivo dedicado',
      'Suporte por telefone',
      'Gerente de conta dedicado',
    ],
  },
  'white-label': {
    icon: <Tag className="w-10 h-10 text-indigo-600" />,
    title: 'White Label',
    description: 'Remova todas as marcas do Ktírio e use suas próprias marcas nas imagens geradas.',
    requiredPlan: 'Professional',
    benefits: [
      'Sem marcas d\'água',
      'Logo personalizado',
      'Domínio customizado',
      'Branding completo',
    ],
  },
  'team-collaboration': {
    icon: <Users className="w-10 h-10 text-orange-600" />,
    title: 'Colaboração em Equipe',
    description: 'Trabalhe em equipe com compartilhamento de projetos, comentários e permissões.',
    requiredPlan: 'Professional',
    benefits: [
      'Até 10 membros na equipe',
      'Compartilhamento de projetos',
      'Comentários e aprovações',
      'Controle de permissões',
    ],
  },
};

export default function FeatureLockModal({
  isOpen,
  onClose,
  feature,
  onUpgrade,
  onViewAllPlans,
}: FeatureLockModalProps) {
  if (!isOpen) return null;

  const config = featureConfig[feature];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div
        className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-8 pb-6">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#F3F3F5] rounded-xl">{config.icon}</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Lock className="w-4 h-4 text-[#717182]" />
                  <span className="text-xs text-[#717182] uppercase tracking-wider">Funcionalidade Premium</span>
                </div>
                <h2 className="text-2xl font-bold text-[#030213]">{config.title}</h2>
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

          <p className="text-sm text-[#717182] mb-6">{config.description}</p>

          {/* Required Plan Badge */}
          <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-600 hover:to-blue-600 px-4 py-2 mb-6">
            Disponível no plano {config.requiredPlan}
          </Badge>

          {/* Benefits List */}
          <div className="space-y-3 mb-6">
            <p className="text-sm font-medium text-[#030213] mb-3">O que você ganha:</p>
            {config.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-green-600" />
                </div>
                <span className="text-sm text-[#252525]">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-black/[0.06] p-6 bg-[#FAFAFA]">
          <div className="flex gap-3">
            {onViewAllPlans && (
              <Button variant="outline" className="flex-1" onClick={onViewAllPlans}>
                Ver todos os planos
              </Button>
            )}
            <Button className="flex-1" onClick={onUpgrade}>
              Fazer upgrade agora
            </Button>
          </div>
          <p className="text-xs text-[#717182] text-center mt-4">
            7 dias de garantia de reembolso • Cancele a qualquer momento
          </p>
        </div>
      </div>
    </div>
  );
}
