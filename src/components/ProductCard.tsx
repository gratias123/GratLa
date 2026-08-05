import React from 'react';
import { ShoppingBag, Eye, Heart, Star, FileText, Download, AlertTriangle, CheckCircle2, ShieldX, CreditCard } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onDirectBuy?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView, onDirectBuy }) => {
  const { addToCart, wishlist, toggleWishlist, formatPrice } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  const getStockBadge = () => {
    if (product.stock === 0) {
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold">
          <ShieldX className="w-3 h-3 text-rose-600" />
          <span>Rupture de stock</span>
        </span>
      );
    }
    if (product.stock <= product.minStockAlert) {
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold animate-pulse">
          <AlertTriangle className="w-3 h-3 text-amber-600" />
          <span>Stock Faible ({product.stock})</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
        <span>En Stock ({product.stock})</span>
      </span>
    );
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      id={`product-card-${product.id}`}
      className="group bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-indigo-300 hover:shadow-xl transition-all duration-300 flex flex-col h-full shadow-sm"
    >
      {/* Product Image & Top Badges - Clicking Image Opens Detail Modal */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-video sm:aspect-square overflow-hidden bg-slate-100 cursor-pointer group/img"
        title="Cliquer pour voir la description, le rôle et télécharger le produit"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover/img:scale-108 transition-transform duration-500"
          loading="lazy"
        />

        {/* Hover Overlay Message */}
        <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center p-2 text-center">
          <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-xl text-slate-900 font-bold text-xs shadow-lg flex items-center space-x-1.5">
            <Eye className="w-3.5 h-3.5 text-indigo-600" />
            <span>Voir Fiche & Rôle</span>
          </span>
        </div>

        {/* Top Left Discount or Featured / Free Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {(product.price === 0 || product.isFree) ? (
            <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-black text-[11px] shadow-sm uppercase tracking-wider">
              100% GRATUIT
            </span>
          ) : discountPercent > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-extrabold text-[11px] shadow-sm">
              -{discountPercent}%
            </span>
          )}
          <span className="px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md text-slate-800 font-semibold text-[10px] uppercase border border-slate-200 shadow-sm">
            {product.category}
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md transition z-10 ${
            isWishlisted
              ? 'bg-rose-500 text-white shadow-md'
              : 'bg-white/90 text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
          title={isWishlisted ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Attached Files Indicator if software/docs */}
        {product.attachments && product.attachments.length > 0 && (
          <div className="absolute bottom-3 left-3 z-10 flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold backdrop-blur-md">
            <FileText className="w-3 h-3 text-indigo-600" />
            <span>{product.attachments.length} Fichier(s) Joint(s)</span>
          </div>
        )}
      </div>

      {/* Product Content Body */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        <div>
          {/* Stock Status & License Type */}
          <div className="flex items-center justify-between mb-2">
            {getStockBadge()}
            {product.licenseType && (
              <span className="text-[10px] font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                {product.licenseType}
              </span>
            )}
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onQuickView(product)}
            className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center space-x-2 mt-3">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-xs font-bold ml-1 text-slate-800">{product.rating}</span>
            </div>
            <span className="text-[11px] text-slate-500">({product.reviewsCount} avis)</span>
            <span className="text-slate-300">•</span>
            <span className="text-[10px] font-mono text-slate-400">{product.sku}</span>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            {(product.price === 0 || product.isFree) ? (
              <div className="text-base font-black text-emerald-600 tracking-tight flex items-center space-x-1">
                <Download className="w-4 h-4 text-emerald-600" />
                <span>GRATUIT</span>
              </div>
            ) : (
              <div className="text-lg font-black text-slate-900 tracking-tight">
                {formatPrice(product.price)}
              </div>
            )}
            {product.originalPrice && product.price > 0 && (
              <span className="text-xs text-slate-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-1 sm:space-x-1.5">
            <button
              onClick={() => onQuickView(product)}
              className="p-2 sm:p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition shrink-0"
              title="Aperçu, rôle & documents"
            >
              <Eye className="w-4 h-4" />
            </button>

            {(product.price === 0 || product.isFree) ? (
              <button
                onClick={() => onQuickView(product)}
                className="px-3.5 py-2 sm:py-2.5 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-200 flex items-center space-x-1.5 transition cursor-pointer"
                title="Télécharger gratuitement"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger</span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => addToCart(product, 1)}
                  disabled={product.stock === 0}
                  className={`px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer ${
                    product.stock === 0
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                      : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200'
                  }`}
                  title="Ajouter au panier"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Panier</span>
                </button>

                <button
                  onClick={() => {
                    addToCart(product, 1);
                    if (onDirectBuy) {
                      onDirectBuy(product);
                    }
                  }}
                  disabled={product.stock === 0}
                  className={`px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer ${
                    product.stock === 0
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-200'
                  }`}
                  title="Payer directement"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Payer</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
