import React, { useState } from 'react';
import { X, CheckCircle2, QrCode, CreditCard, FileText, Copy, ShieldCheck, Dumbbell, Sparkles, ArrowRight, Check, RefreshCw } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { CartItem, CustomerDetails, PaymentMethod, Order, GymInfo } from '../types';
import { generateSimulatedPixPayload, copyToClipboard } from '../utils/shareUtils';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  gymInfo: GymInfo;
  onOrderCompleted: (order: Order) => void;
  onTriggerToast: (msg: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  discount,
  total,
  gymInfo,
  onOrderCompleted,
  onTriggerToast,
}) => {
  const [step, setStep] = useState<'details' | 'payment' | 'confirmation'>('details');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  
  // Customer Form State
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    unitPreferred: 'Unidade Paulista (Flagship)',
  });

  // Credit Card Form State
  const [cardInfo, setCardInfo] = useState({
    number: '',
    holder: '',
    expiry: '',
    cvv: '',
    installments: '1',
  });

  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [copiedPix, setCopiedPix] = useState(false);

  if (!isOpen) return null;

  const pixPayload = generateSimulatedPixPayload(total, gymInfo.pixKey);

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.name || !customer.phone || !customer.email) {
      onTriggerToast('Por favor preencha Nome, Telefone e E-mail!');
      return;
    }
    setStep('payment');
  };

  const handleFinalizePayment = () => {
    const newOrder: Order = {
      id: `TITAN-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customer,
      items,
      subtotal,
      discount,
      total,
      paymentMethod,
      status: paymentMethod === 'credit_card' ? 'Pago' : 'Aguardando Pagamento',
      pixCode: pixPayload,
    };

    setCreatedOrder(newOrder);
    onOrderCompleted(newOrder);
    setStep('confirmation');
  };

  const handleCopyPix = async () => {
    const ok = await copyToClipboard(pixPayload);
    if (ok) {
      setCopiedPix(true);
      onTriggerToast('Código Pix Copia e Cola copiado para a área de transferência!');
      setTimeout(() => setCopiedPix(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#111111] border border-white/10 max-w-xl w-full p-6 sm:p-8 space-y-6 relative text-[#f5f2ed] my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white p-2 bg-[#181818] border border-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Steps Progress */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#d4ff00]">
            <span className={step === 'details' ? 'text-[#d4ff00]' : 'text-white/40'}>1. Identificação</span>
            <span className={step === 'payment' ? 'text-[#d4ff00]' : 'text-white/40'}>2. Pagamento</span>
            <span className={step === 'confirmation' ? 'text-[#d4ff00]' : 'text-white/40'}>3. Ativação</span>
          </div>

          <div className="w-full bg-[#181818] h-1 border border-white/10">
            <div
              className="bg-[#d4ff00] h-full transition-all duration-300"
              style={{
                width: step === 'details' ? '33%' : step === 'payment' ? '66%' : '100%',
              }}
            />
          </div>
        </div>

        {/* STEP 1: CUSTOMER DETAILS */}
        {step === 'details' && (
          <form onSubmit={handleProceedToPayment} className="space-y-4">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-xl font-serif italic text-white">Identificação do Aluno</h3>
              <p className="text-xs text-white/60 font-light">Preencha os dados para liberação do acesso e emissão de comprovante.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/60 block mb-1">Nome Completo *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Carlos Eduardo Silva"
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  className="w-full bg-[#181818] border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/60 block mb-1">Telefone de Contato *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 99999-8888"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    className="w-full bg-[#181818] border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/60 block mb-1">E-mail *</label>
                  <input
                    type="email"
                    required
                    placeholder="seu.email@exemplo.com"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full bg-[#181818] border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/60 block mb-1">CPF (Liberar Catraca / Identificação)</label>
                <input
                  type="text"
                  placeholder="000.000.000-00"
                  value={customer.cpf}
                  onChange={(e) => setCustomer({ ...customer, cpf: e.target.value })}
                  className="w-full bg-[#181818] border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
                />
              </div>
            </div>

            {/* Order Total Quick Summary */}
            <div className="p-4 bg-[#181818] border border-white/10 flex items-center justify-between font-mono">
              <div>
                <span className="text-[10px] text-white/50 uppercase block">Total do Pedido</span>
                <span className="text-xs text-white/80">{items.length} itens inclusos</span>
              </div>
              <span className="text-lg font-bold text-[#d4ff00]">R$ {total.toFixed(2).replace('.', ',')}</span>
            </div>

            <button
              type="submit"
              className="w-full bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-3.5 px-6 text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <span>Continuar para Pagamento</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: PAYMENT METHOD */}
        {step === 'payment' && (
          <div className="space-y-5">
            <div className="border-b border-white/10 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-serif italic text-white">Forma de Pagamento</h3>
                <p className="text-xs text-white/60 font-light">Ativação instantânea pós-confirmação.</p>
              </div>
              <button
                onClick={() => setStep('details')}
                className="text-xs text-[#d4ff00] font-bold hover:underline cursor-pointer"
              >
                Voltar
              </button>
            </div>

            {/* Payment Method Selector */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'pix', label: 'PIX (Instantâneo)', icon: QrCode, badge: 'Recomendado' },
                { id: 'credit_card', label: 'Cartão de Crédito', icon: CreditCard, badge: 'Até 12x' },
                { id: 'boleto', label: 'Boleto Bancário', icon: FileText, badge: '1 dia útil' },
              ].map((method) => {
                const Icon = method.icon;
                const isSelected = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                    className={`p-3 border text-left flex flex-col justify-between space-y-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#181818] border-[#d4ff00] text-[#d4ff00]'
                        : 'bg-[#181818] border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="w-4 h-4" />
                      <span className="text-[8px] font-mono uppercase bg-black px-1 py-0.5 text-white/60">
                        {method.badge}
                      </span>
                    </div>
                    <span className="text-xs font-bold block">{method.label}</span>
                  </button>
                );
              })}
            </div>

            {/* PIX DETAILS */}
            {paymentMethod === 'pix' && (
              <div className="p-4 bg-[#181818] border border-white/10 space-y-4 text-center">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
                  <span className="text-white/60">QR Code Pix Online:</span>
                  <span className="text-[#d4ff00] font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#d4ff00] animate-pulse"></span>
                    Válido por 15 min
                  </span>
                </div>

                <p className="text-xs text-white/70 font-light">
                  Abra o app do seu banco, escolha <strong>Pix &gt; Escanear QR Code</strong> e aponte a câmera para a imagem abaixo:
                </p>

                <div className="p-3 bg-white inline-block mx-auto border-2 border-[#d4ff00] rounded-sm shadow-lg">
                  <QRCodeSVG
                    value={pixPayload}
                    size={170}
                    level="M"
                    includeMargin={true}
                    bgColor="#ffffff"
                    fgColor="#000000"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold text-white/60 block text-left">
                    Pix Copia e Cola (BR Code EMV):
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
                      {copiedPix ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedPix ? 'Copiado!' : 'Copiar Chave'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* CREDIT CARD DETAILS */}
            {paymentMethod === 'credit_card' && (
              <div className="p-4 bg-[#181818] border border-white/10 space-y-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-white/60 block mb-1">Número do Cartão</label>
                  <input
                    type="text"
                    placeholder="4532 •••• •••• 8910"
                    value={cardInfo.number}
                    onChange={(e) => setCardInfo({ ...cardInfo, number: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-white/60 block mb-1">Validade (MM/AA)</label>
                    <input
                      type="text"
                      placeholder="12/28"
                      value={cardInfo.expiry}
                      onChange={(e) => setCardInfo({ ...cardInfo, expiry: e.target.value })}
                      className="w-full bg-[#111111] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-white/60 block mb-1">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      value={cardInfo.cvv}
                      onChange={(e) => setCardInfo({ ...cardInfo, cvv: e.target.value })}
                      className="w-full bg-[#111111] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-white/60 block mb-1">Parcelas</label>
                  <select
                    value={cardInfo.installments}
                    onChange={(e) => setCardInfo({ ...cardInfo, installments: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#d4ff00]"
                  >
                    <option value="1">1x de R$ {total.toFixed(2).replace('.', ',')} à vista</option>
                    <option value="3">3x de R$ {(total / 3).toFixed(2).replace('.', ',')} sem juros</option>
                    <option value="6">6x de R$ {(total / 6).toFixed(2).replace('.', ',')} sem juros</option>
                    <option value="12">12x de R$ {(total / 12).toFixed(2).replace('.', ',')} sem juros</option>
                  </select>
                </div>
              </div>
            )}

            {/* BOLETO DETAILS */}
            {paymentMethod === 'boleto' && (
              <div className="p-4 bg-[#181818] border border-white/10 space-y-2 text-center text-xs text-white/70">
                <p>O boleto será gerado com vencimento em 3 dias úteis.</p>
                <span className="text-[10px] text-[#d4ff00] block font-mono">
                  A liberação ocorre após a compensação bancária.
                </span>
              </div>
            )}

            <button
              onClick={handleFinalizePayment}
              className="w-full bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-4 px-6 text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirmar Pedido - R$ {total.toFixed(2).replace('.', ',')}</span>
            </button>
          </div>
        )}

        {/* STEP 3: CONFIRMATION & RECEIPT */}
        {step === 'confirmation' && createdOrder && (
          <div className="space-y-6 text-center">
            <div className="inline-flex p-3 bg-[#d4ff00]/10 text-[#d4ff00] border border-[#d4ff00]/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-serif italic text-white">Pedido Registrado!</h3>
              <p className="text-xs text-white/60 font-mono">
                Código: <strong className="text-[#d4ff00]">{createdOrder.id}</strong>
              </p>
            </div>

            {/* Summary Box */}
            <div className="p-4 bg-[#181818] border border-white/10 text-left space-y-3 text-xs font-mono">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/50">Cliente:</span>
                <span className="font-bold text-white">{createdOrder.customer.name}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/50">Status:</span>
                <span className="font-bold text-[#d4ff00]">{createdOrder.status}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/50">Total:</span>
                <span className="font-bold text-white text-sm">R$ {createdOrder.total.toFixed(2).replace('.', ',')}</span>
              </div>

              <div>
                <span className="text-white/50 block mb-1">Itens Adquiridos:</span>
                <ul className="space-y-1 text-[11px] text-white/80">
                  {createdOrder.items.map((it, idx) => (
                    <li key={idx}>
                      • {it.type === 'plan' ? it.plan?.name : it.product?.name} ({it.quantity}x)
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => {
                  copyToClipboard(`Pedido Titan: ${createdOrder.id}\nCliente: ${createdOrder.customer.name}\nTotal: R$ ${createdOrder.total.toFixed(2)}`);
                  onTriggerToast('Comprovante de pedido copiado com sucesso!');
                }}
                className="w-full bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-4 px-6 text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Copiar Comprovante de Pedido</span>
              </button>

              <button
                onClick={onClose}
                className="w-full bg-[#181818] hover:bg-[#222] text-white font-bold py-3 px-6 text-xs uppercase tracking-widest border border-white/20 transition-colors cursor-pointer"
              >
                Concluir & Voltar ao Site
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
