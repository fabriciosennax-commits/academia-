import React from 'react';
import { Star, Dumbbell, Zap, Award, Camera, ShieldCheck, Flame } from 'lucide-react';
import { TESTIMONIALS, gymHeroImage, gymWorkoutActionImage, gymPersonalTrainerImage } from '../data/mockData';

export const GymBranches: React.FC = () => {
  const galleryImages = [
    {
      src: gymHeroImage,
      title: 'Levantamento de Carga & Biomecânica',
      tag: 'Alta Performance',
    },
    {
      src: gymWorkoutActionImage,
      title: 'Área de Musculação & Cardio Climatizada',
      tag: 'Estrutura Completa',
    },
    {
      src: gymPersonalTrainerImage,
      title: 'Acompanhamento & Personal Trainer',
      tag: 'Suporte VIP',
    },
    {
      src: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop',
      title: 'Halteres & Treino Livre de Halterofilismo',
      tag: 'Pesos Livres',
    },
    {
      src: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop',
      title: 'Aulas Coletivas & Condicionamento Intenso',
      tag: 'Energia Total',
    },
    {
      src: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1000&auto=format&fit=crop',
      title: 'Loja de Suplementação & Recuperação Pós-Treino',
      tag: 'Whey & Creatina',
    },
  ];

  return (
    <section id="comunidade" className="py-20 bg-[#0a0a0a] text-[#f5f2ed] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Photo Gallery: Gym in Action */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#151515] border border-[#d4ff00]/40 text-[#d4ff00] text-[10px] font-bold tracking-[0.25em] uppercase mb-3">
                <Camera className="w-3.5 h-3.5" />
                <span>Treino Real no Dia a Dia</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif italic text-white">
                Nossa Academia em Funcionamento
              </h2>
              <p className="text-white/60 text-xs sm:text-sm mt-1 max-w-xl font-light">
                Veja a rotina de treinos, equipamentos em uso e o ambiente de alta energia da Titan.
              </p>
            </div>
            
            <div className="flex items-center gap-2 text-xs font-mono text-[#d4ff00] bg-[#111111] px-4 py-2 border border-white/10 w-fit">
              <Flame className="w-4 h-4 fill-current" />
              <span>Ambiente 100% Climatizado & Equipamentos Ativos</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="group relative bg-[#111111] border border-white/10 overflow-hidden hover:border-[#d4ff00]/60 transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
                  
                  <span className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-[#d4ff00] border border-[#d4ff00]/40 text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1">
                    {img.tag}
                  </span>
                </div>

                <div className="p-4 bg-[#111111]">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#d4ff00] transition-colors">
                    {img.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gym Highlights Cards */}
        <div>
          <div className="mb-10">
            <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.3em] mb-2 block">
              Diferenciais Exclusivos
            </span>
            <h3 className="text-2xl font-serif italic text-white">
              Sua Experiência de Treino Elevada
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#111111] border border-white/10 p-6 space-y-4">
              <div className="p-3 bg-[#181818] text-[#d4ff00] w-fit border border-white/10">
                <Dumbbell className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-serif italic text-white">Equipamentos de Biomecânica</h4>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Aparelhos de carga guiada e pesos livres de alto padrão para máxima hipertrofia com segurança.
              </p>
            </div>

            <div className="bg-[#111111] border border-white/10 p-6 space-y-4">
              <div className="p-3 bg-[#181818] text-[#d4ff00] w-fit border border-white/10">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-serif italic text-white">Suplementação no Local</h4>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Loja integrada com Whey Protein, Creatina e Pré-treino prontos para o seu pós-treino imediato.
              </p>
            </div>

            <div className="bg-[#111111] border border-white/10 p-6 space-y-4">
              <div className="p-3 bg-[#181818] text-[#d4ff00] w-fit border border-white/10">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-serif italic text-white">Treino Avulso & Flexível</h4>
              <p className="text-xs text-white/60 font-light leading-relaxed">
                Compre diárias sem fidelidade ou assine planos mensais com facilidade via Pix e cartão.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="pt-12 border-t border-white/10">
          <div className="mb-10">
            <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.3em] mb-1 block">
              Depoimentos da Comunidade
            </span>
            <h3 className="text-2xl font-serif italic text-white">
              Quem Treina na Titan Aprova
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="bg-[#111111] border border-white/10 p-6 space-y-4"
              >
                <div className="flex items-center gap-1 text-[#d4ff00]">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <p className="text-xs text-white/70 font-light italic leading-relaxed">"{t.text}"</p>

                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-9 h-9 object-cover border border-[#d4ff00]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-bold text-xs text-white">{t.name}</h5>
                    <span className="text-[10px] text-[#d4ff00] uppercase font-mono">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
