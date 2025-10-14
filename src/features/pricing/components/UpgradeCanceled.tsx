import { XCircle, ArrowLeft, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { UpgradeCanceledProps } from '../types';

export default function UpgradeCanceled({ onRetry, onClose }: UpgradeCanceledProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl p-12 max-w-md w-full text-center shadow-xl">
        {/* Cancel Icon */}
        <div className="w-24 h-24 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <XCircle className="w-14 h-14 text-white" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-[#030213] mb-3">
          Upgrade cancelado
        </h1>

        {/* Description */}
        <p className="text-base text-[#717182] mb-8">
          Seu processo de upgrade foi cancelado. Nenhuma cobrança foi realizada.
        </p>

        {/* Reasons Box */}
        <div className="bg-[#F3F3F5] rounded-xl p-6 mb-8 text-left">
          <div className="flex items-start gap-3 mb-4">
            <HelpCircle className="w-5 h-5 text-[#717182] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-[#030213] mb-2">Mudou de ideia?</p>
              <p className="text-xs text-[#717182]">
                Não se preocupe! Você pode fazer upgrade a qualquer momento. Todos os planos incluem 7 dias de garantia de reembolso.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-6">
          <Button className="w-full h-12 text-base" onClick={onRetry}>
            Tentar novamente
          </Button>

          <Button variant="outline" className="w-full h-12 text-base gap-2" onClick={onClose}>
            <ArrowLeft className="w-4 h-4" />
            Voltar ao app
          </Button>
        </div>

        {/* Support Link */}
        <p className="text-xs text-[#717182]">
          Precisa de ajuda?{' '}
          <a href="mailto:suporte@ktirio.ai" className="text-[#030213] hover:underline font-medium">
            Fale conosco
          </a>
        </p>
      </div>
    </div>
  );
}
