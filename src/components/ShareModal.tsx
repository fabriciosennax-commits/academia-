import React, { useState } from 'react';
import { Share2, Copy, Check, QrCode, X, ExternalLink, Dumbbell, ShoppingBag, Sparkles } from 'lucide-react';
import { getCurrentAppUrl, copyToClipboard, shareContent } from '../utils/shareUtils';
import { Plan, Product, GymInfo } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  gymInfo: GymInfo;
  plans: Plan[];
  products: Product[];
  onTriggerToast: (msg: string) => void;
  initialPlanId?: string;
  initialProductId?: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  gymInfo,
  plans,
  products,
  onTriggerToast,
  initialPlanId,
  initialProductId,
}) => {
  const [shareType, setShareType] = useState<'site' | 'plan' | 'product'>('site');
  const [selectedPlanId, setSelectedPlanId] = useState<string>(initialPlanId || plans[0]?.id || 'anual-vip');
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProductId || products[0]?.id || 'whey-titan-100');
  const [copied, setCopied] = useState<boolean>(false);
  const [showQr, setShowQr] = useState<boolean>(false);

  if (!isOpen) return null;

  const baseUrl = getCurrentAppUrl();

  let targetUrl = baseUrl;
  let shareTitle = `${gymInfo.name} - Matrícula e Suplementos`;
  let shareText = `Venha treinar na ${gymInfo.name}! Confira os planos e produtos de suplementação:`;

  if (shareType === 'plan') {
    const p = plans.find((item) => item.id === selectedPlanId);
    targetUrl = `${baseUrl}?plan=${encodeURIComponent(selectedPlanId)}`;
    if (p) {
      shareTitle = `Plano ${p.name} - ${gymInfo.name}`;
      shareText = `Confira o ${p.name} por R$ ${p.price.toFixed(2).replace('.', ',')}/${p.cycle === 'diaria' ? 'dia' : 'mês'} na ${gymInfo.name}!`;
    }
  } else if (shareType === 'product') {
    const prod = products.find((item) => item.id === selectedProductId);
    targetUrl = `${baseUrl}?product=${encodeURIComponent(selectedProductId)}`;
    if (prod) {
      shareTitle = `${prod.name} - ${gymInfo.name}`;
      shareText = `Compre ${prod.name} por apenas R$ ${prod.price.toFixed(2).replace('.', ',')} na loja da ${gymInfo.name}!`;
    }
  }

  const handleCopy = async () => {
    const ok = await copyToClipboard(targetUrl);
    if (ok) {
      setCopied(true);
      onTriggerToast('Link copiado para a área de transferência!');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleNativeShare = async () => {
    await shareContent({
      title: shareTitle,
      text: shareText,
      url: targetUrl,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#111111] border border-white/10 max-w-lg w-full p-6 sm:p-8 space-y-6 relative text-[#f5f2ed] my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white p-2 bg-[#181818] border border-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-1">
          <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.3em] mb-1 block">
            Compartilhar
          </span>
          <h3 className="text-xl font-serif italic text-white">
            Link Direto de Divulgação
          </h3>
          <p className="text-xs text-white/60 font-light">
            Compartilhe com alunos, amigos ou em campanhas de marketing.
          </p>
        </div>

        {/* Share Target Selector */}
        <div className="grid grid-cols-3 gap-2 p-1 bg-[#181818] border border-white/10">
          <button
            onClick={() => setShareType('site')}
            className={`py-2 px-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              shareType === 'site'
                ? 'bg-[#d4ff00] text-black'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Site Geral
          </button>
          <button
            onClick={() => setShareType('plan')}
            className={`py-2 px-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              shareType === 'plan'
                ? 'bg-[#d4ff00] text-black'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Ver Plano
          </button>
          <button
            onClick={() => setShareType('product')}
            className={`py-2 px-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              shareType === 'product'
                ? 'bg-[#d4ff00] text-black'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Ver Produto
          </button>
        </div>

        {/* Specific Plan Selector */}
        {shareType === 'plan' && (
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block">Selecione o Plano:</label>
            <select
              value={selectedPlanId}
              onChange={(e) => setSelectedPlanId(e.target.value)}
              className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
            >
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} - R$ {p.price.toFixed(2).replace('.', ',')}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Specific Product Selector */}
        {shareType === 'product' && (
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block">Selecione o Produto:</label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} - R$ {p.price.toFixed(2).replace('.', ',')}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Link Output Display Box */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-wider font-bold text-white/60 block">Seu Link Exclusivo:</label>
          <div className="flex items-center gap-2 bg-[#181818] border border-white/10 p-2.5">
            <input
              type="text"
              readOnly
              value={targetUrl}
              className="w-full bg-transparent text-xs text-[#d4ff00] font-mono focus:outline-none select-all overflow-hidden text-ellipsis whitespace-nowrap"
            />
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 bg-[#d4ff00] hover:bg-[#c2ed00] text-black px-3 py-2 text-xs font-bold uppercase tracking-widest flex-shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copiado!' : 'Copiar'}</span>
            </button>
          </div>
        </div>

        {/* Quick Action Share Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-3 px-4 text-xs uppercase tracking-widest transition-all cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span>Copiar Link</span>
          </button>

          <button
            onClick={handleNativeShare}
            className="flex items-center justify-center gap-2 bg-[#181818] hover:bg-[#222] text-white border border-white/20 font-bold py-3 px-4 text-xs uppercase tracking-widest cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-[#d4ff00]" />
            <span>Compartilhar</span>
          </button>
        </div>

        {/* QR Code Toggle */}
        <div className="pt-2 border-t border-white/10">
          <button
            onClick={() => setShowQr(!showQr)}
            className="w-full flex items-center justify-center gap-2 text-xs uppercase font-mono tracking-wider text-white/60 hover:text-[#d4ff00] py-2 cursor-pointer"
          >
            <QrCode className="w-4 h-4" />
            <span>{showQr ? 'Ocultar QR Code' : 'Exibir QR Code para Impressão'}</span>
          </button>

          {showQr && (
            <div className="mt-3 p-4 bg-[#181818] border border-white/10 flex flex-col items-center justify-center space-y-3 text-center">
              <div className="p-3 bg-white">
                <svg className="w-36 h-36" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="100" height="100" fill="white" />
                  <path d="M10 10H40V40H10V10ZM16 16V34H34V16H16ZM22 22H28V28H22V22Z" fill="black" />
                  <path d="M60 10H90V40H60V10ZM66 16V34H84V16H66ZM72 22H78V28H72V22Z" fill="black" />
                  <path d="M10 60H40V90H10V60ZM16 66V84H34V66H16ZM22 72H28V78H22V72Z" fill="black" />
                  <rect x="50" y="50" width="10" height="10" fill="black" />
                  <rect x="70" y="50" width="15" height="10" fill="black" />
                  <rect x="50" y="70" width="10" height="20" fill="black" />
                  <rect x="70" y="75" width="20" height="15" fill="black" />
                  <rect x="85" y="60" width="5" height="10" fill="black" />
                </svg>
              </div>
              <span className="text-[10px] text-white/50 font-mono">
                Escaneie com a câmera do celular para abrir
              </span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
