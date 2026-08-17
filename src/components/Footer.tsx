import React from 'react';
import { Dumbbell, Share2, Phone, Mail, Clock, Instagram, Facebook, ShieldCheck } from 'lucide-react';
import { GymInfo } from '../types';

interface FooterProps {
  gymInfo: GymInfo;
  onOpenShareModal: () => void;
  onOpenAdminModal: () => void;
  onNavigate: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  gymInfo,
  onOpenShareModal,
  onOpenAdminModal,
  onNavigate,
}) => {
  return (
    <footer className="bg-[#0a0a0a] text-[#f5f2ed]/60 text-xs border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#d4ff00] flex items-center justify-center text-black font-bold">
                <Dumbbell className="w-4 h-4 transform -rotate-12" />
              </div>
              <span className="text-xl font-serif italic text-white">
                Titan Academy
              </span>
            </div>

            <p className="text-white/60 text-xs leading-relaxed max-w-sm font-light">
              {gymInfo.slogan} A referência para treinos com diária flexível, assinaturas sem contrato de fidelidade e suplementação de ponta.
            </p>

            <button
              onClick={onOpenShareModal}
              className="inline-flex items-center gap-2 bg-[#181818] text-[#d4ff00] border border-white/10 hover:border-[#d4ff00] font-bold px-4 py-2.5 text-xs uppercase tracking-widest transition-all cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Gerar & Compartilhar Link</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold uppercase tracking-widest text-[10px]">Navegação Rápida</h4>
            <ul className="space-y-2 text-white/60">
              <li>
                <button onClick={() => onNavigate('planos')} className="hover:text-[#d4ff00] transition-colors cursor-pointer">
                  • Planos e Diárias
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('loja')} className="hover:text-[#d4ff00] transition-colors cursor-pointer">
                  • Loja de Suplementos (Whey & Creatina)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculadora')} className="hover:text-[#d4ff00] transition-colors cursor-pointer">
                  • Calculadora FIT de Proteínas
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('comunidade')} className="hover:text-[#d4ff00] transition-colors cursor-pointer">
                  • Comunidade & Depoimentos
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold uppercase tracking-widest text-[10px]">Atendimento</h4>
            <ul className="space-y-2 text-white/60 font-mono text-[11px]">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#d4ff00] flex-shrink-0" />
                <span>Telefone: {gymInfo.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#d4ff00] flex-shrink-0" />
                <span>{gymInfo.email}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold uppercase tracking-widest text-[10px]">Funcionamento</h4>
            <ul className="space-y-1.5 text-white/60 font-mono text-[10px]">
              <li>{gymInfo.openingHours.weekdays}</li>
              <li>{gymInfo.openingHours.saturday}</li>
              <li>{gymInfo.openingHours.sunday}</li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & admin entry */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-[10px] uppercase font-mono">
          <p>© {new Date().getFullYear()} {gymInfo.name}. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={onOpenAdminModal}
              className="text-white/60 hover:text-[#d4ff00] font-bold transition-colors cursor-pointer"
            >
              Painel do Gerente
            </button>
            <span>•</span>
            <span>Segurança Pix & SSL Ativados</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
