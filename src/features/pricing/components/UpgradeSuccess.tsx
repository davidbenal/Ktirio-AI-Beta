import { CheckCircle, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { UpgradeSuccessProps } from '../types';

export default function UpgradeSuccess({ planName, onContinue }: UpgradeSuccessProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl p-12 max-w-md w-full text-center shadow-2xl">
        {/* Success Icon with animation */}
        <div className="relative mx-auto mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto animate-scaleIn">
            <CheckCircle className="w-14 h-14 text-white" />
          </div>

          {/* Sparkles around icon */}
          <Sparkles className="w-6 h-6 text-yellow-400 absolute top-0 right-4 animate-pulse" />
          <Sparkles className="w-4 h-4 text-blue-400 absolute bottom-2 left-2 animate-pulse" style={{ animationDelay: '0.3s' }} />
          <Sparkles className="w-5 h-5 text-purple-400 absolute top-4 left-0 animate-pulse" style={{ animationDelay: '0.6s' }} />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-[#030213] mb-3">
          Bem-vindo ao {planName}!
        </h1>

        {/* Description */}
        <p className="text-base text-[#717182] mb-8">
          Seu upgrade foi concluído com sucesso. Agora você tem acesso a todos os recursos premium do Ktírio.
        </p>

        {/* Features unlocked */}
        <div className="bg-[#F3F3F5] rounded-xl p-6 mb-8 text-left">
          <p className="text-sm font-medium text-[#030213] mb-4">O que foi desbloqueado:</p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-600" />
              </div>
              <span className="text-sm text-[#252525]">Créditos mensais aumentados</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-600" />
              </div>
              <span className="text-sm text-[#252525]">Todas as funcionalidades premium</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-600" />
              </div>
              <span className="text-sm text-[#252525]">Resolução máxima de imagens</span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <Button className="w-full h-12 text-base gap-2" onClick={onContinue}>
          Começar a usar agora
          <ArrowRight className="w-4 h-4" />
        </Button>

        {/* Footer */}
        <p className="text-xs text-[#717182] mt-6">
          Você receberá um email de confirmação em instantes
        </p>
      </div>
    </div>
  );
}
