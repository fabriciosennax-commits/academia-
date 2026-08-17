import React, { useState } from 'react';
import { ShoppingBag, X, Trash2, Plus, Minus, Tag, ArrowRight, Dumbbell, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: (appliedDiscount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [coupon, setCoupon] = useState<string>('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string>('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  let discountRate = 0;
  if (appliedCoupon === 'TITAN10' || appliedCoupon === 'PRIMEIROTREINO') {
    discountRate = 0.10; // 10% OFF
  } else if (appliedCoupon === 'VIP15') {
    discountRate = 0.15; // 15% OFF
  }

  const discountAmount = subtotal * discountRate;
  const total = subtotal - discountAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = coupon.trim().toUpperCase();
    if (code === 'TITAN10' || code === 'PRIMEIROTREINO' || code === 'VIP15') {
      setAppliedCoupon(code);
      setCoupon('');
    } else {
      setCouponError('Cupom inválido. Tente TITAN10 para 10% de desconto!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex justify-end">
      <div className="bg-[#0a0a0a] border-l border-white/10 w-full max-w-md h-full flex flex-col justify-between text-[#f5f2ed] shadow-2xl animate-slide-left">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#111111]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#d4ff00]" />
            <h3 className="text-sm font-serif italic text-white">Carrinho de Compras</h3>
            <span className="bg-[#d4ff00] text-black text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider font-mono">
              {items.length} {items.length === 1 ? 'item' : 'itens'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-white/60 hover:text-white bg-[#181818] border border-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body - Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-white/40">
              <div className="p-4 bg-[#141414] border border-white/10">
                <ShoppingBag className="w-8 h-8 text-white/30" />
              </div>
              <div>
                <p className="font-serif italic text-white text-base">Seu carrinho está vazio</p>
                <p className="text-xs text-white/50 font-light mt-1">
                  Adicione uma diária, mensalidade ou suplemento da loja.
                </p>
              </div>
            </div>
          ) : (
            items.map((item) => {
              const isPlan = item.type === 'plan';
              const title = isPlan ? item.plan?.name : item.product?.name;
              const img = isPlan
                ? 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=300&auto=format&fit=crop'
                : item.product?.image;

              return (
                <div
                  key={item.id}
                  className="bg-[#141414] p-4 border border-white/10 flex gap-4 items-center"
                >
                  {/* Thumbnail */}
                  <div className="w-14 h-14 bg-[#1a1a1a] border border-white/5 p-1 flex items-center justify-center flex-shrink-0">
                    <img
                      src={img}
                      alt={title}
                      className="max-h-full max-w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 space-y-1">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#d4ff00] block">
                      {isPlan ? 'Plano / Assinatura' : 'Suplemento / Produto'}
                    </span>
                    <h4 className="font-bold text-xs text-white line-clamp-1">{title}</h4>

                    {item.selectedOption?.flavor && (
                      <span className="text-[10px] text-white/50 font-light block">
                        Sabor: {item.selectedOption.flavor}
                      </span>
                    )}

                    {item.selectedOption?.size && (
                      <span className="text-[10px] text-white/50 font-light block">
                        Opção: {item.selectedOption.size}
                      </span>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-mono font-bold text-[#d4ff00]">
                        R$ {(item.unitPrice * item.quantity).toFixed(2).replace('.', ',')}
                      </span>

                      {/* Quantity Controls */}
                      {!isPlan && (
                        <div className="flex items-center gap-2 bg-[#1a1a1a] px-2 py-0.5 border border-white/10 font-mono">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="text-white/60 hover:text-white cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="text-white/60 hover:text-white cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-1.5 text-white/40 hover:text-red-400 transition-colors cursor-pointer"
                    title="Remover item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Footer & Checkout */}
        {items.length > 0 && (
          <div className="p-6 bg-[#111111] border-t border-white/10 space-y-4">
            
            {/* Coupon Code Input */}
            <form onSubmit={handleApplyCoupon} className="space-y-1">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="text"
                    placeholder="Cupom (ex: TITAN10)"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    className="w-full bg-[#181818] border border-white/10 pl-9 pr-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#d4ff00] uppercase font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#181818] hover:bg-[#222] text-white px-3 py-2 text-xs uppercase font-bold tracking-wider border border-white/20 transition-colors cursor-pointer"
                >
                  Aplicar
                </button>
              </div>

              {appliedCoupon && (
                <div className="text-[10px] text-[#d4ff00] font-mono flex items-center gap-1 pt-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Cupom {appliedCoupon} ativo!</span>
                </div>
              )}

              {couponError && (
                <div className="text-[10px] text-red-400 font-mono pt-1">
                  {couponError}
                </div>
              )}
            </form>

            {/* Calculations Summary */}
            <div className="space-y-2 text-xs border-t border-white/10 pt-3 font-mono">
              <div className="flex justify-between text-white/60">
                <span>Subtotal:</span>
                <span className="text-white">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-[#d4ff00]">
                  <span>Desconto:</span>
                  <span>- R$ {discountAmount.toFixed(2).replace('.', ',')}</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
                <span className="uppercase font-sans font-bold">Total:</span>
                <span className="text-[#d4ff00] text-base">R$ {total.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>

            {/* Checkout Trigger Button */}
            <button
              onClick={() => onProceedToCheckout(discountAmount)}
              className="w-full bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-4 px-6 text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <span>Finalizar & Gerar Pix</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
