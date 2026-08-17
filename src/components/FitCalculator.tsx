import React, { useState } from 'react';
import { Calculator, Flame, Dumbbell, Sparkles, Plus, Check } from 'lucide-react';
import { Product } from '../types';

interface FitCalculatorProps {
  products: Product[];
  onAddComboToCart: (productsToAdd: Product[]) => void;
}

export const FitCalculator: React.FC<FitCalculatorProps> = ({ products, onAddComboToCart }) => {
  const [weight, setWeight] = useState<number>(75);
  const [height, setHeight] = useState<number>(175);
  const [age, setAge] = useState<number>(26);
  const [gender, setGender] = useState<'m' | 'f'>('m');
  const [goal, setGoal] = useState<'massa' | 'emagrecer' | 'definicao'>('massa');

  // Calculations
  const heightM = height / 100;
  const imc = heightM > 0 ? weight / (heightM * heightM) : 0;

  let imcCategory = 'Peso Normal';
  let imcColor = 'text-[#d4ff00]';
  if (imc < 18.5) {
    imcCategory = 'Abaixo do Peso';
    imcColor = 'text-yellow-400';
  } else if (imc >= 25 && imc < 30) {
    imcCategory = 'Sobrepeso';
    imcColor = 'text-amber-400';
  } else if (imc >= 30) {
    imcCategory = 'Obesidade';
    imcColor = 'text-red-400';
  }

  // Protein Target (g/kg)
  const proteinFactor = goal === 'massa' ? 2.0 : goal === 'definicao' ? 2.2 : 1.6;
  const dailyProteinGrams = Math.round(weight * proteinFactor);
  const dailyWaterLiters = (weight * 0.035).toFixed(1);

  // Recommended Combo Products
  const wheyProduct = products.find((p) => p.category === 'whey') || products[0];
  const creatineProduct = products.find((p) => p.category === 'creatine') || products[1];

  const handleAddRecommended = () => {
    const combo = [wheyProduct, creatineProduct].filter(Boolean);
    onAddComboToCart(combo);
  };

  return (
    <section id="calculadora" className="py-20 bg-[#0a0a0a] text-[#f5f2ed] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.3em] mb-2 block">
            Diagnóstico Nutricional
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-white">
            Calculadora de IMC & Proteínas
          </h2>
          <p className="text-white/60 text-xs sm:text-sm mt-1 max-w-xl font-light">
            Meta diária de macronutrientes calculada com precisão para atingir seu objetivo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Inputs Form */}
          <div className="lg:col-span-6 bg-[#111111] border border-white/10 p-6 sm:p-8 space-y-6">
            <h3 className="font-serif italic text-lg text-white border-b border-white/10 pb-3 flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-[#d4ff00]" />
              <span>Dados Biométricos</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block mb-1.5">Peso (kg):</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full bg-[#181818] border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4ff00] font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block mb-1.5">Altura (cm):</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full bg-[#181818] border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4ff00] font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block mb-1.5">Idade:</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full bg-[#181818] border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4ff00] font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block mb-1.5">Gênero:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGender('m')}
                    className={`py-2 text-xs uppercase tracking-wider font-bold border transition-all cursor-pointer ${
                      gender === 'm'
                        ? 'bg-[#d4ff00] text-black border-[#d4ff00]'
                        : 'bg-[#181818] text-white/60 border-white/10'
                    }`}
                  >
                    Masc
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('f')}
                    className={`py-2 text-xs uppercase tracking-wider font-bold border transition-all cursor-pointer ${
                      gender === 'f'
                        ? 'bg-[#d4ff00] text-black border-[#d4ff00]'
                        : 'bg-[#181818] text-white/60 border-white/10'
                    }`}
                  >
                    Fem
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block mb-2">Objetivo Principal:</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'massa', label: 'Massa Muscular' },
                  { id: 'emagrecer', label: 'Emagrecimento' },
                  { id: 'definicao', label: 'Definição' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGoal(item.id as any)}
                    className={`p-2.5 text-[10px] uppercase tracking-wider font-bold border text-center transition-all cursor-pointer ${
                      goal === item.id
                        ? 'bg-[#d4ff00] text-black border-[#d4ff00]'
                        : 'bg-[#181818] text-white/60 border-white/10 hover:border-white/30'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Box */}
          <div className="lg:col-span-6 bg-[#111111] border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              <h3 className="font-serif italic text-lg text-white border-b border-white/10 pb-3 flex items-center justify-between">
                <span>Diagnóstico Nutricional</span>
                <span className="text-xs font-mono text-[#d4ff00]">Nutrição Esportiva</span>
              </h3>

              {/* Cards row */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-[#181818] p-4 border border-white/5">
                  <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold block">Seu IMC</span>
                  <span className="text-2xl font-mono text-white my-1 block">{imc.toFixed(1)}</span>
                  <span className={`text-[10px] uppercase font-mono ${imcColor}`}>{imcCategory}</span>
                </div>

                <div className="bg-[#181818] p-4 border border-white/5">
                  <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold block">Proteína</span>
                  <span className="text-2xl font-mono text-[#d4ff00] my-1 block">{dailyProteinGrams}g</span>
                  <span className="text-[9px] text-white/40 font-mono">/dia ({proteinFactor}g/kg)</span>
                </div>

                <div className="bg-[#181818] p-4 border border-white/5">
                  <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold block">Água Meta</span>
                  <span className="text-2xl font-mono text-white my-1 block">{dailyWaterLiters}L</span>
                  <span className="text-[9px] text-white/40 font-mono">/dia mín.</span>
                </div>
              </div>

              {/* Recommendation Callout */}
              <div className="p-4 bg-[#161616] border border-white/10 text-xs space-y-2">
                <div className="font-bold text-[#d4ff00] uppercase tracking-wider flex items-center gap-1.5 text-xs">
                  <Sparkles className="w-4 h-4" />
                  <span>Combo Indicado Titan Academy</span>
                </div>
                <p className="text-white/70 font-light leading-relaxed">
                  Para bater a meta de <strong className="text-white font-mono">{dailyProteinGrams}g de proteína</strong> e potencializar a síntese proteica, recomendamos o combo de <strong className="text-[#d4ff00]">Whey Isolate Pure + Creatina Monohidratada Micronizada</strong>.
                </p>
              </div>
            </div>

            {/* Add Combo Button */}
            <button
              onClick={handleAddRecommended}
              className="w-full bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-4 px-6 text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Adicionar Combo Indicado ao Carrinho (R$ {(wheyProduct.price + creatineProduct.price).toFixed(2).replace('.', ',')})</span>
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
