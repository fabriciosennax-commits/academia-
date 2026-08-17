import React, { useState } from 'react';
import { X, QrCode, Copy, Check, CheckCircle2, Dumbbell, Sparkles, RefreshCw, Zap } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { GymInfo } from '../types';
import { generateSimulatedPixPayload, copyToClipboard } from '../utils/shareUtils';

interface QuickPixModalProps {
  isOpen: boolean;
  onClose: () => void;
  gymInfo: GymInfo;
  onTriggerToast: (msg: string) => void;
}

export const QuickPixModal: React.FC<QuickPixModalProps> = ({
  isOpen,
  onClose,
  gymInfo,
  onTriggerToast,
}) => {
  const [amount, setAmount] = useState<number>(35);
  const [customDescription, setCustomDescription] = useState<string>('Diária Avulsa Titan');
  const [copied, setCopied] = useState<boolean>(false);
  const [confirmed, setConfirmed] = useState<boolean>(false);

  if (!isOpen) return null;

  const pixPayload = generateSimulatedPixPayload(amount, gymInfo.pixKey, gymInfo.name);

  const presetAmounts = [
    { label: 'Diária Avulsa', value: 35, desc: 'Acesso 1 dia livre' },
    { label: 'Passe Semanal', value: 89, desc: '7 dias ilimitados' },
    { label: 'Mensal Titan', value: 119, desc: 'Plano Sem Fidelidade' },
    { label: 'Combo Whey+Creatina', value: 189, desc: 'Suplementos Pós-Treino' },
  ];

  const handleCopyPix = async () => {
    const ok = await copyToClipboard(pixPayload);
    if (ok) {
      setCopied(true);
      onTriggerToast('Código Pix Copia e Cola copiado com sucesso!');
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleSimulatePayment = () => {
    setConfirmed(true);
    onTriggerToast('Pagamento confirmado via QR Code Pix!');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#111111] border border-[#d4ff00]/40 max-w-md w-full p-6 space-y-6 relative text-[#f5f2ed] shadow-2xl my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white p-1 rounded-sm bg-[#181818] border border-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="p-2.5 bg-[#d4ff00] text-black rounded-sm">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-serif italic text-white leading-tight">
              Pagamento Online via QR Code
            </h2>
            <p className="text-xs text-white/60 font-mono mt-0.5">
              Chave Pix Ativa • Instantâneo & Sem Taxas
            </p>
          </div>
        </div>

        {!confirmed ? (
          <div className="space-y-5">
            {/* Quick Amount Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono font-bold uppercase text-white/60 block">
                Selecione ou edite o valor do Pix:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {presetAmounts.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setAmount(preset.value);
                      setCustomDescription(preset.label);
                    }}
                    className={`p-2.5 text-left border cursor-pointer transition-all ${
                      amount === preset.value
                        ? 'bg-[#181818] border-[#d4ff00] text-[#d4ff00]'
                        : 'bg-[#151515] border-white/10 text-white/70 hover:text-white'
                    }`}
                  >
                    <span className="text-xs font-bold block">{preset.label}</span>
                    <span className="text-[10px] font-mono text-[#d4ff00]">R$ {preset.value},00</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Amount Field */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-white/60 block mb-1">
                  Valor (R$)
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                  className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-xs font-mono text-[#d4ff00] focus:outline-none focus:border-[#d4ff00]"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-white/60 block mb-1">
                  Identificação / Motivo
                </label>
                <input
                  type="text"
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
                />
              </div>
            </div>

            {/* Functional QR Code Display */}
            <div className="p-4 bg-[#181818] border border-white/10 space-y-3 text-center rounded-sm">
              <div className="flex items-center justify-between text-[10px] font-mono border-b border-white/10 pb-2">
                <span className="text-white/60">Destinatário: <strong>{gymInfo.name}</strong></span>
                <span className="text-[#d4ff00] font-bold flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-current" />
                  Online
                </span>
              </div>

              {/* QR Code SVG */}
              <div className="p-3 bg-white inline-block mx-auto border-2 border-[#d4ff00] shadow-md rounded-sm">
                <QRCodeSVG
                  value={pixPayload}
                  size={180}
                  level="M"
                  includeMargin={true}
                  bgColor="#ffffff"
                  fgColor="#000000"
                />
              </div>

              <p className="text-[11px] text-white/70 font-mono">
                Valor Total: <strong className="text-[#d4ff00] text-sm">R$ {amount.toFixed(2).replace('.', ',')}</strong>
              </p>

              {/* Pix Copia e Cola Input & Copy Button */}
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-mono font-bold text-white/50 block text-left">
                  Código Pix Copia e Cola (EMV Standard):
                </label>
                <div className="flex items-center gap-2 bg-black border border-white/10 p-2 text-left font-mono">
                  <input
                    type="text"
                    readOnly
                    value={pixPayload}
                    className="w-full bg-transparent text-[10px] text-white/70 focus:outline-none overflow-hidden text-ellipsis whitespace-nowrap"
                  />
                  <button
                    onClick={handleCopyPix}
                    className="bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold px-3 py-1.5 text-xs uppercase flex items-center gap-1 flex-shrink-0 cursor-pointer transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiado!' : 'Copiar Pix'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Confirm Simulated Button */}
            <button
              onClick={handleSimulatePayment}
              className="w-full bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-3.5 px-6 text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Já Fiz o Pagamento no Banco</span>
            </button>
          </div>
        ) : (
          /* Confirmation View */
          <div className="space-y-5 text-center py-4">
            <div className="inline-flex p-3 bg-[#d4ff00]/10 text-[#d4ff00] border border-[#d4ff00]/30 rounded-full">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-serif italic text-white">Pagamento Confirmado!</h3>
              <p className="text-xs text-white/60 font-mono mt-1">
                A catraca e seu acesso ao treino já estão liberados.
              </p>
            </div>

            <div className="p-4 bg-[#181818] border border-white/10 text-left text-xs font-mono space-y-2">
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span className="text-white/50">Item:</span>
                <span className="text-white font-bold">{customDescription}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span className="text-white/50">Valor Pago:</span>
                <span className="text-[#d4ff00] font-bold">R$ {amount.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Método:</span>
                <span className="text-white">Pix Online (QR Code)</span>
              </div>
            </div>

            <button
              onClick={() => {
                setConfirmed(false);
                onClose();
              }}
              className="w-full bg-[#181818] hover:bg-[#222] text-white font-bold py-3 px-6 text-xs uppercase tracking-widest border border-white/20 transition-colors cursor-pointer"
            >
              Fechar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
