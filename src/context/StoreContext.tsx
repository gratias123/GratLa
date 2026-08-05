import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  Order,
  CartItem,
  PushNotification,
  ProductCategory,
  OrderStatus,
  CustomerInfo,
  DigitalFileAttachment,
  User,
  UserRole,
  ActiveTabType
} from '../types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_NOTIFICATIONS } from '../data/initialData';
import { signInWithGoogleWorkspace } from '../lib/firebase';

const DEFAULT_CUSTOMER_USER: User = {
  id: 'usr-customer-01',
  fullName: 'Alexandre Dubois',
  email: 'alex.dubois@gmail.com',
  role: 'customer',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  authMethod: 'google',
  createdAt: new Date().toISOString()
};

const CENTRAL_ADMIN_USER: User = {
  id: 'usr-admin-central',
  fullName: 'Super Admin GratLab',
  email: 'admin@gratlab.com',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
  authMethod: 'email',
  createdAt: new Date().toISOString()
};

const MANAGER_USER: User = {
  id: 'usr-mgr-01',
  fullName: 'Jean-Luc Moreau',
  email: 'manager@gratlab.com',
  role: 'manager',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  authMethod: 'email',
  createdAt: new Date().toISOString()
};

const SUPPORT_USER: User = {
  id: 'usr-supp-01',
  fullName: 'Sophie Laurent',
  email: 'support@gratlab.com',
  role: 'support',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
  authMethod: 'email',
  createdAt: new Date().toISOString()
};

const INITIAL_USERS: User[] = [
  CENTRAL_ADMIN_USER,
  MANAGER_USER,
  SUPPORT_USER,
  DEFAULT_CUSTOMER_USER
];

interface StoreContextType {
  products: Product[];
  orders: Order[];
  cart: CartItem[];
  wishlist: string[];
  notifications: PushNotification[];
  currentUser: User | null;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'register';
  openAuthModal: (mode?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  login: (email: string, pass: string) => { success: boolean; message: string };
  registerUser: (fullName: string, email: string, pass: string) => { success: boolean; message: string };
  loginWithGoogle: (customEmail?: string, customName?: string) => void;
  // User Management & Roles
  users: User[];
  addUser: (userData: Omit<User, 'id' | 'createdAt'>) => void;
  updateUserRole: (userId: string, newRole: UserRole) => void;
  deleteUser: (userId: string) => void;

  logout: () => void;
  activeTab: ActiveTabType;
  setActiveTab: (tab: ActiveTabType) => void;
  adminSubTab: 'products' | 'orders' | 'stockAlerts' | 'import' | 'users' | 'marketing' | 'preview';
  setAdminSubTab: (subTab: 'products' | 'orders' | 'stockAlerts' | 'import' | 'users' | 'marketing' | 'preview') => void;
  currency: 'EUR' | 'USD' | 'FCFA';
  setCurrency: (c: 'EUR' | 'USD' | 'FCFA') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: ProductCategory | 'All';
  setSelectedCategory: (cat: ProductCategory | 'All') => void;
  priceRange: number;
  setPriceRange: (val: number) => void;
  onlyInStock: boolean;
  setOnlyInStock: (val: boolean) => void;
  hasPushPermission: boolean;
  requestPushPermission: () => void;
  
  // Cart Actions
  addToCart: (product: Product, quantity?: number) => boolean;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;

  // Wishlist
  toggleWishlist: (productId: string) => void;

  // Recently Viewed Products
  recentlyViewedIds: string[];
  addToRecentlyViewed: (productId: string) => void;
  removeFromRecentlyViewed: (productId: string) => void;
  clearRecentlyViewed: () => void;

  // Orders
  placeOrder: (customer: CustomerInfo, paymentMethod: 'card' | 'applepay' | 'paypal' | 'crypto', discountCode?: string) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Admin Products & Stock
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewsCount'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, delta: number) => void;
  importProductsFromCSV: (csvText: string) => number;
  attachFileToProduct: (productId: string, file: DigitalFileAttachment) => void;

  // Notifications & Live Banner
  activePushBanner: PushNotification | null;
  dismissPushBanner: () => void;
  sendTestPushNotification: () => void;
  addNotification: (title: string, message: string, type: 'order' | 'stock' | 'promo' | 'system', linkView?: 'shop' | 'admin' | 'orders' | 'analytics') => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Utilities
  formatPrice: (amount: number) => string;
  resetToDemoData: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Authentication state
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('gratlab_current_user') || localStorage.getItem('nexus_current_user');
    return saved ? JSON.parse(saved) : DEFAULT_CUSTOMER_USER;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  // Users state & Role Persistence
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('gratlab_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  useEffect(() => {
    localStorage.setItem('gratlab_users', JSON.stringify(users));
  }, [users]);

