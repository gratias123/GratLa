import React, { useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { StoreProvider, useStore } from './context/StoreContext';
import { SEOHead } from './components/SEOHead';
import Header from './components/Header';
import Hero from './components/Hero';
import CatalogSection from './components/CatalogSection';
import { GlobalRecommendationsSection } from './components/GlobalRecommendationsSection';
import { RecentlyViewedSection } from './components/RecentlyViewedSection';
import CustomerOrders from './components/CustomerOrders';
import AdminPanel from './components/Admin/AdminPanel';
import AnalyticsDashboard from './components/Analytics/AnalyticsDashboard';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import CheckoutModal from './components/CheckoutModal';
import ProductModal from './components/ProductModal';
import AuthModal from './components/AuthModal';
import { FaqAccordion } from './components/FaqAccordion';
import { ScrollToTop } from './components/ScrollToTop';
import { Product } from './types';
import { ShieldCheck, Lock, Download, Cpu, RefreshCw, Heart, KeyRound, Bell, X, ArrowRight, Package, AlertTriangle, Sparkles } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab, currentUser, openAuthModal, setActiveTab, activePushBanner, dismissPushBanner } = useStore();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const handleDirectBuy = (product: Product) => {
    setIsCheckoutOpen(true);
  };

  const isAdmin = currentUser?.role === 'admin';

  const getPushBannerIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <Package className="w-5 h-5 text-emerald-400" />;
      case 'stock':
        return <AlertTriangle className="w-5 h-5 text-amber-400" />;
      case 'promo':
        return <Sparkles className="w-5 h-5 text-indigo-400" />;
      default:
        return <Bell className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-600 selection:text-white antialiased">
      
      {/* Dynamic SEO & Head Tags Management */}
      <SEOHead />

      {/* Auth Modal */}
      <AuthModal />

      {/* Main Header */}
      <Header
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onQuickView={(p) => setQuickViewProduct(p)}
      />

      {/* Dynamic View Switcher */}
      <main className="flex-1">
        {activeTab === 'shop' && (
          <>
            <Hero />
            <CatalogSection
              onQuickView={(p) => setQuickViewProduct(p)}
              onDirectBuy={handleDirectBuy}
            />
            <RecentlyViewedSection
              onQuickView={(p) => setQuickViewProduct(p)}
              onDirectBuy={handleDirectBuy}
            />
            <GlobalRecommendationsSection />
          </>
        )}

        {activeTab === 'orders' && <CustomerOrders />}

        {activeTab === 'admin' && (
          isAdmin ? (
            <AdminPanel />
          ) : (
            <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-3xl text-center shadow-xl space-y-4">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-200 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Accès Administrateur Restreint</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                La console d'administration centrale est réservée à l'administrateur principal. Connectez-vous avec vos identifiants administrateur.
              </p>
              <div className="pt-2 flex flex-col space-y-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition"
                >
                  Se Connecter en Admin Central
                </button>
                <button
                  onClick={() => setActiveTab('shop')}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
                >
                  Retourner à la Boutique
                </button>
              </div>
            </div>
          )
        )}

        {activeTab === 'analytics' && (
          isAdmin ? (
            <AnalyticsDashboard />
          ) : (
            <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-3xl text-center shadow-xl space-y-4">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-200 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Accès Analytique Restreint</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Les métriques financières et graphiques de ventes globales sont réservés au compte administratif central.
              </p>
              <button
                onClick={() => openAuthModal('login')}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition"
              >
                Accéder via Compte Admin
              </button>
            </div>
          )
        )}
      </main>

      {/* Live Push Notification Toast Banner Overlay */}
      {activePushBanner && (
        <div className="fixed top-20 right-4 z-50 max-w-sm w-full bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-4 text-white animate-in slide-in-from-top-4 fade-in duration-300">
          <div className="flex items-start space-x-3">
            <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700/80 shrink-0">
              {getPushBannerIcon(activePushBanner.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-wide flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                  <span>Notification Push</span>
                </span>
                <button onClick={dismissPushBanner} className="text-slate-400 hover:text-white p-0.5">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h4 className="text-xs font-bold text-white mt-0.5 truncate">{activePushBanner.title}</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed line-clamp-2">{activePushBanner.message}</p>
              {activePushBanner.linkView && (
                <button
                  onClick={() => {
                    setActiveTab(activePushBanner.linkView!);
                    dismissPushBanner();
                  }}
                  className="mt-2.5 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] rounded-lg inline-flex items-center space-x-1 transition shadow-sm"
                >
                  <span>Voir la section</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onDirectBuy={handleDirectBuy}
      />

      {/* Global Footer */}
      <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs py-10 mt-16 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Accordion FAQ Section */}
          <FaqAccordion />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-white text-sm shadow-md shadow-indigo-200">
                  G
                </div>
                <span className="font-bold text-base text-slate-900">Grat<span className="text-indigo-600">Lab</span></span>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed">
                Plateforme e-commerce GratLab spécialisée dans la distribution de logiciels professionnels, licences perpétuelles et matériel high-tech avec inventaire automatisé.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-3">Plateforme</h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li><span className="hover:text-indigo-600 cursor-pointer">Boutique & Catalogues</span></li>
                <li><span className="hover:text-indigo-600 cursor-pointer">Téléchargements Directs</span></li>
                <li><span className="hover:text-indigo-600 cursor-pointer">Générateur de Clés de Licence</span></li>
                <li><span className="hover:text-indigo-600 cursor-pointer">Alertes de Stock Automatiques</span></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-3">Sécurité & Confiance</h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Paiement SSL 256-bit</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Lock className="w-4 h-4 text-indigo-600" />
                  <span>Traitement des Cartes Conforme PCI-DSS</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Download className="w-4 h-4 text-blue-600" />
                  <span>Serveurs de Téléchargement Haute Vitesse</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-3">Support Client</h4>
              <p className="text-xs text-slate-500 mb-2">
                Assistance technique 24/7 pour le déploiement de vos licences logiciels.
              </p>
              <div className="px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-indigo-700 font-mono text-[11px] font-semibold">
                support@gratlab.com
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2">
            <span>© 2026 GratLab — Tous droits réservés. Design Bento Grid Ergonomique.</span>
            <span>Système de gestion automatique des stocks & notifications push en temps réel.</span>
          </div>

        </div>
      </footer>

      {/* Floating Scroll to Top button for enhanced UX navigation */}
      <ScrollToTop />

    </div>
  );
};

export default function App() {
  return (
    <HelmetProvider>
      <StoreProvider>
        <MainContent />
      </StoreProvider>
    </HelmetProvider>
  );
}
