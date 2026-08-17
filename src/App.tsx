import React, { useState, useEffect } from 'react';
import { Plan, Product, CartItem, Order, GymInfo } from './types';
import { INITIAL_GYM_INFO, MOCK_PLANS, MOCK_PRODUCTS } from './data/mockData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PlanList } from './components/PlanList';
import { ProductStore } from './components/ProductStore';
import { FitCalculator } from './components/FitCalculator';
import { GymBranches } from './components/GymBranches';
import { ShareModal } from './components/ShareModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminPanel } from './components/AdminPanel';
import { QuickPixModal } from './components/QuickPixModal';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage } from './components/Toast';

export default function App() {
  const [gymInfo, setGymInfo] = useState<GymInfo>(() => {
    const saved = localStorage.getItem('titan_gym_info');
    return saved ? JSON.parse(saved) : INITIAL_GYM_INFO;
  });

  const [plans, setPlans] = useState<Plan[]>(() => {
    const saved = localStorage.getItem('titan_plans');
    return saved ? JSON.parse(saved) : MOCK_PLANS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('titan_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('titan_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('titan_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // UI State
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [shareInitialPlanId, setShareInitialPlanId] = useState<string | undefined>();
  const [shareInitialProductId, setShareInitialProductId] = useState<string | undefined>();

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isQuickPixOpen, setIsQuickPixOpen] = useState<boolean>(false);
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // LocalStorage Sync
  useEffect(() => {
    localStorage.setItem('titan_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('titan_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('titan_gym_info', JSON.stringify(gymInfo));
  }, [gymInfo]);

  useEffect(() => {
    localStorage.setItem('titan_plans', JSON.stringify(plans));
  }, [plans]);

  useEffect(() => {
    localStorage.setItem('titan_products', JSON.stringify(products));
  }, [products]);

  // URL Shared Link Parser on Initial Load
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get('plan');
    const productParam = params.get('product');

    if (planParam) {
      const foundPlan = plans.find((p) => p.id === planParam);
      if (foundPlan) {
        addPlanToCart(foundPlan);
        triggerToast(`Plano "${foundPlan.name}" selecionado via link compartilhado!`);
        setIsCartOpen(true);
      }
    } else if (productParam) {
      const foundProduct = products.find((p) => p.id === productParam);
      if (foundProduct) {
        addProductToCart(foundProduct);
        triggerToast(`Produto "${foundProduct.name}" carregado via link compartilhado!`);
        setIsCartOpen(true);
      }
    }
  }, []);

  const triggerToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    const newToast: ToastMessage = {
      id: `${Date.now()}-${Math.random()}`,
      text,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart Functions
  const addPlanToCart = (plan: Plan) => {
    setCart((prev) => {
      // Keep existing products, replace any existing plan
      const nonPlanItems = prev.filter((i) => i.type !== 'plan');
      const newPlanItem: CartItem = {
        id: `plan-${plan.id}`,
        type: 'plan',
        plan,
        quantity: 1,
        unitPrice: plan.price,
      };
      return [...nonPlanItems, newPlanItem];
    });
    triggerToast(`Plano ${plan.name} adicionado ao seu carrinho!`);
    setIsCartOpen(true);
  };

  const addProductToCart = (product: Product, flavor?: string, size?: string) => {
    setCart((prev) => {
      const selectedFlavor = flavor || product.options?.flavors?.[0];
      const selectedSize = size || product.options?.sizes?.[0] || product.options?.weights?.[0];

      const existingIndex = prev.findIndex(
        (i) =>
          i.type === 'product' &&
          i.product?.id === product.id &&
          i.selectedOption?.flavor === selectedFlavor &&
          i.selectedOption?.size === selectedSize
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        const newItem: CartItem = {
          id: `prod-${product.id}-${Date.now()}`,
          type: 'product',
          product,
          selectedOption: { flavor: selectedFlavor, size: selectedSize },
          quantity: 1,
          unitPrice: product.price,
        };
        return [...prev, newItem];
      }
    });

    triggerToast(`"${product.name}" adicionado ao carrinho!`);
  };

  const addComboToCart = (comboProducts: Product[]) => {
    comboProducts.forEach((p) => {
      addProductToCart(p);
    });
    triggerToast(`Combo recomendado com ${comboProducts.length} itens adicionado ao carrinho!`);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
    triggerToast('Item removido do carrinho.', 'info');
  };

  // Share Modal triggers
  const handleOpenShareModal = (planId?: string, productId?: string) => {
    setShareInitialPlanId(planId);
    setShareInitialProductId(productId);
    setIsShareModalOpen(true);
  };

  // Checkout Flow
  const handleProceedToCheckout = (discount: number) => {
    setAppliedDiscount(discount);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderCompleted = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    triggerToast('Pedido finalizado com sucesso!', 'success');
  };

  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);
  const cartSubtotal = cart.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);
  const cartTotal = Math.max(0, cartSubtotal - appliedDiscount);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-400 selection:text-zinc-950">
      
      {/* Header */}
      <Header
        gymInfo={gymInfo}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenShareModal={() => handleOpenShareModal()}
        onOpenAdminModal={() => setIsAdminOpen(true)}
        onOpenQuickPixModal={() => setIsQuickPixOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onScrollToPlans={() => scrollToSection('planos')}
          onScrollToStore={() => scrollToSection('loja')}
          onOpenShareModal={() => handleOpenShareModal()}
        />

        <PlanList
          plans={plans}
          onSelectPlan={addPlanToCart}
          onSharePlan={(plan) => handleOpenShareModal(plan.id, undefined)}
        />

        <ProductStore
          products={products}
          onAddToCart={addProductToCart}
          onShareProduct={(product) => handleOpenShareModal(undefined, product.id)}
        />

        <FitCalculator
          products={products}
          onAddComboToCart={addComboToCart}
        />

        <GymBranches />
      </main>

      {/* Footer */}
      <Footer
        gymInfo={gymInfo}
        onOpenShareModal={() => handleOpenShareModal()}
        onOpenAdminModal={() => setIsAdminOpen(true)}
        onNavigate={scrollToSection}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        gymInfo={gymInfo}
        plans={plans}
        products={products}
        onTriggerToast={triggerToast}
        initialPlanId={shareInitialPlanId}
        initialProductId={shareInitialProductId}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        subtotal={cartSubtotal}
        discount={appliedDiscount}
        total={cartTotal}
        gymInfo={gymInfo}
        onOrderCompleted={handleOrderCompleted}
        onTriggerToast={triggerToast}
      />

      {/* Quick Pix Modal */}
      <QuickPixModal
        isOpen={isQuickPixOpen}
        onClose={() => setIsQuickPixOpen(false)}
        gymInfo={gymInfo}
        onTriggerToast={triggerToast}
      />

      {/* Admin Panel */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        gymInfo={gymInfo}
        onUpdateGymInfo={setGymInfo}
        orders={orders}
        onAddProduct={(p) => setProducts((prev) => [p, ...prev])}
        onAddPlan={(pl) => setPlans((prev) => [pl, ...prev])}
        onTriggerToast={triggerToast}
      />

      {/* Floating Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

    </div>
  );
}
