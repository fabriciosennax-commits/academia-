import React from 'react';
import { Dumbbell, ShoppingBag, ShieldCheck, Zap, Award, Share2, Sparkles, CheckCircle } from 'lucide-react';
import { GYM_HERO_IMAGE } from '../data/mockData';

interface HeroProps {
  onScrollToPlans: () => void;
  onScrollToStore: () => void;
  onOpenShareModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onScrollToPlans,
  onScrollToStore,
  onOpenShareModal,
}) => {
  return (
    <section id="inicio" className="relative bg-[#0a0a0a] text-[#f5f2ed] overflow-hidden py-16 lg:py-24 border-b border-white/10">
      {/* Background Graphic Overlay */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src={GYM_HERO_IMAGE}
          alt="Treino em Ação na Academia Titan"
          className="w-full h-full object-cover filter brightness-75 contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/85 to-[#0a0a0a]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#151515] border border-[#d4ff00]/40 text-[#d4ff00] text-[10px] font-bold tracking-[0.25em] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Alta Performance & Tradição</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif italic leading-none tracking-tight text-white">
              CONSTRUA SEU LEGADO COM A <span className="text-[#d4ff00] font-sans not-italic font-black block mt-2 tracking-tighter">TITAN ACADEMY</span>
            </h1>

            <p className="text-sm sm:text-base text-white/70 max-w-2xl font-light leading-relaxed">
              Assine um plano sob medida: de <strong className="text-white font-semibold">Passes Diários</strong> a <strong className="text-[#d4ff00] font-semibold">Mensalidades Flex</strong> e <strong className="text-white font-semibold">Anuidade Elite VIP</strong>. Adquira suplementação pura de alta performance.
            </p>

            {/* Badges List */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-white/80 bg-[#111111] p-3 border border-white/10">
                <CheckCircle className="w-4 h-4 text-[#d4ff00] flex-shrink-0" />
                <span>Diárias R$ 25,00</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-white/80 bg-[#111111] p-3 border border-white/10">
                <CheckCircle className="w-4 h-4 text-[#d4ff00] flex-shrink-0" />
                <span>Sem Burocracia</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-white/80 bg-[#111111] p-3 border border-white/10 col-span-2 sm:col-span-1">
                <CheckCircle className="w-4 h-4 text-[#d4ff00] flex-shrink-0" />
                <span>Suplementação Pura</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onScrollToPlans}
                className="flex items-center gap-2 bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold px-7 py-4 rounded-sm text-xs uppercase tracking-widest transition-all cursor-pointer shadow-lg shadow-[#d4ff00]/10"
              >
                <Dumbbell className="w-4 h-4" />
                <span>Ver Planos & Assinaturas</span>
              </button>

              <button
                onClick={onScrollToStore}
                className="flex items-center gap-2 bg-[#111111] hover:bg-white hover:text-black text-white font-bold px-6 py-4 rounded-sm text-xs border border-white/20 uppercase tracking-widest transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#d4ff00]" />
                <span>Loja de Suplementos</span>
              </button>

              <button
                onClick={onOpenShareModal}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/50 hover:text-[#d4ff00] p-2 transition-colors cursor-pointer"
                title="Compartilhar Link do Site"
              >
                <Share2 className="w-4 h-4" />
                <span>Gerar Link do Site</span>
              </button>
            </div>
          </div>

          {/* Stats & Highlights Box */}
          <div className="lg:col-span-5">
            <div className="bg-[#111111] border border-white/10 p-6 sm:p-8 relative shadow-[0_0_50px_rgba(0,0,0,0.8)]">
              <div className="absolute -top-3 right-6 bg-[#d4ff00] text-black font-bold px-3 py-1 text-[9px] uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3 fill-current" />
                <span>Climatizado & Equipamentos Importados</span>
              </div>

              <h3 className="text-xl font-serif italic text-white mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#d4ff00]" />
                <span>Por que a Titan?</span>
              </h3>

              <div className="space-y-4">
                <div className="p-4 bg-[#151515] border border-white/5 flex items-start gap-3">
                  <div className="p-2 bg-[#222] text-[#d4ff00]">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-tight text-white">Opções para Qualquer Estilo</h4>
                    <p className="text-xs text-white/60 mt-1">Pague diária se precisa de flexibilidade ou assine mensal/anual com máxima economia.</p>
                  </div>
                </div>

                <div className="p-4 bg-[#151515] border border-white/5 flex items-start gap-3">
                  <div className="p-2 bg-[#222] text-[#d4ff00]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-tight text-white">Suplementos de Alta Pureza</h4>
                    <p className="text-xs text-white/60 mt-1">Whey e Creatina testados em laboratório com desconto direto no balcão.</p>
                  </div>
                </div>

                <div className="p-4 bg-[#151515] border border-white/5 flex items-start gap-3">
                  <div className="p-2 bg-[#222] text-[#d4ff00]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-tight text-white">Avaliação Física & Treino VIP</h4>
                    <p className="text-xs text-white/60 mt-1">Equipe de personal trainers para montagem de série e acompanhamento de resultados.</p>
                  </div>
                </div>
              </div>

              {/* Numbers Bar */}
              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
                <div>
                  <span className="text-2xl font-mono text-[#d4ff00] block font-light">2.5k+</span>
                  <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Alunos Ativos</span>
                </div>
                <div>
                  <span className="text-2xl font-mono text-[#d4ff00] block font-light">100%</span>
                  <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Climatizada</span>
                </div>
                <div>
                  <span className="text-2xl font-mono text-[#d4ff00] block font-light">4.9★</span>
                  <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Avaliação</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
