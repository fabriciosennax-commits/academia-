export type BillingCycle = 'diaria' | 'mensal' | 'anual';

export interface Plan {
  id: string;
  name: string;
  cycle: BillingCycle;
  price: number; // monthly or daily price
  totalPriceAnnual?: number;
  installments?: string;
  description: string;
  features: string[];
  popular?: boolean;
  badge?: string;
  colorTheme?: string;
}

export type ProductCategory = 'whey' | 'creatine' | 'bars' | 'preworkout' | 'accessories' | 'apparel';

export interface ProductOption {
  flavor?: string;
  size?: string;
  weight?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  nutritionInfo?: {
    protein: string;
    carbs: string;
    fats: string;
    calories: string;
    portion: string;
  };
  options?: {
    flavors?: string[];
    sizes?: string[];
    weights?: string[];
  };
  inStock: boolean;
  badge?: string;
}

export interface CartItem {
  id: string;
  type: 'product' | 'plan';
  product?: Product;
  plan?: Plan;
  selectedOption?: {
    flavor?: string;
    size?: string;
    weight?: string;
  };
  quantity: number;
  unitPrice: number;
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  cpf: string;
  unitPreferred?: string;
}

export type PaymentMethod = 'pix' | 'credit_card' | 'boleto';

export interface Order {
  id: string;
  createdAt: string;
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: 'Aguardando Pagamento' | 'Pago' | 'Cancelado';
  pixCode?: string;
  shareUrl?: string;
}

export interface GymInfo {
  name: string;
  slogan: string;
  phone: string;
  email: string;
  pixKey: string;
  address: string;
  openingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
}
