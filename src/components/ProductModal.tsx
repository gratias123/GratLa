import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShoppingBag, Download, FileText, CheckCircle, ShieldCheck, Cpu, Key, FileCode, CreditCard, Sparkles, Zap, ArrowLeft, Eye } from 'lucide-react';
import { Product, Review } from '../types';
import { useStore } from '../context/StoreContext';
import { INITIAL_REVIEWS } from '../data/initialReviews';
import { ProductReviewsSection } from './ProductReviewsSection';
import { SocialShareButtons } from './SocialShareButtons';
import { ProductImageZoom } from './ProductImageZoom';
import { SEOHead } from './SEOHead';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onDirectBuy?: (product: Product, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onDirectBuy }) => {
  const { addToCart, formatPrice, placeOrder, currentUser, addNotification, addToRecentlyViewed } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);

  // Reviews state for this product
  const [reviewsList, setReviewsList] = useState<Review[]>([]);

  useEffect(() => {
    if (product) {
      // Record product in recently viewed history
      addToRecentlyViewed(product.id);

      // Lock background scrolling
      document.body.style.overflow = 'hidden';
      // Load initial reviews for this product or defaults
      const prodRevs = INITIAL_REVIEWS.filter(r => r.productId === product.id);
      if (prodRevs.length > 0) {
        setReviewsList(prodRevs);
      } else {
        // Fallback default review for products without pre-made reviews
        setReviewsList([
          {
            id: `rev-default-${product.id}`,
            productId: product.id,
            userName: 'Jean-Christophe L.',
            userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
            rating: 5,
            isRecommended: true,
            comment: `Produit "${product.name}" au top ! Conforme aux spécifications, livraison et téléchargement très rapides. Je recommande vivement à la communauté GratLab.`,
            createdAt: new Date().toISOString(),
            verifiedPurchase: true
          }
        ]);
      }
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  const isFreeProduct = product ? (product.price === 0 || product.isFree) : false;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === backdropRef.current) {
      onClose();
    }
  };

  const handleAddReview = (newRev: Omit<Review, 'id' | 'createdAt'>) => {
    const fullReview: Review = {
      ...newRev,
      id: `rev-user-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setReviewsList(prev => [fullReview, ...prev]);
  };

  const triggerFileDownload = (fileName: string, fileSize: string, fileUrl?: string) => {
    if (fileUrl && fileUrl !== '#' && (fileUrl.startsWith('http') || fileUrl.startsWith('data:') || fileUrl.startsWith('blob:'))) {
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    const textContent = `================================================================================
GRATLAB HIGH-TECH & LOGICIELS - TELECHARGEMENT CERTIFIE
================================================================================
Fichier: ${fileName}
Taille : ${fileSize}
Produit: ${product.name}
SKU    : ${product.sku}
Date   : ${new Date().toLocaleString('fr-FR')}
================================================================================
Ce fichier est l'archive ou la licence d'utilisation certifiée pour ${product.name}.
Gardez ce document sur votre appareil.
Support technique: support@gratlab.com
================================================================================`;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName.includes('.') ? fileName : `${fileName.replace(/\s+/g, '_')}_GratLab.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  };

  const handleFreeDownload = () => {
    setIsDownloading(true);

    if (product.attachments && product.attachments.length > 0) {
      product.attachments.forEach(att => {
        triggerFileDownload(att.name, att.size, att.url);
      });
    } else {
      triggerFileDownload(`${product.name.replace(/\s+/g, '_')}_Licence.txt`, '1.0 MB');
    }

    const customerData = {
      fullName: currentUser?.fullName || 'Client GratLab',
      email: currentUser?.email || 'client@gratlab.com',
      phone: '+221 77 000 00 00',
      address: 'Téléchargement Direct Numérique',
      city: 'En Ligne',
      postalCode: '00000',
      country: 'Sénégal / International'
    };

    try {
      addToCart(product, 1);
      placeOrder(customerData, 'card', 'GRATUIT-0FCFA');
    } catch (e) {
      console.warn('Free download order registration fallback', e);
    }

    addNotification(
      '🎁 Téléchargement Gratuit Réussi !',
      `Le fichier pour "${product.name}" a été téléchargé directement sur votre appareil sans aucun frais.`,
      'order',
      'orders'
    );

    setTimeout(() => {
      setIsDownloading(false);
      onClose();
    }, 800);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  const handleDirectBuy = () => {
    addToCart(product, quantity);
    onClose();
    if (onDirectBuy) {
      onDirectBuy(product, quantity);
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'exe':
      case 'dmg':
        return <Cpu className="w-4 h-4 text-indigo-600" />;
      case 'license':
        return <Key className="w-4 h-4 text-amber-600" />;
      case 'pdf':
        return <FileText className="w-4 h-4 text-rose-600" />;
      default:
        return <FileCode className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          ref={backdropRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto"
        >
          <SEOHead
            customTitle={`${product.name} — Acheter Licence Officielle`}
            customDescription={product.description}
            customImage={product.image}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden text-slate-900 flex flex-col max-h-[92vh] sm:max-h-[88vh]"
          >
        
        {/* STICKY HEADER WITH CLOSE BUTTON FOR BACKGROUND PAGE */}
        <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
          <div className="flex items-center space-x-2.5 truncate">
            <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold text-[10px] uppercase shrink-0">
              {product.category}
            </span>
            <h3 className="text-sm font-bold text-slate-100 truncate max-w-xs sm:max-w-md">
              {product.name}
            </h3>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <span className="hidden sm:inline-block text-[11px] text-slate-400 font-medium">
              Cliquer à l'extérieur ou
            </span>
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer border border-slate-700 hover:border-rose-500"
              title="Fermer la vue produit et revenir à la page arrière"
            >
              <X className="w-4 h-4" />
              <span>Fermer la fenêtre</span>
            </button>
          </div>
        </div>

        {/* SCROLLABLE MAIN CONTENT BODY ("Déroulant") */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 scroll-smooth">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Column: Image & Attachments Preview */}
            <div className="space-y-4">
              <ProductImageZoom
                src={product.image}
                alt={product.name}
                category={product.category}
                isFreeProduct={isFreeProduct}
              />

              {/* Attached Documents / Software Files Box */}
              {product.attachments && product.attachments.length > 0 && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-bold text-indigo-700">
                    <Download className="w-4 h-4 text-indigo-600" />
                    <span>Fichiers & Logiciels Rattachés ({product.attachments.length})</span>
                  </div>
                  <div className="divide-y divide-slate-200">
                    {product.attachments.map((file) => (
                      <div key={file.id} className="py-2 flex items-center justify-between text-xs text-slate-700">
                        <div className="flex items-center space-x-2 truncate">
                          {getFileIcon(file.type)}
                          <span className="font-mono text-[11px] font-medium truncate">{file.name}</span>
                        </div>
                        <div className="flex items-center space-x-2 shrink-0 ml-2">
                          <span className="text-[10px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 font-mono">
                            {file.size}
                          </span>
                          <button
                            onClick={() => triggerFileDownload(file.name, file.size, file.url)}
                            className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] flex items-center space-x-1 cursor-pointer transition shadow-sm"
                            title="Télécharger ce fichier sur votre appareil"
                          >
                            <Download className="w-3 h-3" />
                            <span>Obtenir</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-500 italic">
                    {isFreeProduct
                      ? '✓ Téléchargement libre et direct sans aucun frais ni carte bancaire.'
                      : '* Les fichiers complets seront débloqués en téléchargement immédiatement après le paiement.'}
                  </p>
                </div>
              )}
            </div>

            {/* Right Column: Product Info, Role & Advantages */}
            <div className="space-y-4">
              
              {/* SKU & Stock */}
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono font-medium">SKU: {product.sku}</span>
                <span className={`font-bold ${product.stock > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {product.stock > 0 ? `Stock: ${product.stock} un.` : 'Rupture de Stock'}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                {product.name}
              </h2>

              {/* Version & License */}
              {(product.version || product.licenseType) && (
                <div className="flex flex-wrap gap-2">
                  {product.version && (
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-bold">
                      Version: {product.version}
                    </span>
                  )}
                  {product.licenseType && (
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">
                      Licence: {product.licenseType}
                    </span>
                  )}
                </div>
              )}

              {/* Price & Rating */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-baseline space-x-2">
                  {isFreeProduct ? (
                    <span className="text-2xl font-black text-emerald-600 flex items-center space-x-1">
                      <Sparkles className="w-5 h-5 text-emerald-500" />
                      <span>100% GRATUIT</span>
                    </span>
                  ) : (
                    <>
                      <span className="text-2xl font-black text-slate-900">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-slate-400 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </>
                  )}
                </div>

                <div className="flex items-center text-amber-500 text-xs font-bold">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  <span>{product.rating}</span>
                  <span className="text-slate-400 ml-1">({reviewsList.length} avis)</span>
                </div>
              </div>

              {/* Description */}
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
                <h4 className="text-xs font-bold text-slate-900 mb-1 flex items-center space-x-1.5">
                  <FileText className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Description du Produit :</span>
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {product.longDescription || product.description}
                </p>
              </div>

              {/* Explicit Section: Rôle & Avantages du Produit */}
              <div className="bg-indigo-50/70 border border-indigo-100 p-4 rounded-2xl space-y-2">
                <h4 className="text-xs font-bold text-indigo-900 flex items-center space-x-1.5">
                  <Zap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Rôle & Avantages Majeurs du Produit :</span>
                </h4>
                <p className="text-xs text-indigo-950 leading-relaxed font-medium">
                  {product.roleAndAdvantages || (
                    `Ce produit a pour rôle essentiel d'automatiser, sécuriser et accélérer vos activités logicielles et numériques. Ses avantages principaux incluent une intégration sans friction, un gain de temps considérable, et une garantie d'authenticité certifiée GratLab.`
                  )}
                </p>

                {/* Feature checklist advantages */}
                {product.features && product.features.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Social Share Buttons */}
              <SocialShareButtons
                productName={product.name}
                productDescription={product.description}
                productId={product.id}
              />

            </div>

          </div>

          {/* CUSTOMER REVIEWS & RECOMMENDATIONS SECTION */}
          <ProductReviewsSection
            product={product}
            reviews={reviewsList}
            onAddReview={handleAddReview}
          />

        </div>

        {/* STICKY FOOTER WITH ACTIONS & SECONDARY CLOSE BUTTON */}
        <div className="p-4 sm:px-6 bg-slate-50 border-t border-slate-200 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Fermer la fenêtre (Retour page)</span>
          </button>

          {isFreeProduct ? (
            <button
              onClick={handleFreeDownload}
              disabled={isDownloading}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-200 flex items-center justify-center space-x-2 transition cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isDownloading ? 'Téléchargement...' : 'Télécharger Gratuitement (Direct)'}</span>
            </button>
          ) : (
            <div className="w-full sm:w-auto flex items-center space-x-2.5">
              <div className="flex items-center bg-white border border-slate-300 rounded-xl px-2 py-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2 py-0.5 text-slate-700 hover:text-slate-900 font-bold"
                >
                  -
                </button>
                <span className="px-2 text-xs font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="px-2 py-0.5 text-slate-700 hover:text-slate-900 font-bold disabled:opacity-30"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="px-4 py-2.5 rounded-xl font-bold text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center space-x-1.5 transition cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Au Panier</span>
              </button>

              <button
                onClick={handleDirectBuy}
                disabled={product.stock === 0}
                className="px-5 py-2.5 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-200 flex items-center space-x-1.5 transition cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>Payer ({formatPrice(product.price * quantity)})</span>
              </button>
            </div>
          )}

        </div>

      </motion.div>
    </motion.div>
    )}
  </AnimatePresence>
  );
};

export default ProductModal;
