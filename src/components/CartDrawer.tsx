import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag, Sparkles, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ConfirmModal from './ConfirmModal';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onOpenCheckout }) => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    cartTotal,
    formatPrice
  } = useStore();

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Deletion Confirmation State
  const [itemToDelete, setItemToDelete] = useState<{ id: string; name: string } | null>(null);

  let discountAmount = 0;
  if (appliedPromo === 'PROMO10' || appliedPromo === 'TECH2026' || appliedPromo === 'WELCOME10' || appliedPromo === 'OFFRE10' || appliedPromo === 'GRATLAB') {
    discountAmount = cartTotal * 0.10;
  } else if (appliedPromo === 'VIP20' || appliedPromo === 'PROMO20') {
    discountAmount = cartTotal * 0.20;
  } else if (appliedPromo === 'GRATIS' || appliedPromo === 'FREE100') {
    discountAmount = cartTotal;
  }

  const freeShippingThreshold = 150;
  const progressToFreeShipping = Math.min(100, (cartTotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartTotal);

  const handleApplyPromo = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    setPromoError(null);

    if (!code) {
      setPromoError('Veuillez saisir un code promo.');
      return;
    }

    if (
      code === 'PROMO10' ||
      code === 'TECH2026' ||
      code === 'WELCOME10' ||
      code === 'OFFRE10' ||
      code === 'GRATLAB' ||
      code === 'VIP20' ||
      code === 'PROMO20' ||
      code === 'GRATIS' ||
      code === 'FREE100'
    ) {
      setAppliedPromo(code);
      setPromoError(null);
    } else {
      setPromoError('Code promo invalide. Essayez "TECH2026" (-10%) ou "VIP20" (-20%).');
    }
  };

  const handleDecrementQuantity = (productId: string, productName: string, currentQty: number) => {
    if (currentQty <= 1) {
      setItemToDelete({ id: productId, name: productName });
    } else {
      updateCartQuantity(productId, currentQty - 1);
    }
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      removeFromCart(itemToDelete.id);
      setItemToDelete(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <ConfirmModal
            isOpen={!!itemToDelete}
            onClose={() => setItemToDelete(null)}
            onConfirm={confirmDelete}
            title="Retirer l'article du panier ?"
            message="Êtes-vous sûr de vouloir supprimer cet élément de votre panier ?"
            itemName={itemToDelete?.name}
            confirmText="Retirer du panier"
            cancelText="Conserver"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="w-full max-w-md bg-white border-l border-slate-200 text-slate-900 flex flex-col h-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-white">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-indigo-600" />
                  <h2 className="text-base font-bold text-slate-900">Mon Panier</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
                    {cart.length} article(s)
                  </span>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

          {/* Free Shipping Progress Bar */}
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center space-x-1 font-semibold text-slate-700">
                <Truck className="w-3.5 h-3.5 text-indigo-600" />
                <span>
                  {remainingForFreeShipping === 0
                    ? '🎉 Livraison offerte débloquée !'
                    : `Plus que ${formatPrice(remainingForFreeShipping)} pour la livraison gratuite`}
                </span>
              </span>
              <span className="font-bold text-indigo-600">{Math.round(progressToFreeShipping)}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-indigo-600 h-full transition-all duration-300"
                style={{ width: `${progressToFreeShipping}%` }}
              ></div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-slate-100">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-12 h-12 mx-auto text-slate-300 opacity-60" />
                <p className="text-sm text-slate-500 font-medium">Votre panier est actuellement vide.</p>
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 shadow-sm"
                >
                  Découvrir nos produits
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.product.id} className="pt-4 first:pt-0 flex space-x-3 items-center">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-2xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 truncate">{item.product.name}</h4>
                    <p className="text-[11px] text-slate-500">{formatPrice(item.product.price)} / unité</p>

                    <div className="flex items-center justify-between mt-2">
                      {/* Quantity controls */}
                      <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl">
                        <button
                          onClick={() => handleDecrementQuantity(item.product.id, item.product.name, item.quantity)}
                          className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-900 font-bold"
                          title="Diminuer la quantité"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 text-xs font-bold text-slate-900">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-900 font-bold"
                          title="Augmenter la quantité"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-xs font-extrabold text-indigo-600">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setItemToDelete({ id: item.product.id, name: item.product.name })}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                    title="Supprimer du panier"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer: Promo & Checkout */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-white space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value);
                        if (promoError) setPromoError(null);
                      }}
                      placeholder="Code promo (ex: TECH2026, VIP20)"
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm transition cursor-pointer shrink-0"
                  >
                    Appliquer
                  </button>
                </div>

                {promoError && (
                  <div className="text-[11px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-xl flex items-center justify-between animate-in fade-in">
                    <span>{promoError}</span>
                    <button
                      type="button"
                      onClick={() => setPromoError(null)}
                      className="text-rose-400 hover:text-rose-700 ml-2"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {appliedPromo && (
                  <div className="flex items-center justify-between text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200 animate-in fade-in">
                    <span className="flex items-center space-x-1.5 font-bold">
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      <span>Code <strong>{appliedPromo}</strong> appliqué !</span>
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-emerald-700">-{formatPrice(discountAmount)}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setAppliedPromo(null);
                          setPromoCode('');
                          setPromoError(null);
                        }}
                        className="text-slate-500 hover:text-rose-600 text-[11px] font-bold underline cursor-pointer ml-1"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                )}
              </form>

              {/* Price Totals */}
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span className="font-semibold text-slate-900">{formatPrice(cartTotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Réduction Code Promo</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Livraison</span>
                  <span className="text-slate-500">
                    {remainingForFreeShipping === 0 ? 'Gratuite' : 'Calculée à l\'étape suivante'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-100">
                  <span>Total Estimé</span>
                  <span className="text-indigo-600">{formatPrice(cartTotal - discountAmount)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => {
                  onClose();
                  onOpenCheckout();
                }}
                className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-md shadow-indigo-200 transition flex items-center justify-center space-x-2 cursor-pointer"
              >
                <ShieldCheck className="w-5 h-5 text-indigo-200" />
                <span>Commander (Paiement Sécurisé)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[10px] text-center text-slate-400 flex items-center justify-center space-x-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Garantie SSL 256-Bit • Facturation automatique</span>
              </div>

            </div>
          )}

        </motion.div>
      </motion.div>
    </>
  )}
</AnimatePresence>
  );
};

export default CartDrawer;
