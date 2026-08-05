import React, { useState } from 'react';
import { Package, Download, Key, Truck, Clock, CheckCircle2, FileText, ChevronRight, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';

export const CustomerOrders: React.FC = () => {
  const { orders, products, formatPrice, currentUser, openAuthModal } = useStore();
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'Tous'>('Tous');
  const [searchQuery, setSearchQuery] = useState('');

  const handleDownloadInvoice = (order: any) => {
    const invoiceContent = `
==================================================
              GRATLAB ENTERPRISE 2026             
                  FACTURE D'ACHAT                 
==================================================
Commande N°: ${order.id}
Date: ${new Date(order.createdAt).toLocaleString('fr-FR')}
Statut de la commande: ${order.status.toUpperCase()}

INFORMATIONS CLIENT:
--------------------
Nom: ${order.customer.fullName}
Email: ${order.customer.email}
Téléphone: ${order.customer.phone}
Adresse de livraison: ${order.customer.address}, ${order.customer.city} (${order.customer.postalCode}), ${order.customer.country}

DÉTAILS DES ARTICLES:
---------------------
${order.items.map((i: any) => `• ${i.productName} | Qté: ${i.quantity} | Prix unitaire: ${formatPrice(i.unitPrice)} | Total: ${formatPrice(i.unitPrice * i.quantity)}`).join('\n')}

==================================================
TOTAL FACTURE: ${formatPrice(order.totalAmount)}
==================================================
Mode de paiement: ${order.paymentMethod.toUpperCase()}
Garantie SSL 256-Bit • Document officiel GratLab
    `.trim();

    const blob = new Blob([invoiceContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Facture_${order.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const triggerFileDownload = (fileName: string, url?: string, productName?: string, licenseKey?: string) => {
    if (url && url !== '#' && (url.startsWith('data:') || url.startsWith('http') || url.startsWith('blob:'))) {
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    // Generate real downloadable text/installer content file in memory
    const cleanFileName = fileName.includes('.') ? fileName : `${fileName.replace(/\s+/g, '_')}_License_Installer.txt`;
    
    const fileContent = `================================================================================
GRATLAB HIGH-TECH & LOGICIELS - PACKAGE OFFICIEL DE TÉLÉCHARGEMENT
================================================================================
Fichier      : ${cleanFileName}
Produit      : ${productName || fileName}
Date         : ${new Date().toLocaleString('fr-FR')}
Clé de Licence: ${licenseKey || 'GRATLAB-CERTIFIED-PRO-2026'}
Statut       : Certifié & Activé via la Console d'Administration GratLab
================================================================================

INSTRUCTIONS D'INSTALLATION & DE DÉPLOIEMENT :
1. Conservez ce fichier d'installation certifié et votre clé de licence en lieu sûr.
2. Pour activer votre logiciel ou équipement, saisissez la clé de licence ci-dessus lors du premier lancement.
3. Si vous avez besoin d'assistance technique ou de réinstallation, contactez support@gratlab.com.

Merci pour votre achat sur GratLab !
================================================================================`;

    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = cleanFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  };
  const userOrders = !currentUser
    ? []
    : currentUser.role === 'admin'
    ? orders
    : orders.filter(
        order =>
          order.customer.email.toLowerCase() === currentUser.email.toLowerCase() ||
          order.customer.fullName.toLowerCase() === currentUser.fullName.toLowerCase()
      );

  const filteredOrders = userOrders.filter(order => {
    const matchesStatus = filterStatus === 'Tous' || order.status === filterStatus;
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some(i => i.productName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Livrée':
        return (
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Livrée</span>
          </span>
        );
      case 'Expédiée':
        return (
          <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold flex items-center space-x-1">
            <Truck className="w-3.5 h-3.5 text-blue-600" />
            <span>Expédiée</span>
          </span>
        );
      case 'En préparation':
        return (
          <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>En préparation</span>
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 text-slate-900">
      
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 flex items-center space-x-3">
            <Package className="w-8 h-8 text-indigo-600" />
            <span>Suivi des Commandes & Téléchargements</span>
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Retrouvez ici vos factures, clés de licence attribuées et fichiers d'installation d'urgence.
          </p>
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Rechercher N° commande ou produit..."
              className="pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 shadow-sm"
            />
          </div>

          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as OrderStatus | 'Tous')}
            className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-bold shadow-sm"
          >
            <option value="Tous">Tous les statuts</option>
            <option value="Payée">Payée</option>
            <option value="En préparation">En préparation</option>
            <option value="Expédiée">Expédiée</option>
            <option value="Livrée">Livrée</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {!currentUser ? (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-3xl p-8 space-y-4 shadow-sm">
            <Package className="w-12 h-12 mx-auto text-indigo-400 opacity-80" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-800">Espace Privé Commandes & Licences</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Veuillez vous connecter à votre compte pour consulter en toute sécurité votre historique personnel de commandes et accéder à vos clés de licence.
              </p>
            </div>
            <button
              onClick={() => openAuthModal('login')}
              className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 inline-flex items-center space-x-2 cursor-pointer transition"
            >
              <span>Se Connecter</span>
            </button>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-3xl p-8 space-y-3 shadow-sm">
            <Package className="w-12 h-12 mx-auto text-slate-300 opacity-60" />
            <h3 className="text-sm font-bold text-slate-700">Aucune commande trouvée.</h3>
            <p className="text-xs text-slate-500">Aucun historique de commande enregistré pour le compte {currentUser.email}.</p>
          </div>
        ) : (
          filteredOrders.map(order => (
            <div
              key={order.id}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-indigo-300 transition shadow-sm"
            >
              {/* Top Order Metadata Header */}
              <div className="p-4 sm:p-5 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center space-x-3">
                  <span className="font-mono font-black text-indigo-600 text-sm sm:text-base">{order.id}</span>
                  {getStatusBadge(order.status)}
                </div>

                <div className="flex items-center space-x-4 text-slate-500 text-[11px] sm:text-xs">
                  <span>Passée le : <strong className="text-slate-800">{new Date(order.createdAt).toLocaleDateString('fr-FR')}</strong></span>
                  <span>Client : <strong className="text-slate-800">{order.customer.fullName}</strong></span>
                  <span className="font-extrabold text-slate-900 text-sm">{formatPrice(order.total)}</span>
                </div>
              </div>

              {/* Order Items & Software Download Section */}
              <div className="p-4 sm:p-6 space-y-4">
                <div className="divide-y divide-slate-100">
                  {order.items.map((item, idx) => {
                    const itemAttachments = (item.attachments && item.attachments.length > 0)
                      ? item.attachments
                      : (products.find(p => p.id === item.productId || p.sku === item.productId)?.attachments || []);

                    return (
                      <div key={idx} className="py-3 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={item.productImage}
                            alt={item.productName}
                            className="w-12 h-12 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                          />
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900">{item.productName}</h4>
                            <span className="text-[11px] text-slate-500">
                              Quantité : {item.quantity} × {formatPrice(item.price)}
                            </span>

                            {/* License Key Display */}
                            {item.licenseKey && (
                              <div className="mt-1 flex items-center space-x-1.5 font-mono text-[11px] text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200 w-fit">
                                <Key className="w-3 h-3 text-amber-600" />
                                <span>Clé de Licence: <strong>{item.licenseKey}</strong></span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Download Buttons for Attached Files */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                          {itemAttachments.length > 0 ? (
                            itemAttachments.map(att => (
                              <button
                                key={att.id}
                                onClick={() => triggerFileDownload(att.name, att.url, item.productName, item.licenseKey)}
                                className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center space-x-1.5 border border-indigo-200 shrink-0 cursor-pointer shadow-sm transition"
                                title={`Télécharger ${att.name} (${att.size})`}
                              >
                                <Download className="w-3.5 h-3.5 text-indigo-600" />
                                <span>{att.name}</span>
                                <span className="text-[10px] opacity-75">({att.size})</span>
                              </button>
                            ))
                          ) : (
                            <button
                              onClick={() => triggerFileDownload(`${item.productName.replace(/\s+/g, '_')}_Licence.txt`, item.downloadUrl, item.productName, item.licenseKey)}
                              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-indigo-700 font-bold text-xs flex items-center space-x-1.5 border border-slate-200 shrink-0 cursor-pointer transition"
                            >
                              <Download className="w-3.5 h-3.5 text-indigo-600" />
                              <span>Télécharger Fichier & Licence</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer Details: Delivery address & Invoice link */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
                  <div>
                    <span>Livraison à : </span>
                    <span className="text-slate-800 font-medium">
                      {order.customer.address}, {order.customer.city} ({order.customer.country})
                    </span>
                    {order.trackingNumber && (
                      <span className="ml-2 font-mono text-indigo-600">
                        • N° Suivi : {order.trackingNumber}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleDownloadInvoice(order)}
                    className="flex items-center space-x-1 text-indigo-600 hover:underline font-bold cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Télécharger Facture PDF</span>
                  </button>
                </div>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default CustomerOrders;
