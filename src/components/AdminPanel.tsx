import React, { useState } from 'react';
import { Shield, X, Plus, Package } from 'lucide-react';
import { Order, GymInfo, Product, Plan, ProductCategory } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  gymInfo: GymInfo;
  onUpdateGymInfo: (info: GymInfo) => void;
  orders: Order[];
  onAddProduct: (prod: Product) => void;
  onAddPlan: (plan: Plan) => void;
  onTriggerToast: (msg: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  gymInfo,
  onUpdateGymInfo,
  orders,
  onAddProduct,
  onAddPlan,
  onTriggerToast,
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'orders' | 'new-product' | 'new-plan'>('info');

  // Gym Info Form
  const [infoForm, setInfoForm] = useState<GymInfo>(gymInfo);

  // New Product Form
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<ProductCategory>('whey');
  const [newProdPrice, setNewProdPrice] = useState('89.90');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdFlavors, setNewProdFlavors] = useState('Chocolate, Baunilha');

  // New Plan Form
  const [newPlanName, setNewPlanName] = useState('');
  const [newPlanCycle, setNewPlanCycle] = useState<'diaria' | 'mensal' | 'anual'>('mensal');
  const [newPlanPrice, setNewPlanPrice] = useState('99.90');
  const [newPlanDesc, setNewPlanDesc] = useState('');
  const [newPlanFeatures, setNewPlanFeatures] = useState('Acesso total, Armário incluso');

  if (!isOpen) return null;

  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGymInfo(infoForm);
    onTriggerToast('Informações da academia atualizadas com sucesso!');
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName) return;

    const created: Product = {
      id: `prod-custom-${Date.now()}`,
      name: newProdName,
      category: newProdCategory,
      price: parseFloat(newProdPrice) || 50,
      rating: 5.0,
      reviewsCount: 1,
      image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?q=80&w=800&auto=format&fit=crop',
      description: newProdDesc || 'Produto oficial Titan Fitness.',
      options: {
        flavors: newProdFlavors.split(',').map((s) => s.trim()).filter(Boolean),
      },
      inStock: true,
      badge: 'Novo',
    };

    onAddProduct(created);
    onTriggerToast(`Produto "${newProdName}" adicionado à loja!`);
    setNewProdName('');
    setNewProdDesc('');
  };

  const handleCreatePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlanName) return;

    const created: Plan = {
      id: `plan-custom-${Date.now()}`,
      name: newPlanName,
      cycle: newPlanCycle,
      price: parseFloat(newPlanPrice) || 99,
      description: newPlanDesc || 'Plano customizado.',
      features: newPlanFeatures.split(',').map((f) => f.trim()).filter(Boolean),
      badge: 'Especial',
    };

    onAddPlan(created);
    onTriggerToast(`Plano "${newPlanName}" adicionado!`);
    setNewPlanName('');
    setNewPlanDesc('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#111111] border border-white/10 max-w-2xl w-full p-6 sm:p-8 space-y-6 relative text-[#f5f2ed] my-8">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white p-2 bg-[#181818] border border-white/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1">
          <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.3em] block">
            Administração
          </span>
          <h3 className="text-xl font-serif italic text-white">Painel do Gerente</h3>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="grid grid-cols-4 gap-2 p-1 bg-[#181818] border border-white/10 text-xs font-mono uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('info')}
            className={`py-2 transition-all cursor-pointer ${
              activeTab === 'info' ? 'bg-[#d4ff00] text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Dados
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-2 transition-all cursor-pointer ${
              activeTab === 'orders' ? 'bg-[#d4ff00] text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Pedidos ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('new-product')}
            className={`py-2 transition-all cursor-pointer ${
              activeTab === 'new-product' ? 'bg-[#d4ff00] text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            + Produto
          </button>
          <button
            onClick={() => setActiveTab('new-plan')}
            className={`py-2 transition-all cursor-pointer ${
              activeTab === 'new-plan' ? 'bg-[#d4ff00] text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            + Plano
          </button>
        </div>

        {/* TAB: GYM INFO */}
        {activeTab === 'info' && (
          <form onSubmit={handleSaveInfo} className="space-y-4 text-xs font-mono">
            <div>
              <label className="text-[10px] uppercase text-white/60 block mb-1">Nome da Academia</label>
              <input
                type="text"
                value={infoForm.name}
                onChange={(e) => setInfoForm({ ...infoForm, name: e.target.value })}
                className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase text-white/60 block mb-1">WhatsApp Pedidos</label>
                <input
                  type="text"
                  value={infoForm.whatsapp}
                  onChange={(e) => setInfoForm({ ...infoForm, whatsapp: e.target.value })}
                  className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase text-white/60 block mb-1">Chave Pix</label>
                <input
                  type="text"
                  value={infoForm.pixKey}
                  onChange={(e) => setInfoForm({ ...infoForm, pixKey: e.target.value })}
                  className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-3 uppercase tracking-widest cursor-pointer font-sans"
            >
              Salvar Alterações
            </button>
          </form>
        )}

        {/* TAB: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-3 max-h-80 overflow-y-auto text-xs font-mono">
            {orders.length === 0 ? (
              <p className="text-center py-8 text-white/40">Nenhum pedido registrado ainda nesta sessão.</p>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="p-3 bg-[#181818] border border-white/10 space-y-1">
                  <div className="flex justify-between font-bold text-[#d4ff00]">
                    <span>{ord.id} - {ord.customer.name}</span>
                    <span>R$ {ord.total.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="text-white/60 flex justify-between text-[11px]">
                    <span>Tel: {ord.customer.phone}</span>
                    <span>Status: {ord.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB: NEW PRODUCT */}
        {activeTab === 'new-product' && (
          <form onSubmit={handleCreateProduct} className="space-y-3 text-xs font-mono">
            <div>
              <label className="text-[10px] uppercase text-white/60 block mb-1">Nome do Produto *</label>
              <input
                type="text"
                required
                placeholder="Ex: Creatina Turbo 500g"
                value={newProdName}
                onChange={(e) => setNewProdName(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase text-white/60 block mb-1">Categoria</label>
                <select
                  value={newProdCategory}
                  onChange={(e) => setNewProdCategory(e.target.value as ProductCategory)}
                  className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
                >
                  <option value="whey">Whey Protein</option>
                  <option value="creatine">Creatina</option>
                  <option value="bars">Barrinhas & Snacks</option>
                  <option value="preworkout">Pré-Treinos</option>
                  <option value="accessories">Acessórios</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase text-white/60 block mb-1">Preço (R$) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase text-white/60 block mb-1">Sabores (vírgula)</label>
              <input
                type="text"
                placeholder="Chocolate, Morango, Baunilha"
                value={newProdFlavors}
                onChange={(e) => setNewProdFlavors(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-3 uppercase tracking-widest cursor-pointer font-sans"
            >
              Adicionar Produto
            </button>
          </form>
        )}

        {/* TAB: NEW PLAN */}
        {activeTab === 'new-plan' && (
          <form onSubmit={handleCreatePlan} className="space-y-3 text-xs font-mono">
            <div>
              <label className="text-[10px] uppercase text-white/60 block mb-1">Nome do Plano *</label>
              <input
                type="text"
                required
                placeholder="Ex: Plano Semestral Student"
                value={newPlanName}
                onChange={(e) => setNewPlanName(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase text-white/60 block mb-1">Ciclo</label>
                <select
                  value={newPlanCycle}
                  onChange={(e) => setNewPlanCycle(e.target.value as any)}
                  className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
                >
                  <option value="diaria">Diária</option>
                  <option value="mensal">Mensalidade</option>
                  <option value="anual">Anual</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase text-white/60 block mb-1">Preço (R$) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={newPlanPrice}
                  onChange={(e) => setNewPlanPrice(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase text-white/60 block mb-1">Benefícios (vírgula)</label>
              <input
                type="text"
                placeholder="Acesso total, Armário incluso"
                value={newPlanFeatures}
                onChange={(e) => setNewPlanFeatures(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 px-3 py-2 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#d4ff00] hover:bg-[#c2ed00] text-black font-bold py-3 uppercase tracking-widest cursor-pointer font-sans"
            >
              Publicar Plano
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
