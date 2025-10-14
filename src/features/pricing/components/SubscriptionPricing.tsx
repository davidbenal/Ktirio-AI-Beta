import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { SubscriptionPricingProps, Plan, BillingPeriod } from '../types';

const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfeito para experimentar',
    priceMonthly: 0,
    priceYearly: 0,
    credits: '10 créditos/mês',
    features: ['10 gerações/mês', 'Resolução 1024x1024', '2 estilos', 'Histórico 7 dias'],
    buttonText: 'Plano atual',
    buttonVariant: 'outline',
  },
  {
    id: 'starter',
    name: 'Starter',
    description: 'Ideal para profissionais',
    priceMonthly: 49,
    priceYearly: 470,
    credits: '100 créditos/mês',
    features: ['100 gerações/mês', 'Resolução 2048x2048', 'Todos os estilos', 'Histórico ilimitado', 'Sem marca d\'água'],
    isPopular: true,
    buttonText: 'Fazer upgrade',
    buttonVariant: 'default',
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Para equipes',
    priceMonthly: 149,
    priceYearly: 1430,
    credits: '500 créditos/mês',
    features: ['500 gerações/mês', 'Resolução 4096x4096', 'Estilos customizados', 'Lote', 'API', 'Suporte prioritário'],
    buttonText: 'Fazer upgrade',
    buttonVariant: 'default',
  },
];

export default function SubscriptionPricing({
  currentPlan = 'free',
  onSelectPlan,
  defaultPeriod = 'monthly',
}: SubscriptionPricingProps) {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>(defaultPeriod);

  const handleSelectPlan = (planId: Plan['id']) => {
    if (onSelectPlan) {
      onSelectPlan(planId, billingPeriod);
    }
  };

  const getPrice = (plan: Plan) => {
    return billingPeriod === 'monthly' ? plan.priceMonthly : plan.priceYearly;
  };

  return (
    <div className="space-y-6">
      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 p-1 bg-[#F3F3F5] rounded-lg">
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              billingPeriod === 'monthly'
                ? 'bg-white text-[#030213] shadow-sm'
                : 'text-[#717182] hover:text-[#030213]'
            }`}
          >
            Mensal
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              billingPeriod === 'yearly'
                ? 'bg-white text-[#030213] shadow-sm'
                : 'text-[#717182] hover:text-[#030213]'
            }`}
          >
            Anual
            {billingPeriod === 'yearly' && (
              <Badge className="ml-2 bg-green-100 text-green-700 hover:bg-green-100 text-[10px]">-20%</Badge>
            )}
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isCurrentPlan = plan.id === currentPlan;

          return (
            <div
              key={plan.id}
              className={`relative bg-white rounded-xl border p-6 transition-all ${
                plan.isPopular ? 'border-[#030213] shadow-md' : 'border-black/[0.06]'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-[#030213] text-white hover:bg-[#030213] px-3 py-0.5 text-xs">
                    Popular
                  </Badge>
                </div>
              )}

              <div className="mb-4">
                <h3 className="text-lg font-bold text-[#030213] mb-1">{plan.name}</h3>
                <p className="text-xs text-[#717182]">{plan.description}</p>
              </div>

              <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-[#030213]">
                    {getPrice(plan) === 0 ? 'Grátis' : `R$ ${getPrice(plan)}`}
                  </span>
                  {getPrice(plan) > 0 && (
                    <span className="text-xs text-[#717182]">/{billingPeriod === 'monthly' ? 'mês' : 'ano'}</span>
                  )}
                </div>
              </div>

              <div className="mb-4 py-2 px-3 bg-[#F3F3F5] rounded-md">
                <p className="text-xs font-medium text-[#030213]">{plan.credits}</p>
              </div>

              <Button
                variant={plan.buttonVariant}
                className="w-full mb-4 h-9 text-sm"
                onClick={() => handleSelectPlan(plan.id)}
                disabled={isCurrentPlan}
              >
                {isCurrentPlan ? 'Plano atual' : plan.buttonText}
              </Button>

              <div className="space-y-2">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-[#717182]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
