import React from 'react';
import { History, Eye, ShoppingBag, Trash2, X, Sparkles, CheckCircle2, AlertTriangle, ShieldX, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

interface RecentlyViewedSectionProps {
  onQuickView: (product: Product) => void;
  onDirectBuy?: (product: Product) => void;
}

export const RecentlyViewedSection: React.FC<RecentlyViewedSectionProps> = ({ onQuickView, onDirectBuy }) => {
  const {
    products,
    recentlyViewedIds,
    removeFromRecentlyViewed,
    clearRecentlyViewed,
    addToCart,
    formatPrice
  } = useStore();

  // Retrieve products in order of recentlyViewedIds
  const recentlyViewedProducts: Product[] = recentlyViewedIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => p !== undefined);

  if (recentlyViewedProducts.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 text-center shadow-sm space-y-3">
          <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto border border-slate-200">
            <History className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Récemment Consultés</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Aucun produit dans votre historique récent. Parcourez le catalogue et cliquez sur une fiche produit pour la retrouver ici.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="recently-viewed-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-xs">
            <History className="w-3.5 h-3.5 text-indigo-600" />
            <span>Historique de Navigation</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center space-x-2">
            <span>Récemment Consultés</span>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
              {recentlyViewedProducts.length}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Retrouvez rapidement les derniers logiciels, clés et équipements que vous avez explorés.
          </p>
        </div>

        {/* Clear History Button */}
        <button
          onClick={clearRecentlyViewed}
          className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-xs font-bold border border-slate-200 hover:border-rose-200 transition cursor-pointer self-start sm:self-auto shrink-0"
          title="Effacer tout l'historique de consultation"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Effacer l'historique</span>
        </button>
      </div>

      {/* Grid of Recently Viewed Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {recentlyViewedProducts.map((product) => {
          const discountPercent = product.originalPrice
            ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
            : 0;

          return (
            <div
              key={product.id}
              className="group bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-indigo-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between shadow-sm relative"
            >
              {/* Remove item button overlay */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFromRecentlyViewed(product.id);
                }}
                className="absolute top-2.5 right-2.5 z-20 p-1.5 rounded-xl bg-slate-900/60 hover:bg-rose-600 text-white backdrop-blur-md transition cursor-pointer shadow-md"
                title="Retirer cet article de l'historique"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Product Thumbnail */}
              <div
                onClick={() => onQuickView(product)}
                className="relative aspect-video sm:aspect-square overflow-hidden bg-slate-100 cursor-pointer group/img"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                  loading="lazy"
                />

                {/* Category & Badge Overlay */}
                <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
                  {(product.price === 0 || product.isFree) ? (
                    <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white font-black text-[10px] uppercase shadow-sm">
                      GRATUIT
                    </span>
                  ) : discountPercent > 0 && (
                    <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white font-extrabold text-[10px] shadow-sm">
                      -{discountPercent}%
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-md text-slate-800 font-semibold text-[9px] uppercase border border-slate-200 shadow-sm">
                    {product.category}
                  </span>
                </div>

                <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center p-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-slate-900 font-bold text-xs shadow-md flex items-center space-x-1">
                    <Eye className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Revoir</span>
                  </span>
                </div>
              </div>

              {/* Product Info & Actions */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <h4
                    onClick={() => onQuickView(product)}
                    className="text-xs font-bold text-slate-900 hover:text-indigo-600 transition line-clamp-1 cursor-pointer"
                    title={product.name}
                  >
                    {product.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-snug">
                    {product.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-extrabold text-slate-900 block">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-[10px] text-slate-400 line-through block">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <button
                      onClick={() => onQuickView(product)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
                      title="Voir les détails"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                      className="px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center space-x-1 shadow-sm transition disabled:opacity-40 cursor-pointer"
                      title="Ajouter au panier"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">+</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
