import React, { useState, useRef } from 'react';
import { X, FileSpreadsheet, Upload, Download, CheckCircle2, Smartphone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface CSVImportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CSVImportModal: React.FC<CSVImportModalProps> = ({ isOpen, onClose }) => {
  const { importProductsFromCSV } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const SAMPLE_CSV = `Nom,Categorie,Prix,Stock,SKU,Description
"Neural Engine SDK 2026",Software,349,15,SKU-SDK-991,"Framework IA avec accélération GPU"
"UltraDisplay 32K Monitor",Hardware,799,8,SKU-MON-102,"Écran 32 pouces OLED HDR"
"Docker Enterprise Suite",Software,199,25,SKU-DOC-404,"Licence serveur avec support 24/7"
"Mechanical Keycap Set RGB",Accessories,49,50,SKU-KEY-88,"Touches PBT double-shot"`;

  const [csvText, setCsvText] = useState(SAMPLE_CSV);
  const [importCount, setImportCount] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) {
          setCsvText(text);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleRunImport = () => {
    const count = importProductsFromCSV(csvText);
    setImportCount(count);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-8 text-slate-900">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">
              Importation de Produits & Documents (CSV)
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            Importez votre catalogue de logiciels, matériels, descriptions et stock à partir d'un fichier CSV. Les documents de garantie et guides PDF par défaut seront rattachés automatiquement.
          </p>

          <input
            type="file"
            accept=".csv, text/csv"
            ref={fileInputRef}
            onChange={handleFileSelect}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-3 px-4 bg-emerald-50 hover:bg-emerald-100 border-2 border-dashed border-emerald-300 rounded-2xl flex items-center justify-center space-x-2 text-xs font-bold text-emerald-950 transition"
          >
            <Smartphone className="w-4 h-4 text-emerald-600" />
            <Upload className="w-4 h-4 text-emerald-600" />
            <span>📱 Parcourir et Importer un Fichier .CSV depuis votre Téléphone</span>
          </button>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-slate-800">Contenu du Fichier CSV :</label>
              <button
                type="button"
                onClick={() => setCsvText(SAMPLE_CSV)}
                className="text-[11px] text-indigo-600 hover:underline flex items-center space-x-1 font-bold"
              >
                <Download className="w-3 h-3" />
                <span>Charger un Exemple</span>
              </button>
            </div>
            <textarea
              rows={8}
              value={csvText}
              onChange={e => setCsvText(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-500 shadow-inner"
            ></textarea>
          </div>

          {importCount !== null && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{importCount} produit(s) importé(s) avec succès dans le catalogue !</span>
            </div>
          )}

          <div className="pt-3 flex justify-end space-x-2 border-t border-slate-100">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
            >
              Fermer
            </button>

            <button
              onClick={handleRunImport}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-200 flex items-center space-x-2"
            >
              <Upload className="w-4 h-4" />
              <span>Lancer l'Importation</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CSVImportModal;
