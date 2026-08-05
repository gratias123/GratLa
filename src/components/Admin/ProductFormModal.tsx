import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Cpu, Upload, FileText, Trash2, Plus, AlertCircle, ShieldCheck, Tag } from 'lucide-react';
import { Product, ProductAttachment } from '../../types';
import { useStore } from '../../context/StoreContext';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  productToEdit?: Product | null;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  productToEdit
}) => {
  const { addProduct, updateProduct } = useStore();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Software' | 'Hardware' | 'Accessories' | 'Licences'>('Software');
  const [price, setPrice] = useState(0);
  const [originalPrice, setOriginalPrice] = useState(0);
  const [stock, setStock] = useState(10);
  const [minStockAlert, setMinStockAlert] = useState(3);
  const [sku, setSku] = useState('');
  const [licenseType, setLicenseType] = useState('Perpétuelle / Uniposte');
  const [version, setVersion] = useState('v2026.1');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [features, setFeatures] = useState<string[]>(['Clé de licence envoyée par e-mail']);
  const [featureInput, setFeatureInput] = useState('');

  // Attachments state
  const [attachments, setAttachments] = useState<ProductAttachment[]>([]);
  const [attName, setAttName] = useState('');
  const [attType, setAttType] = useState<'exe' | 'dmg' | 'pdf' | 'license' | 'other'>('exe');
  const [attSize, setAttSize] = useState('15 MB');
  const [attUrl, setAttUrl] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name);
      setCategory(productToEdit.category);
      setPrice(productToEdit.price);
      setOriginalPrice(productToEdit.originalPrice || 0);
      setStock(productToEdit.stock);
      setMinStockAlert(productToEdit.minStockAlert || 3);
      setSku(productToEdit.sku || `SKU-${Date.now().toString().slice(-4)}`);
      setLicenseType(productToEdit.licenseType || 'Perpétuelle / Uniposte');
      setVersion(productToEdit.version || 'v2026.1');
      setDescription(productToEdit.description);
      setImage(productToEdit.image);
      setFeatures(productToEdit.features || []);
      setAttachments(productToEdit.attachments || []);
    } else {
      setName('');
      setCategory('Software');
      setPrice(0);
      setOriginalPrice(0);
      setStock(20);
      setMinStockAlert(5);
      setSku(`SKU-GL-${Math.floor(1000 + Math.random() * 9000)}`);
      setLicenseType('Perpétuelle / Uniposte');
      setVersion('v2026.1');
      setDescription('');
      setImage('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80');
      setFeatures(['Licence certifiée authentique', 'Support technique GratLab 24/7', 'Téléchargement immédiat']);
      setAttachments([
        {
          id: 'att-1',
          name: 'Guide_Installation_GratLab.pdf',
          size: '1.2 MB',
          type: 'pdf',
          url: '#'
        }
      ]);
    }
  }, [productToEdit, isOpen]);

  const handleAddFeature = () => {
    if (featureInput.trim()) {
      setFeatures([...features, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleAddAttachment = () => {
    if (attName.trim()) {
      const newAtt: ProductAttachment = {
        id: `att-${Date.now()}`,
        name: attName.trim(),
        type: attType,
        size: attSize || '10 MB',
        url: attUrl || '#',
        downloadCount: 0
      };
      setAttachments([...attachments, newAtt]);
      setAttName('');
      setAttUrl('');
    }
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments(attachments.filter(a => a.id !== id));
  };

  const handleSimulateFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      let type: 'exe' | 'dmg' | 'pdf' | 'license' | 'other' = 'pdf';
      if (file.name.endsWith('.exe')) type = 'exe';
      else if (file.name.endsWith('.dmg')) type = 'dmg';
      else if (file.name.endsWith('.pdf')) type = 'pdf';
      else if (file.name.endsWith('.key') || file.name.endsWith('.lic')) type = 'license';

      const simulatedUrl = URL.createObjectURL(file);

      const newAtt: ProductAttachment = {
        id: `att-up-${Date.now()}`,
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        type,
        url: simulatedUrl,
        downloadCount: 0
      };
      setAttachments(prev => [...prev, newAtt]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (productToEdit) {
      updateProduct(productToEdit.id, {
        name,
        category,
        price,
        originalPrice: originalPrice > 0 ? originalPrice : undefined,
        stock,
        minStockAlert,
        sku,
        licenseType,
        version,
        description,
        image,
        features,
        attachments
      });
    } else {
      addProduct({
        name,
        category,
        price,
        originalPrice: originalPrice > 0 ? originalPrice : undefined,
        stock,
        minStockAlert,
        sku,
        licenseType,
        version,
        description,
        image,
        features,
        attachments
      });
    }

    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-8 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Cpu className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">
                  {productToEdit ? 'Éditer le Produit & Documents' : 'Nouveau Produit / Logiciel'}
                </h3>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto text-xs">
              
              {/* Basic Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nom du Produit / Logiciel *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="ex: AntiVirus Pro 2026 Edition"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Catégorie *</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-medium"
                  >
                    <option value="Software">Software / Logiciels</option>
                    <option value="Licences">Licences & Clés</option>
                    <option value="Hardware">Hardware / Matériel</option>
                    <option value="Accessories">Accessoires Tech</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Prix Vente (FCFA) * (0 = Gratuit)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-bold text-indigo-600"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Prix Barré / Initial (Optionnel)</label>
                  <input
                    type="number"
                    min="0"
                    value={originalPrice}
                    onChange={e => setOriginalPrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Quantité en Stock *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={stock}
                    onChange={e => setStock(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Seuil Alerte Stock Bas</label>
                  <input
                    type="number"
                    min="1"
                    value={minStockAlert}
                    onChange={e => setMinStockAlert(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-amber-600 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Code SKU / Référence</label>
                  <input
                    type="text"
                    value={sku}
                    onChange={e => setSku(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-600"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Type de Licence</label>
                  <input
                    type="text"
                    value={licenseType}
                    onChange={e => setLicenseType(e.target.value)}
                    placeholder="ex: Clé Perpétuelle 1 PC"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
              </div>

              {/* URL Image & Description */}
              <div className="space-y-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">URL de l'Image du Produit</label>
                  <input
                    type="text"
                    value={image}
                    onChange={e => setImage(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-600"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Description Complète</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Détails techniques, fonctionnalités clés et compatibilité..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-medium"
                  ></textarea>
                </div>
              </div>

              {/* Points Clés / Features */}
              <div className="space-y-2">
                <label className="block font-bold text-slate-700">Points Forts du Produit</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={featureInput}
                    onChange={e => setFeatureInput(e.target.value)}
                    placeholder="ex: Mises à jour gratuites à vie"
                    className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="px-3 py-2 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {features.map((feat, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-lg text-[11px] font-semibold flex items-center space-x-1">
                      <span>{feat}</span>
                      <button type="button" onClick={() => handleRemoveFeature(idx)} className="hover:text-rose-600 ml-1">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Section Fichiers / Documents de Téléchargement Direct */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-extrabold text-slate-900 flex items-center space-x-1.5">
                      <FileText className="w-4 h-4 text-indigo-600" />
                      <span>Fichiers & Pièces Jointes de Téléchargement</span>
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Installeurs, licences TXT, manuels PDF associés à ce produit.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] rounded-xl flex items-center space-x-1 shadow-sm cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Uploader un Fichier</span>
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleSimulateFileUpload}
                    className="hidden"
                  />
                </div>

                {/* Listed Attachments */}
                <div className="space-y-2">
                  {attachments.map(att => (
                    <div key={att.id} className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 font-bold text-[10px] uppercase">
                          {att.type}
                        </span>
                        <div>
                          <p className="font-bold text-slate-800 text-xs">{att.name}</p>
                          <p className="text-[10px] text-slate-400">{att.size}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveAttachment(att.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 cursor-pointer"
                >
                  {productToEdit ? 'Enregistrer les Modifications' : 'Créer le Produit'}
                </button>
              </div>

            </form>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductFormModal;
