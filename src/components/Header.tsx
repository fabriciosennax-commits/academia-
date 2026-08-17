import React, { useState } from 'react';
import { ShoppingBag, Share2, Dumbbell, Menu, X, Shield, Calculator, Sparkles, Users, QrCode } from 'lucide-react';
import { GymInfo } from '../types';

interface HeaderProps {
  gymInfo: GymInfo;
  cartCount: number;
  onOpenCart: () => void;
  onOpenShareModal: () => void;
  onOpenAdminModal: () => void;
  onOpenQuickPixModal: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  gymInfo,
  cartCount,
  onOpenCart,
  onOpenShareModal,
  onOpenAdminModal,
  onOpenQuickPixModal,
  activeSection,
  setActiveSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'planos', label: 'Planos & Assinaturas' },
    { id: 'loja', label: 'Suplementos & Produtos' },
    { id: 'calculadora', label: 'Calculadora FIT', icon: Calculator },
    { id: 'comunidade', label: 'Comunidade', icon: Users },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 text-[#f5f2ed]">
      {/* Top Notification Bar */}
      <div className="bg-[#d4ff00] text-black px-4 py-1.5 text-xs font-bold uppercase tracking-wider flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-center md:text-left">
          <span className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Matrícula Zero no Plano VIP! 10% OFF em Suplementos Titan.</span>
          </span>
          <div className="hidden md:flex items-center gap-6 text-[11px] font-mono">
            <span>Atendimento: {gymInfo.phone}</span>
            <span>{gymInfo.openingHours.weekdays}</span>
          </div>
        </div>
      </div>

      {/* Main Nav Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-[#d4ff00] rounded-sm flex items-center justify-center text-black font-black text-xl italic group-hover:scale-105 transition-transform">
              <Dumbbell className="w-5 h-5 transform -rotate-12" />
            </div>
            <div>
              <span className="text-xl font-serif italic tracking-tighter text-white block leading-none">
                TITAN <span className="font-sans not-italic font-light opacity-50">ACADEMY</span>
              </span>
              <span className="text-[9px] text-[#d4ff00] font-bold tracking-[0.2em] uppercase block mt-0.5">
                Elite Gym & Fitness
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-widest font-medium text-white/70">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`py-2 transition-all flex items-center gap-1.5 cursor-pointer hover:text-[#d4ff00] ${
                    isActive
                      ? 'text-[#d4ff00] border-b-2 border-[#d4ff00] font-bold'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Pix QR Code Button */}
            <button
              onClick={onOpenQuickPixModal}
              className="flex items-center gap-1.5 bg-[#181818] hover:bg-[#222] text-[#d4ff00] border border-[#d4ff00]/60 px-3 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all active:scale-95 cursor-pointer shadow-sm"
              title="Gerar QR Code Pix de Pagamento Online"
            >
              <QrCode className="w-4 h-4" />
              <span className="hidden sm:inline">Pix QR Code</span>
            </button>

            {/* Share Site Button */}
            <button
              onClick={onOpenShareModal}
              className="flex items-center gap-2 bg-[#111111] hover:bg-[#181818] text-white/80 hover:text-white border border-white/10 px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all active:scale-95 cursor-pointer"
              title="Compartilhar Link do Site"
            >
              <Share2 className="w-4 h-4 text-[#d4ff00]" />
              <span className="hidden md:inline">Compartilhar</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center justify-center p-2.5 rounded-sm bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold transition-all active:scale-95 cursor-pointer"
              title="Ver Carrinho de Compras"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-white text-black text-[10px] font-mono font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0a0a0a] shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Trigger Button */}
            <button
              onClick={onOpenAdminModal}
              className="p-2.5 rounded-sm bg-[#111111] hover:bg-[#181818] text-white/60 hover:text-white border border-white/10 transition-colors cursor-pointer"
              title="Painel de Gerenciamento do Dono"
            >
              <Shield className="w-4 h-4" />
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 text-white/80 hover:text-white rounded-sm bg-[#111111] border border-white/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0c0c] border-b border-white/10 px-4 py-5 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="w-full text-left px-4 py-3 text-xs uppercase tracking-widest font-bold text-white/80 hover:text-[#d4ff00] hover:bg-[#141414] transition-colors flex items-center justify-between"
            >
              <span>{item.label}</span>
            </button>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuickPixModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#d4ff00] text-black px-4 py-3 rounded-sm font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              Pagamento Pix QR Code
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenShareModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#181818] text-[#d4ff00] border border-[#d4ff00]/40 px-4 py-3 rounded-sm font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              Compartilhar Site
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
