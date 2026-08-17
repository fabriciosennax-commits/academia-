import React, { useState } from 'react';
import { Check, Dumbbell, Sparkles, Share2, Zap, ArrowRight, ShieldCheck } from 'lucide-react';
import { Plan, BillingCycle } from '../types';

interface PlanListProps {
  plans: Plan[];
  onSelectPlan: (plan: Plan) => void;
  onSharePlan: (plan: Plan) => void;
}

export const PlanList: React.FC<PlanListProps> = ({ plans, onSelectPlan, onSharePlan }) => {
  const [filterCycle, setFilterCycle] = useState<'todos' | BillingCycle>('todos');

  const filteredPlans = plans.filter((p) => {
    if (filterCycle === 'todos') return true;
    return p.cycle === filterCycle;
  });

  return (
    <section id="planos" className="py-20 bg-[#0a0a0a] text-[#f5f2ed] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.3em] mb-2 block">
            Assinaturas & Diárias
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-5xl font-serif italic leading-none">Escolha seu Legado</h2>
              <p className="text-white/60 text-xs sm:text-sm mt-2 max-w-xl font-light">
                Treinos pontuais ou comprometimento total. Sem pegadinhas ou taxas ocultas.
              </p>
            </div>

            {/* Cycle Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'todos', label: 'Todos os Planos' },
                { id: 'diaria', label: 'Diária Avulsa' },
                { id: 'mensal', label: 'Mensal' },
                { id: 'anual', label: 'Anual VIP' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterCycle(tab.id as any)}
                  className={`px-4 py-2 text-xs uppercase tracking-widest font-bold transition-all cursor-pointer ${
                    filterCycle === tab.id
                      ? 'bg-[#d4ff00] text-black'
                      : 'bg-[#111111] text-white/60 hover:text-white border border-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {filteredPlans.map((plan) => {
            const isPopular = plan.popular;
            const isDiaria = plan.cycle === 'diaria';
            const isAnual = plan.cycle === 'anual';

            const priceParts = plan.price.toFixed(2).split('.');

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between p-6 transition-all duration-300 ${
                  isPopular
                    ? 'border border-[#d4ff00] bg-[#151515] shadow-[0_0_40px_rgba(212,255,0,0.06)]'
                    : 'border border-white/10 bg-[#111111] hover:border-[#d4ff00]/50'
                }`}
              >
                {/* Badge Header */}
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#d4ff00] text-black text-[9px] px-3 py-1 font-bold uppercase tracking-tighter whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div>
                  {/* Title & Cycle */}
                  <div className="mb-4 pt-1">
                    <h3 className="text-lg font-serif italic text-white mb-1">{plan.name}</h3>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">
                      {isDiaria ? 'Treino único e pontual' : isAnual ? 'Plano de 12 meses' : 'Renovação mensal flex'}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="mb-6">
                    <div className="text-3xl font-light font-mono text-white">
                      R$ {priceParts[0]}
                      <span className="text-sm text-white/50 font-sans">,{priceParts[1]}</span>
                      <span className="text-xs text-white/40 font-sans ml-1">
                        /{plan.cycle === 'diaria' ? 'dia' : 'mês'}
                      </span>
                    </div>

                    {plan.installments && (
                      <span className="text-[10px] text-[#d4ff00] italic font-mono block mt-1">
                        ou {plan.installments}
                      </span>
                    )}

                    <p className="text-xs text-white/60 mt-3 font-light leading-relaxed">{plan.description}</p>
                  </div>

                  {/* Features List */}
                  <ul className="text-xs space-y-2.5 text-white/70 mb-8 pt-4 border-t border-white/10">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#d4ff00] font-bold">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Buttons */}
                <div className="space-y-2 pt-4 border-t border-white/10">
                  <button
                    onClick={() => onSelectPlan(plan)}
                    className={`w-full py-3 text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer ${
                      isPopular
                        ? 'bg-[#d4ff00] text-black hover:opacity-90'
                        : 'border border-white/20 text-white hover:bg-white hover:text-black'
                    }`}
                  >
                    {isDiaria ? 'Selecionar Diária' : 'Começar Agora'}
                  </button>

                  <button
                    onClick={() => onSharePlan(plan)}
                    className="w-full py-2 text-[10px] uppercase tracking-widest text-white/40 hover:text-[#d4ff00] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3 h-3" />
                    <span>Compartilhar Plano</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Informative Guarantee */}
        <div className="mt-12 bg-[#111111] border border-white/10 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#222] text-[#d4ff00]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider">Ativação Instantânea & Pagamento Seguro</h4>
              <p className="text-xs text-white/60 mt-0.5">Liberado na catraca biométrica via CPF após confirmação.</p>
            </div>
          </div>
          <div className="text-[11px] font-mono text-[#d4ff00] bg-[#151515] px-4 py-2 border border-white/10">
            Pix Instantâneo • Cartão 12x • Boleto
          </div>
        </div>

      </div>
    </section>
  );
};
