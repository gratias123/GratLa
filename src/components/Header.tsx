import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Bell,
  Heart,
  Search,
  LayoutDashboard,
  PackageCheck,
  BarChart3,
  Globe,
  X,
  LogIn,
  LogOut,
  ChevronDown,
  ShieldCheck,
  Eye,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Tag,
  Plus
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import NotificationDrawer from './NotificationDrawer';
import { Product } from '../types';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onQuickView?: (product: Product) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCart, onOpenWishlist, onQuickView }) => {
  const {
    activeTab,
    setActiveTab,
    cartItemCount,
    wishlist,
    notifications,
    currency,
    setCurrency,
    searchQuery,
    setSearchQuery,
    products,
    hasPushPermission,
    requestPushPermission,
    currentUser,
    openAuthModal,
    logout,
    addToCart,
    formatPrice,
    setSelectedCategory
  } = useStore();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;
  const lowStockCount = products.filter(p => p.stock <= p.minStockAlert).length;

  // Predictive real-time search results (filtered dynamically)
  const predictiveResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.features && p.features.some(f => f.toLowerCase().includes(q)))
    );
  }, [products, searchQuery]);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSearchFocused(false);
        setIsUserMenuOpen(false);
      }
      // Shortcut Ctrl+K or Cmd+K to focus search input
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        const searchInput = document.getElementById('header-search-input');
        if (searchInput) {
          searchInput.focus();
          setIsSearchFocused(true);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleProductSelect = (product: Product) => {
    setIsSearchFocused(false);
    if (onQuickView) {
      onQuickView(product);
    } else {
      setActiveTab('shop');
      const catalogEl = document.getElementById('catalog-section');
      if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchFocused(false);
    setActiveTab('shop');
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
  };

  const popularSearches = [
    'Windows 11 Pro',
    'Office 2024',
    'AI Studio',
    'Kaspersky',
    'Souris Gamer',
    'SSD NVMe'
  ];

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 transition-all shadow-sm">
      
      {/* Top Banner for Push Notification Permission if not granted */}
      {!hasPushPermission && (
        <div id="push-perm-banner" className="bg-indigo-600 px-4 py-2 text-xs font-medium flex items-center justify-between text-white shadow-inner">
          <div className="flex items-center space-x-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Activez les <strong>notifications push en temps réel</strong> pour être informé du suivi de vos commandes et alertes de stock !</span>
          </div>
          <button
            onClick={requestPushPermission}
            id="btn-enable-push"
            className="px-3 py-1 bg-white text-indigo-900 rounded-full font-bold hover:bg-slate-100 transition shadow-sm cursor-pointer whitespace-nowrap"
          >
            Activer les Notifications 🔔
          </button>
        </div>
      )}

      {/* Main Navigation Bar */}
      <div id="nav-container" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer shrink-0" onClick={() => setActiveTab('shop')}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-lg sm:text-xl text-white shadow-md shadow-indigo-200 shrink-0">
              G
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 whitespace-nowrap">
                  Grat<span className="text-indigo-600">Lab</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold whitespace-nowrap">
                  PRO E-COMMERCE
                </span>
              </div>
              <p className="hidden md:block text-xs text-slate-500 font-medium whitespace-nowrap">Logiciels & Matériel High-Tech</p>
            </div>
          </div>

          {/* Predictve Real-Time Search Input Component */}
          <div className="flex-1 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg relative mx-1 sm:mx-3" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <Search className="w-4 h-4 text-indigo-600 absolute left-3.5 pointer-events-none" />
              
              <input
                id="header-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                }}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Rechercher un logiciel, licence, produit..."
                className="w-full pl-10 pr-20 py-2 sm:py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 focus:bg-white border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 font-medium text-xs sm:text-sm text-slate-900 placeholder-slate-400 transition-all shadow-inner outline-none"
                autoComplete="off"
              />

              {/* Clear button or Ctrl+K badge */}
              <div className="absolute right-3 flex items-center space-x-1">
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setIsSearchFocused(true);
                    }}
                    className="p-1 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                    title="Effacer la recherche"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <span className="hidden sm:inline-block text-[10px] font-mono text-slate-400 bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-2xs pointer-events-none">
                    ⌘K
                  </span>
                )}
              </div>
            </form>

            {/* Predictive Results Popover Dropdown */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in duration-150 divide-y divide-slate-100">
                
                {/* Mode A: Active Search Query Entered */}
                {searchQuery.trim().length > 0 ? (
                  <>
                    <div className="p-3 bg-slate-50 flex items-center justify-between text-xs font-semibold text-slate-600">
                      <span>Résultats prédictifs ({predictiveResults.length})</span>
                      <span className="text-[11px] text-indigo-600 font-bold">Filtre en temps réel</span>
                    </div>

                    {predictiveResults.length > 0 ? (
                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                        {predictiveResults.slice(0, 5).map((product) => (
                          <div
                            key={product.id}
                            className="p-3 hover:bg-indigo-50/60 transition flex items-center justify-between gap-3 group cursor-pointer"
                            onClick={() => handleProductSelect(product)}
                          >
                            <div className="flex items-center space-x-3 min-w-0">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                              />
                              <div className="min-w-0">
                                <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition truncate">
                                  {product.name}
                                </h4>
                                <div className="flex items-center space-x-2 text-[10px] text-slate-500">
                                  <span className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-700 font-semibold uppercase">
                                    {product.category}
                                  </span>
                                  <span>SKU: {product.sku}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center space-x-2 shrink-0">
                              <span className="text-xs font-extrabold text-slate-900">
                                {formatPrice(product.price)}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addToCart(product);
                                }}
                                className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition cursor-pointer"
                                title="Ajouter rapidement au panier"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 text-center space-y-2">
                        <Search className="w-8 h-8 text-slate-300 mx-auto" />
                        <p className="text-xs font-bold text-slate-800">Aucun produit ne correspond à "{searchQuery}"</p>
                        <p className="text-[11px] text-slate-500">
                          Essayez des termes généraux comme <strong className="text-indigo-600">Windows, Office, Kaspersky, Souris</strong>
                        </p>
                      </div>
                    )}

                    {predictiveResults.length > 0 && (
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full p-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                      >
                        <span>Voir tous les {predictiveResults.length} résultats dans la boutique</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </>
                ) : (
                  /* Mode B: Empty Input - Popular Searches & Quick Suggestions */
                  <div className="p-4 space-y-3">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-700">
                      <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Recherches populaires</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {popularSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => {
                            setSearchQuery(term);
                            setIsSearchFocused(true);
                          }}
                          className="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs font-medium border border-slate-200/80 transition cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span>Conseil : tapez le nom d'une clé ou marque pour filtrer instantanément.</span>
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>

          {/* Navigation Links / View Switchers */}
          <nav className="hidden xl:flex items-center space-x-1 bg-slate-100 p-1 rounded-2xl border border-slate-200 shrink-0">
            <button
              id="nav-btn-shop"
              onClick={() => setActiveTab('shop')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === 'shop'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Boutique</span>
            </button>

            <button
              id="nav-btn-orders"
              onClick={() => setActiveTab('orders')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <PackageCheck className="w-4 h-4" />
              <span>Commandes</span>
            </button>

            {/* Staff Navigation */}
            {(currentUser?.role === 'admin' || currentUser?.role === 'manager' || currentUser?.role === 'support') && (
              <>
                <button
                  id="nav-btn-admin"
                  onClick={() => setActiveTab('admin')}
                  className={`relative flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === 'admin'
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>
                    {currentUser.role === 'admin' ? 'Admin' : currentUser.role === 'manager' ? 'Stock' : 'Support'}
                  </span>
                  {lowStockCount > 0 && (
                    <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" title={`${lowStockCount} alerte(s)`}></span>
                  )}
                </button>

                {(currentUser?.role === 'admin' || currentUser?.role === 'manager') && (
                  <button
                    id="nav-btn-analytics"
                    onClick={() => setActiveTab('analytics')}
                    className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      activeTab === 'analytics'
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span>Stats</span>
                  </button>
                )}
              </>
            )}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
            
            {/* Currency Switcher */}
            <div className="hidden lg:flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1 text-xs shrink-0">
              <Globe className="w-3.5 h-3.5 text-slate-500 ml-1 mr-1" />
              {(['EUR', 'USD', 'FCFA'] as const).map(curr => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-1.5 py-0.5 rounded-lg font-bold text-[10px] transition cursor-pointer ${
                    currency === curr
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {curr === 'EUR' ? '€' : curr === 'USD' ? '$' : 'FCFA'}
                </button>
              ))}
            </div>

            {/* Notification Bell */}
            <div className="relative shrink-0">
              <button
                id="btn-notif-bell"
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 transition cursor-pointer relative shrink-0"
                title="Notifications Push en temps réel"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] px-1 items-center justify-center rounded-full bg-rose-500 text-[10px] font-extrabold text-white ring-2 ring-white animate-pulse shadow-sm">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotifOpen && (
                <NotificationDrawer onClose={() => setIsNotifOpen(false)} />
              )}
            </div>

            {/* Wishlist Button */}
            <button
              id="btn-wishlist"
              onClick={onOpenWishlist}
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 transition cursor-pointer relative shrink-0"
              title="Liste de souhaits"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] px-1 items-center justify-center rounded-full bg-amber-500 text-[10px] font-extrabold text-white ring-2 ring-white shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Drawer Trigger Button */}
            <button
              id="btn-cart-drawer"
              onClick={onOpenCart}
              className="h-9 sm:h-10 px-3 sm:px-4 flex items-center space-x-1.5 sm:space-x-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-200 transition cursor-pointer shrink-0"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Panier</span>
              {cartItemCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-white text-indigo-700 font-extrabold text-[11px] sm:text-xs shadow-sm">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* User Account Button & Dropdown */}
            <div className="relative shrink-0" ref={userMenuRef}>
              {currentUser ? (
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-1.5 sm:px-3 sm:py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-800 transition cursor-pointer shrink-0"
                >
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.fullName}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover border border-indigo-300 shrink-0"
                    />
                  ) : (
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-extrabold text-xs shrink-0 shadow-sm">
                      {currentUser.fullName.charAt(0)}
                    </div>
                  )}
                  <div className="hidden lg:flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-900 leading-tight max-w-[100px] truncate">
                      {currentUser.fullName}
                    </span>
                    <span className="text-[10px] text-slate-500 font-semibold truncate uppercase">
                      {currentUser.role}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden lg:block" />
                </button>
              ) : (
                <div className="flex items-center space-x-1 shrink-0">
                  <button
                    onClick={() => openAuthModal('login')}
                    className="px-2.5 sm:px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer shrink-0"
                  >
                    <LogIn className="w-3.5 h-3.5 text-indigo-600" />
                    <span className="hidden sm:inline">Connexion</span>
                  </button>
                </div>
              )}

              {/* User Dropdown Menu */}
              {isUserMenuOpen && currentUser && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-3 space-y-2 animate-in fade-in duration-150 text-slate-900">
                  <div className="p-2 bg-slate-50 rounded-xl border border-slate-100 flex items-center space-x-3">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.fullName}
                      className="w-9 h-9 rounded-xl object-cover border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{currentUser.fullName}</p>
                      <p className="text-[10px] text-slate-500 truncate">{currentUser.email}</p>
                      <span className="mt-1 inline-flex items-center space-x-1 text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase">
                        {currentUser.role}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs font-semibold pt-1">
                    <button
                      onClick={() => { setActiveTab('orders'); setIsUserMenuOpen(false); }}
                      className="w-full px-3 py-2 rounded-xl hover:bg-slate-100 flex items-center space-x-2 text-slate-700 transition cursor-pointer"
                    >
                      <PackageCheck className="w-4 h-4 text-indigo-600" />
                      <span>Mes Commandes & Licences</span>
                    </button>

                    {(currentUser.role === 'admin' || currentUser.role === 'manager' || currentUser.role === 'support') && (
                      <button
                        onClick={() => { setActiveTab('admin'); setIsUserMenuOpen(false); }}
                        className="w-full px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 flex items-center space-x-2 font-bold transition cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4 text-indigo-600" />
                        <span>Console Admin ({currentUser.role.toUpperCase()})</span>
                      </button>
                    )}

                    <button
                      onClick={() => { logout(); setIsUserMenuOpen(false); }}
                      className="w-full px-3 py-2 rounded-xl hover:bg-rose-50 text-rose-600 flex items-center space-x-2 font-bold transition cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Se Déconnecter</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="flex xl:hidden overflow-x-auto pb-3 gap-2 border-t border-slate-200 pt-2 no-scrollbar">
          <button
            onClick={() => setActiveTab('shop')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
              activeTab === 'shop' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            🛍️ Boutique
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
              activeTab === 'orders' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            📦 Commandes
          </button>

          {currentUser?.role === 'admin' && (
            <>
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                  activeTab === 'admin' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                ⚙️ Admin Central
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                  activeTab === 'analytics' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                📊 Analytics
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
