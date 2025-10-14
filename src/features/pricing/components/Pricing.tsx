import { useState } from 'react';
import { Check, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { PricingProps, Plan, BillingPeriod } from '../types';

const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfeito para experimentar',
    priceMonthly: 0,
    priceYearly: 0,
    credits: '10 créditos/mês',
    features: [
      '10 gerações de imagens por mês',
      'Resolução até 1024x1024',
      '2 estilos de staging disponíveis',
      'Histórico de 7 dias',
      "Marca d'água nas imagens",
    ],
    buttonText: 'Começar grátis',
    buttonVariant: 'outline',
  },
  {
    id: 'starter',
    name: 'Starter',
    description: 'Ideal para profissionais iniciantes',
    priceMonthly: 49,
    priceYearly: 470,
    credits: '100 créditos/mês',
    features: [
      '100 gerações de imagens por mês',
      'Resolução até 2048x2048',
      'Todos os estilos de staging',
      'Histórico ilimitado',
      'Sem marca d\'água',
      'Suporte por email',
    ],
    isPopular: true,
    buttonText: 'Começar agora',
    buttonVariant: 'default',
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Para equipes e empresas',
    priceMonthly: 149,
    priceYearly: 1430,
    credits: '500 créditos/mês',
    features: [
      '500 gerações de imagens por mês',
      'Resolução até 4096x4096',
      'Todos os estilos + customização',
      'Histórico ilimitado',
      'Sem marca d\'água',
      'Processamento em lote',
      'API de integração',
      'Suporte prioritário',
    ],
    buttonText: 'Começar agora',
    buttonVariant: 'default',
  },
];

export default function Pricing({ onBack, onSelectPlan, defaultPeriod = 'monthly' }: PricingProps) {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>(defaultPeriod);

  const handleSelectPlan = (planId: Plan['id']) => {
    if (onSelectPlan) {
      onSelectPlan(planId, billingPeriod);
    }
  };

  const getPrice = (plan: Plan) => {
    return billingPeriod === 'monthly' ? plan.priceMonthly : plan.priceYearly;
  };

  const getSavings = (plan: Plan) => {
    const yearlyTotal = plan.priceMonthly * 12;
    const savings = yearlyTotal - plan.priceYearly;
    return Math.round((savings / yearlyTotal) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAFAFA] to-white">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
              aria-label="Voltar"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h1 className="text-2xl font-bold text-foreground">Planos e Preços</h1>
            <p className="text-sm text-muted-foreground">Escolha o plano ideal para suas necessidades</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-2 p-1 bg-[#F3F3F5] rounded-lg">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-white text-[#030213] shadow-sm'
                  : 'text-[#717182] hover:text-[#030213]'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                billingPeriod === 'yearly'
                  ? 'bg-white text-[#030213] shadow-sm'
                  : 'text-[#717182] hover:text-[#030213]'
              }`}
            >
              Anual
              {billingPeriod === 'yearly' && (
                <Badge className="ml-2 bg-green-100 text-green-700 hover:bg-green-100">
                  Economize até 20%
                </Badge>
              )}
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl border p-8 transition-all hover:shadow-xl ${
                plan.isPopular ? 'border-[#030213] shadow-lg scale-105' : 'border-black/[0.06]'
              }`}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-[#030213] text-white hover:bg-[#030213] px-4 py-1">
                    Mais popular
                  </Badge>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#030213] mb-2">{plan.name}</h3>
                <p className="text-sm text-[#717182]">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-[#030213]">
                    {getPrice(plan) === 0 ? 'Grátis' : `R$ ${getPrice(plan)}`}
                  </span>
                  {getPrice(plan) > 0 && (
                    <span className="text-sm text-[#717182]">/{billingPeriod === 'monthly' ? 'mês' : 'ano'}</span>
                  )}
                </div>
                {billingPeriod === 'yearly' && plan.priceYearly > 0 && (
                  <p className="text-xs text-green-600 mt-2">Economize {getSavings(plan)}% no plano anual</p>
                )}
              </div>

              {/* Credits */}
              <div className="mb-6 py-3 px-4 bg-[#F3F3F5] rounded-lg">
                <p className="text-sm font-medium text-[#030213]">{plan.credits}</p>
              </div>

              {/* CTA Button */}
              <Button
                variant={plan.buttonVariant}
                className="w-full mb-6"
                onClick={() => handleSelectPlan(plan.id)}
              >
                {plan.buttonText}
              </Button>

              {/* Features List */}
              <div className="space-y-3">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#717182]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <p className="text-sm text-[#717182] mb-4">
            Todos os planos incluem 7 dias de garantia de reembolso
          </p>
          <p className="text-xs text-[#717182]">
            Dúvidas? Entre em contato: <a href="mailto:contato@ktirio.ai" className="text-[#030213] hover:underline">contato@ktirio.ai</a>
          </p>
        </div>
      </div>
    </div>
  );
}
