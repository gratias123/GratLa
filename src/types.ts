export type ActiveTabType = 'shop' | 'admin' | 'orders' | 'analytics';

export type UserRole = 'admin' | 'manager' | 'support' | 'customer';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatar?: string;
  authMethod: 'email' | 'google';
  createdAt: string;
}

export type ProductCategory = 'Software' | 'Systems' | 'Services' | 'Hardware' | 'DevTools' | 'Accessories';

export interface DigitalFileAttachment {
  id: string;
  name: string;
  type: 'zip' | 'pdf' | 'dmg' | 'exe' | 'license';
  size: string;
  url: string;
  downloadCount: number;
}

export type ProductAttachment = DigitalFileAttachment;

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  stock: number;
  minStockAlert: number;
  description: string;
  longDescription?: string;
  image: string;
  rating: number;
  reviewsCount: number;
  features: string[];
  attachments?: DigitalFileAttachment[];
  licenseType?: 'Standard' | 'Entreprise' | 'SaaS Lifetime' | 'Matériel';
  version?: string;
  sku: string;
  createdAt: string;
  isFeatured?: boolean;
  roleAndAdvantages?: string;
  isFree?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedLicense?: string;
}

export type OrderStatus = 'En attente' | 'Payée' | 'En préparation' | 'Expédiée' | 'Livrée' | 'Annulée';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  licenseKey?: string;
  downloadUrl?: string;
  attachments?: DigitalFileAttachment[];
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  customer: CustomerInfo;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentMethod: 'card' | 'applepay' | 'paypal' | 'crypto' | 'mobile_money';
  paymentId: string;
  createdAt: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

export interface PushNotification {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'stock' | 'promo' | 'system';
  timestamp: string;
  read: boolean;
  linkView?: 'shop' | 'admin' | 'orders' | 'analytics';
}

export interface SalesAnalytics {
  period: string;
  revenue: number;
  orders: number;
  visitors: number;
}

export interface CategorySales {
  category: string;
  amount: number;
  percentage: number;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  isRecommended: boolean;
  comment: string;
  createdAt: string;
  verifiedPurchase?: boolean;
}
