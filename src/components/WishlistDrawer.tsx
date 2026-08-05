import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ConfirmModal from './ConfirmModal';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ isOpen, onClose }) => {
  const { wishlist, products, toggleWishlist, addToCart, formatPrice } = useStore();
  const [itemToDelete, setItemToDelete] = useState<{ id: string; name: string } | null>(null);

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  const confirmDelete = () => {
    if (itemToDelete) {
      toggleWishlist(itemToDelete.id);
      setItemToDelete(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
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
              {/* Header */}
              <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-white">
                <div className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-rose-500 fill-current" />
                  <h2 className="text-base font-bold text-slate-900">Mes Favoris</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200">
                    {wishlistedProducts.length} produit(s)
                  </span>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-slate-100">
                {wishlistedProducts.length === 0 ? (
                  <div className="text-center py-16 space-y-2 text-slate-500">
                    <Heart className="w-12 h-12 mx-auto text-slate-300 opacity-60" />
                    <p className="text-xs font-medium">Aucun favori pour l'instant.</p>
                  </div>
                ) : (
                  wishlistedProducts.map(product => (
                    <div key={product.id} className="pt-4 first:pt-0 flex space-x-3 items-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 rounded-2xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-slate-900 truncate">{product.name}</h4>
                        <p className="text-xs font-extrabold text-indigo-600 mt-1">{formatPrice(product.price)}</p>

                        <button
                          onClick={() => {
                            addToCart(product, 1);
                            toggleWishlist(product.id);
                          }}
                          disabled={product.stock === 0}
                          className="mt-2 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] flex items-center space-x-1 shadow-sm cursor-pointer"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>Ajouter au Panier</span>
                        </button>
                      </div>

                      <button
                        onClick={() => setItemToDelete({ id: product.id, name: product.name })}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                        title="Retirer des favoris"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

            </motion.div>
          </motion.div>

          <ConfirmModal
            isOpen={!!itemToDelete}
            onClose={() => setItemToDelete(null)}
            onConfirm={confirmDelete}
            title="Retirer des favoris ?"
            message="Êtes-vous sûr de vouloir retirer cet article de votre liste de souhaits ?"
            itemName={itemToDelete?.name}
            confirmText="Retirer des favoris"
            cancelText="Conserver"
          />
        </>
      )}
    </AnimatePresence>
  );
};

export default WishlistDrawer;