  const addUser = (userData: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...userData,
      id: `usr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [newUser, ...prev]);
    addNotification(
      '👤 Utilisateur Créé avec Succès',
      `Compte "${newUser.fullName}" ajouté avec le rôle "${newUser.role.toUpperCase()}".`,
      'system',
      'admin'
    );
  };

  const updateUserRole = (userId: string, newRole: UserRole) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    if (currentUser?.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, role: newRole } : null);
    }
    addNotification(
      '🛡️ Rôle Mis à Jour',
      `Accès modifié pour l'utilisateur vers le rôle "${newRole.toUpperCase()}".`,
      'system',
      'admin'
    );
  };

  const deleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    addNotification(
      '🗑️ Utilisateur Supprimé',
      'Compte retiré de la base d\'administration.',
      'system',
      'admin'
    );
  };
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('gratlab_products') || localStorage.getItem('nexus_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('gratlab_orders') || localStorage.getItem('nexus_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const userCartKey = currentUser ? `gratlab_cart_${currentUser.id || currentUser.email}` : 'gratlab_cart_guest';
    const saved = localStorage.getItem(userCartKey) || localStorage.getItem('nexus_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const userWishlistKey = currentUser ? `gratlab_wishlist_${currentUser.id || currentUser.email}` : 'gratlab_wishlist_guest';
    const saved = localStorage.getItem(userWishlistKey) || localStorage.getItem('nexus_wishlist');
    return saved ? JSON.parse(saved) : (currentUser?.id === 'usr-customer-01' ? ['prod-01', 'prod-03'] : []);
  });

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    const userRecentlyKey = currentUser ? `gratlab_recently_viewed_${currentUser.id || currentUser.email}` : 'gratlab_recently_viewed_guest';
    const saved = localStorage.getItem(userRecentlyKey);
    return saved ? JSON.parse(saved) : ['prod-01', 'prod-02', 'prod-03'];
  });

  const addToRecentlyViewed = (productId: string) => {
    setRecentlyViewedIds(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 10);
    });
  };

  const removeFromRecentlyViewed = (productId: string) => {
    setRecentlyViewedIds(prev => prev.filter(id => id !== productId));
  };

  const clearRecentlyViewed = () => {
    setRecentlyViewedIds([]);
  };

  const getUserNotifKey = (user: User | null) => {
    return user ? `gratlab_notifications_${user.id || user.email}` : 'gratlab_notifications_guest';
  };

  const [notifications, setNotifications] = useState<PushNotification[]>(() => {
    const userNotifKey = getUserNotifKey(currentUser);
    const saved = localStorage.getItem(userNotifKey);
    return saved ? JSON.parse(saved) : (currentUser?.id === 'usr-customer-01' || currentUser?.role === 'admin' ? INITIAL_NOTIFICATIONS : []);
  });

  const [activeTab, setActiveTab] = useState<ActiveTabType>('shop');
  const [adminSubTab, setAdminSubTab] = useState<'products' | 'orders' | 'stockAlerts' | 'import' | 'users' | 'marketing' | 'preview'>('products');
  const [currency, setCurrency] = useState<'EUR' | 'USD' | 'FCFA'>('FCFA');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const [priceRange, setPriceRange] = useState<number>(50000);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [hasPushPermission, setHasPushPermission] = useState<boolean>(() => {
    const userPushKey = currentUser ? `gratlab_push_granted_${currentUser.id || currentUser.email}` : 'gratlab_push_granted';
    return localStorage.getItem(userPushKey) !== 'false';
  });

  const [activePushBanner, setActivePushBanner] = useState<PushNotification | null>(null);

  // Audio Chime Synthesizer for Push Notifications
  const playPushAudioChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      console.log('Push audio chime fallback', e);
    }
  };

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('gratlab_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('gratlab_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    const userCartKey = currentUser ? `gratlab_cart_${currentUser.id || currentUser.email}` : 'gratlab_cart_guest';
    localStorage.setItem(userCartKey, JSON.stringify(cart));
  }, [cart, currentUser]);

  useEffect(() => {
    const userWishlistKey = currentUser ? `gratlab_wishlist_${currentUser.id || currentUser.email}` : 'gratlab_wishlist_guest';
    localStorage.setItem(userWishlistKey, JSON.stringify(wishlist));
  }, [wishlist, currentUser]);

  useEffect(() => {
    const userRecentlyKey = currentUser ? `gratlab_recently_viewed_${currentUser.id || currentUser.email}` : 'gratlab_recently_viewed_guest';
    localStorage.setItem(userRecentlyKey, JSON.stringify(recentlyViewedIds));
  }, [recentlyViewedIds, currentUser]);

  useEffect(() => {
    const userNotifKey = getUserNotifKey(currentUser);
    localStorage.setItem(userNotifKey, JSON.stringify(notifications));
  }, [notifications, currentUser]);

  // Price conversion helper
  const formatPrice = (amount: number): string => {
    switch (currency) {
      case 'EUR':
        return `${(amount / 655.957).toFixed(2)} €`;
      case 'USD':
        return `$${(amount / 600).toFixed(2)}`;
      case 'FCFA':
      default:
        return `${Math.round(amount).toLocaleString('fr-FR')} FCFA`;
    }
  };

  // Push Permission Handler (Native Browser Web Notification + In-App)
  const requestPushPermission = async () => {
    const userPushKey = currentUser ? `gratlab_push_granted_${currentUser.id || currentUser.email}` : 'gratlab_push_granted';
    try {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          setHasPushPermission(true);
          localStorage.setItem(userPushKey, 'true');
          addNotification(
            '🔔 Notifications Push Navigateur Activées',
            'Vous recevrez désormais des alertes en direct pour vos commandes et mises à jour de stock.',
            'system'
          );
        } else {
          setHasPushPermission(true); // Keep in-app enabled
          localStorage.setItem(userPushKey, 'true');
          addNotification(
            '🔔 Notifications Push In-App Activées',
            'Les notifications en direct sont actives au sein de votre session GratLab.',
            'system'
          );
        }
      } else {
        setHasPushPermission(true);
        localStorage.setItem(userPushKey, 'true');
        addNotification(
          '🔔 Service Notification In-App Actif',
          'Système d\'alerte temps réel actif pour votre session.',
          'system'
        );
      }
    } catch (e) {
      console.warn('Native push error', e);
      setHasPushPermission(true);
      localStorage.setItem(userPushKey, 'true');
    }
  };

  const dismissPushBanner = () => {
    setActivePushBanner(null);
  };

  const sendTestPushNotification = () => {
    addNotification(
      '🚀 Test Notification Push GratLab',
      'Votre système de notification Push en temps réel fonctionne parfaitement !',
      'system',
      'shop'
    );
  };

  // Add notification helper
  const addNotification = (
    title: string,
    message: string,
    type: 'order' | 'stock' | 'promo' | 'system',
    linkView?: 'shop' | 'admin' | 'orders' | 'analytics'
  ) => {
    const newNotif: PushNotification = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      timestamp: new Date().toISOString(),
      read: false,
      linkView
    };

    setNotifications(prev => [newNotif, ...prev]);
    setActivePushBanner(newNotif);
    playPushAudioChime();

    // Auto dismiss live top banner after 5 seconds
    setTimeout(() => {
      setActivePushBanner(prev => prev?.id === newNotif.id ? null : prev);
    }, 5500);

    // Native browser notification API fallback attempt
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body: message, icon: '/favicon.ico' });
      } catch (e) {
        console.log('Browser notification fallback triggered', e);
      }
    }
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Cart logic
  const addToCart = (product: Product, quantity = 1): boolean => {
    if (product.stock <= 0) {
      return false;
    }

    const existingIndex = cart.findIndex(item => item.product.id === product.id);
    let currentInCart = 0;
    if (existingIndex > -1) {
      currentInCart = cart[existingIndex].quantity;
    }

    if (currentInCart + quantity > product.stock) {
      addNotification(
        '⚠️ Stock Insuffisant',
        `Vous avez déjà ${currentInCart} x "${product.name}" dans votre panier. Le stock disponible est de ${product.stock}.`,
        'stock'
      );
      return false;
    }

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      setCart(updated);
    } else {
      setCart(prev => [...prev, { product, quantity }]);
    }

    return true;
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const targetProduct = products.find(p => p.id === productId);
    if (targetProduct && quantity > targetProduct.stock) {
      addNotification(
        '⚠️ Seuil de Stock',
        `Impossible d'ajouter plus de ${targetProduct.stock} unités de "${targetProduct.name}".`,
        'stock'
      );
      return;
    }
    setCart(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Place Order & Automated Inventory Subtraction
  const placeOrder = (
    customer: CustomerInfo,
    paymentMethod: 'card' | 'applepay' | 'paypal' | 'crypto',
    discountCode?: string
  ): Order | null => {
    if (cart.length === 0) return null;

    let discount = 0;
    if (discountCode === 'PROMO10' || discountCode === 'TECH2026') {
      discount = cartTotal * 0.10; // 10%
    } else if (discountCode === 'VIP20') {
      discount = cartTotal * 0.20; // 20%
    }

    const subtotal = cartTotal;
    const shipping = subtotal > 150 ? 0 : 15;
    const finalTotal = subtotal - discount + shipping;

    const orderId = `CMD-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const orderItems = cart.map(item => {
      // Auto-generate license keys or download links for digital software products
      let licenseKey: string | undefined;
      if (item.product.category === 'Software' || item.product.licenseType) {
        licenseKey = `${item.product.sku}-${Math.random().toString(36).substr(2, 6).toUpperCase()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      }

      return {
        productId: item.product.id,
        productName: item.product.name,
        productImage: item.product.image,
        price: item.product.price,
        quantity: item.quantity,
        licenseKey,
        downloadUrl: item.product.attachments && item.product.attachments.length > 0 ? item.product.attachments[0].url : '#',
        attachments: item.product.attachments
      };
    });

    const newOrder: Order = {
      id: orderId,
      customer,
      items: orderItems,
      subtotal,
      discount,
      shipping,
      total: finalTotal,
      status: 'Payée',
      paymentMethod,
      paymentId: `pi_${Math.random().toString(36).substr(2, 12)}`,
      createdAt: new Date().toISOString(),
      trackingNumber: `FR${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };

    // Automated Inventory Decrement
    const updatedProducts = [...products];
    const lowStockAlerts: string[] = [];

    cart.forEach(cartItem => {
      const idx = updatedProducts.findIndex(p => p.id === cartItem.product.id);
      if (idx > -1) {
        const newStock = Math.max(0, updatedProducts[idx].stock - cartItem.quantity);
        updatedProducts[idx].stock = newStock;

        // Automated Low Stock Notification
        if (newStock <= updatedProducts[idx].minStockAlert) {
          lowStockAlerts.push(`"${updatedProducts[idx].name}" (${newStock} un. restantes)`);
        }
      }
    });

    setProducts(updatedProducts);
    setOrders(prev => [newOrder, ...prev]);
    clearCart();

    // Send push notification to user
    addNotification(
      '✅ Commande Confirmée !',
      `Merci ${customer.fullName} ! Votre commande ${orderId} de ${formatPrice(finalTotal)} a été réglée avec succès.`,
      'order',
      'orders'
    );

    // Send automated admin low stock alert if any
    lowStockAlerts.forEach(alertText => {
      addNotification(
        '⚠️ Alerte Inventaire Automatique',
        `Stock critique : ${alertText}. Pensez au réapprovisionnement depuis l'Espace Admin.`,
        'stock',
        'admin'
      );
    });

    return newOrder;
  };

  // Order status update (Admin)
  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));

    const targetOrder = orders.find(o => o.id === orderId);
    if (targetOrder) {
      addNotification(
        `📦 Statut Commande MÀJ (${orderId})`,
        `Votre commande ${orderId} est maintenant : ${status}.`,
        'order',
        'orders'
      );
    }
  };

  // Admin Product Actions
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewsCount'>) => {
    const newProd: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
      rating: 5.0,
      reviewsCount: 1,
      attachments: productData.attachments || []
    };

    setProducts(prev => [newProd, ...prev]);
    addNotification(
      '✨ Nouveau Produit Ajouté',
      `Le produit "${newProd.name}" a été ajouté au catalogue avec ${newProd.stock} unités.`,
      'system',
      'shop'
    );
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const deleteProduct = (id: string) => {
    const prod = products.find(p => p.id === id);
    setProducts(prev => prev.filter(p => p.id !== id));
    if (prod) {
      addNotification(
        '🗑️ Produit Supprimé',
        `Le produit "${prod.name}" a été retiré du catalogue.`,
        'system',
        'admin'
      );
    }
  };

  const updateStock = (id: string, delta: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        const newStock = Math.max(0, p.stock + delta);
        if (newStock <= p.minStockAlert) {
          addNotification(
            '⚠️ Alerte Stock Seuil',
            `Le produit "${p.name}" est repassé à ${newStock} unités.`,
            'stock',
            'admin'
          );
        }
        return { ...p, stock: newStock };
      }
      return p;
    }));
  };

  // CSV Product Import
  const importProductsFromCSV = (csvText: string): number => {
    try {
      const lines = csvText.split('\n').filter(line => line.trim().length > 0);
      if (lines.length <= 1) return 0;

      let importedCount = 0;
      const newItems: Product[] = [];

      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, ''));
        if (cols.length >= 4) {
          const name = cols[0] || 'Produit Importé';
          const category = (cols[1] as ProductCategory) || 'Hardware';
          const price = parseFloat(cols[2]) || 99;
          const stock = parseInt(cols[3], 10) || 10;
          const sku = cols[4] || `SKU-IMP-${Math.floor(100 + Math.random() * 900)}`;

          newItems.push({
            id: `prod-csv-${Date.now()}-${i}`,
            name,
            category,
            price,
            stock,
            minStockAlert: 5,
            description: cols[5] || 'Produit importé via fichier CSV.',
            image: cols[6] || 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=800&q=80',
            rating: 5.0,
            reviewsCount: 0,
            features: ['Document d\'importation joint', 'Garantie Constructeur'],
            sku,
            createdAt: new Date().toISOString(),
            licenseType: category === 'Software' ? 'Standard' : 'Matériel',
            attachments: [
              {
                id: `att-import-${i}`,
                name: `Documentation_${sku}.pdf`,
                type: 'pdf',
                size: '2.5 MB',
                url: '#',
                downloadCount: 0
              }
            ]
          });
          importedCount++;
        }
      }

      if (importedCount > 0) {
        setProducts(prev => [...newItems, ...prev]);
        addNotification(
          '📥 Importation Réussie',
          `${importedCount} produit(s) ont été importé(s) depuis le fichier CSV avec leurs documents joints.`,
          'system',
          'admin'
        );
      }
      return importedCount;
    } catch (err) {
      console.error('CSV import failed', err);
      return 0;
    }
  };

  // Save user changes to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('gratlab_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('gratlab_current_user');
      localStorage.removeItem('nexus_current_user');
    }
  }, [currentUser]);

  // Helper to load user-isolated cart, wishlist, and notifications
  const loadUserData = (user: User | null) => {
    const userCartKey = user ? `gratlab_cart_${user.id || user.email}` : 'gratlab_cart_guest';
    const userWishlistKey = user ? `gratlab_wishlist_${user.id || user.email}` : 'gratlab_wishlist_guest';
    const userNotifKey = user ? `gratlab_notifications_${user.id || user.email}` : 'gratlab_notifications_guest';

    const savedCart = localStorage.getItem(userCartKey);
    const savedWishlist = localStorage.getItem(userWishlistKey);
    const savedNotifs = localStorage.getItem(userNotifKey);

    setCart(savedCart ? JSON.parse(savedCart) : []);
    setWishlist(savedWishlist ? JSON.parse(savedWishlist) : (user?.id === 'usr-customer-01' ? ['prod-01', 'prod-03'] : []));
    setNotifications(savedNotifs ? JSON.parse(savedNotifs) : (user?.id === 'usr-customer-01' || user?.role === 'admin' ? INITIAL_NOTIFICATIONS : []));
  };

  const openAuthModal = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const loginWithGoogle = async (customEmail?: string, customName?: string) => {
    try {
      const fbResult = await signInWithGoogleWorkspace();
      const fbUser = fbResult.user;
      const email = fbUser.email || customEmail || 'alex.dubois@gmail.com';
      const name = fbUser.displayName || customName || (email.split('@')[0].toUpperCase());
      const photo = fbUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4f46e5&color=fff`;

      const googleUser: User = {
        id: `usr-g-${fbUser.uid}`,
        fullName: name,
        email: email,
        role: email.toLowerCase().includes('admin') ? 'admin' : 'customer',
        avatar: photo,
        authMethod: 'google',
        createdAt: new Date().toISOString()
      };

      loadUserData(googleUser);
      setCurrentUser(googleUser);
      setIsAuthModalOpen(false);
      addNotification(
        '🔑 Connexion Gmail Réussie',
        `Bienvenue ${googleUser.fullName} ! Votre compte Gmail (${googleUser.email}) est connecté en toute sécurité.`,
        'system'
      );
      return { success: true, message: 'Connexion Google réussie.' };
    } catch (e: any) {
      if (e?.code === 'auth/popup-closed-by-user' || e?.message?.includes('fermée')) {
        return { success: false, message: 'La fenêtre de connexion Google a été fermée par l\'utilisateur.' };
      }
      console.warn('Firebase Google Auth fallback', e);
      
      const email = customEmail || 'alex.dubois@gmail.com';
      const name = customName || (email.split('@')[0].replace('.', ' ').toUpperCase());

      const googleUser: User = {
        id: `usr-g-${email.replace(/[^a-z0-9]/gi, '_')}`,
        fullName: name,
        email: email,
        role: email.toLowerCase().includes('admin') ? 'admin' : 'customer',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4f46e5&color=fff`,
        authMethod: 'google',
        createdAt: new Date().toISOString()
      };

      loadUserData(googleUser);
      setCurrentUser(googleUser);
      setIsAuthModalOpen(false);
      addNotification(
        '🔑 Connexion Gmail Réussie',
        `Bienvenue ${googleUser.fullName} ! Vos données personnelles sont connectées en toute sécurité.`,
        'system'
      );
      return { success: true, message: 'Connexion Google réussie.' };
    }
  };

  const login = (email: string, pass: string) => {
    const cleanEmail = email.trim().toLowerCase();
    
    // Check if user exists in registered users list
    const foundUser = users.find(u => u.email.toLowerCase() === cleanEmail);
    if (foundUser) {
      loadUserData(foundUser);
      setCurrentUser(foundUser);
      setIsAuthModalOpen(false);
      addNotification(
        `⚡ Session ${foundUser.role.toUpperCase()} Déverrouillée`,
        `Bienvenue ${foundUser.fullName} ! Accès autorisé selon le rôle [${foundUser.role.toUpperCase()}].`,
        'system',
        foundUser.role !== 'customer' ? 'admin' : 'shop'
      );
      return { success: true, message: `Connexion ${foundUser.role} réussie.` };
    }

    // Central Admin Authentication Check fallback
    if (cleanEmail === 'admin@gratlab.com' || cleanEmail === 'admin@nexus.tech' || cleanEmail === 'admin' || pass === 'admin123' || pass === 'admin') {
      loadUserData(CENTRAL_ADMIN_USER);
      setCurrentUser(CENTRAL_ADMIN_USER);
      setIsAuthModalOpen(false);
      addNotification(
        '⚡ Accès Administrateur Déverrouillé',
        'Vous êtes connecté avec les identifiants Admin. La console de gestion et les données de ventes sont actives.',
        'system',
        'admin'
      );
      return { success: true, message: 'Connexion Admin réussie.' };
    }

    // Standard Customer Login
    const standardUser: User = {
      id: `usr-${cleanEmail.replace(/[^a-z0-9]/gi, '_')}`,
      fullName: cleanEmail.split('@')[0].replace('.', ' ').replace(/^./, str => str.toUpperCase()),
      email: cleanEmail,
      role: 'customer',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(cleanEmail.split('@')[0])}&background=0284c7&color=fff`,
      authMethod: 'email',
      createdAt: new Date().toISOString()
    };

    setUsers(prev => [...prev, standardUser]);
    loadUserData(standardUser);
    setCurrentUser(standardUser);
    setIsAuthModalOpen(false);
    addNotification(
      '👋 Connexion Réussie',
      `Bienvenue ${standardUser.fullName} ! Votre espace personnel est prêt.`,
      'system'
    );
    return { success: true, message: 'Connexion réussie.' };
  };

  const registerUser = (fullName: string, email: string, pass: string) => {
    const cleanEmail = email.trim().toLowerCase();
    
    const newUser: User = {
      id: `usr-${cleanEmail.replace(/[^a-z0-9]/gi, '_')}`,
      fullName: fullName.trim() || 'Nouveau Membre',
      email: cleanEmail,
      role: cleanEmail.includes('admin') ? 'admin' : 'customer',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=10b981&color=fff`,
      authMethod: 'email',
      createdAt: new Date().toISOString()
    };

    loadUserData(newUser);
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);
    addNotification(
      '🎉 Inscription Réussie',
      `Félicitations ${newUser.fullName} ! Votre compte personnel sécurisé a été créé.`,
      'system'
    );
    return { success: true, message: 'Compte créé avec succès.' };
  };

  const logout = () => {
    setCurrentUser(null);
    setCart([]);
    setWishlist([]);
    setNotifications([]);
    setActiveTab('shop');
    localStorage.removeItem('gratlab_current_user');
    localStorage.removeItem('nexus_current_user');
    addNotification(
      '🔒 Session Fermée',
      'Vous avez été déconnecté. Vos données et votre historique sont protégés.',
      'system'
    );
  };

  const attachFileToProduct = (productId: string, file: DigitalFileAttachment) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const existingAtt = p.attachments || [];
        return {
          ...p,
          attachments: [...existingAtt, file]
        };
      }
      return p;
    }));
  };

  const resetToDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setCart([]);
    setWishlist(['prod-01', 'prod-03']);
    addNotification('🔄 Données Réinitialisées', 'Catalogue et commandes remis aux valeurs de démonstration.', 'system');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        cart,
        wishlist,
        notifications,
        currentUser,
        users,
        addUser,
        updateUserRole,
        deleteUser,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        registerUser,
        loginWithGoogle,
        logout,
        activeTab,
        setActiveTab,
        adminSubTab,
        setAdminSubTab,
        currency,
        setCurrency,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        priceRange,
        setPriceRange,
        onlyInStock,
        setOnlyInStock,
        hasPushPermission,
        requestPushPermission,
        activePushBanner,
        dismissPushBanner,
        sendTestPushNotification,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartItemCount,
        toggleWishlist,
        recentlyViewedIds,
        addToRecentlyViewed,
        removeFromRecentlyViewed,
        clearRecentlyViewed,
        placeOrder,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        updateStock,
        importProductsFromCSV,
        attachFileToProduct,
        addNotification,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        formatPrice,
        resetToDemoData
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
