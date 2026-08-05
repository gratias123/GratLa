import React, { useState } from 'react';
import {
  Package,
  Plus,
  FileSpreadsheet,
  AlertTriangle,
  ShoppingBag,
  RotateCcw,
  Search,
  Edit2,
  Trash2,
  FileText,
  Truck,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  TrendingDown,
  Key,
  Users,
  UserPlus,
  Shield,
  ShieldCheck,
  ShieldAlert,
  UserCheck,
  Lock
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product, OrderStatus, UserRole } from '../../types';
import ProductFormModal from './ProductFormModal';
import CSVImportModal from './CSVImportModal';
import ConfirmModal from '../ConfirmModal';

export const AdminPanel: React.FC = () => {
  const {
    products,
    orders,
    users,
    addUser,
    updateUserRole,
    deleteUser,
    currentUser,
    adminSubTab,
    setAdminSubTab,
    deleteProduct,
    updateStock,
    updateOrderStatus,
    resetToDemoData,
    formatPrice
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductForEdit, setSelectedProductForEdit] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCSVModalOpen, setIsCSVModalOpen] = useState(false);

  // Deletion Confirmation States
  const [productToDelete, setProductToDelete] = useState<{ id: string; name: string } | null>(null);
  const [userToDelete, setUserToDelete] = useState<{ id: string; name: string } | null>(null);

  // New user creation state
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('manager');

  // Role permissions check
  const isAdmin = currentUser?.role === 'admin';
  const isManager = currentUser?.role === 'manager';
  const isSupport = currentUser?.role === 'support';

  // Filters
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lowStockProducts = products.filter(p => p.stock <= p.minStockAlert);

  const handleCreateUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) {
      alert('Veuillez saisir un nom et un email valide.');
      return;
    }
    addUser({
      fullName: newUserName.trim(),
      email: newUserEmail.trim().toLowerCase(),
      role: newUserRole,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(newUserName)}&background=4f46e5&color=fff`,
      authMethod: 'email'
    });
    setNewUserName('');
    setNewUserEmail('');
    setIsAddUserModalOpen(false);
  };

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return (
          <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold flex items-center space-x-1 w-fit">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
            <span>Super Admin</span>
          </span>
        );
      case 'manager':
        return (
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center space-x-1 w-fit">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <span>Manager Stock</span>
          </span>
        );
      case 'support':
        return (
          <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold flex items-center space-x-1 w-fit">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            <span>Support Client</span>
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold flex items-center space-x-1 w-fit">
            <UserCheck className="w-3.5 h-3.5 text-slate-500" />
            <span>Client</span>
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 text-slate-900">
      
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              Espace Administration & Gestion
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold uppercase">
              Rôle: {currentUser?.role || 'Staff'}
            </span>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Gérez votre catalogue, rattachez des fichiers téléchargeables, attribuez des rôles et gérez les commandes.
          </p>
        </div>

        {/* Global Admin Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {!isSupport && (
            <button
              onClick={() => {
                setSelectedProductForEdit(null);
                setIsProductModalOpen(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center space-x-2 shadow-md shadow-indigo-200 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Nouveau Produit / Logiciel</span>
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => setIsAddUserModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center space-x-2 shadow-sm cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-emerald-400" />
              <span>Ajouter un Utilisateur & Rôle</span>
            </button>
          )}

          {!isSupport && (
            <button
              onClick={() => setIsCSVModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-emerald-700 font-bold text-xs border border-slate-200 flex items-center space-x-2 cursor-pointer shadow-sm"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <span>Importer CSV</span>
            </button>
          )}

          <button
            onClick={resetToDemoData}
            className="p-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-900 border border-slate-200 shadow-sm"
            title="Réinitialiser les données de démo"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Admin Sub-Tabs Navigation */}
      <div className="flex overflow-x-auto gap-2 border-b border-slate-200 pb-2 no-scrollbar">
        {!isSupport && (
          <button
            onClick={() => setAdminSubTab('products')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
              adminSubTab === 'products'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Produits & Logiciels ({products.length})</span>
          </button>
        )}

        <button
          onClick={() => setAdminSubTab('orders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
            adminSubTab === 'orders'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Gestion des Commandes ({orders.length})</span>
        </button>

        {!isSupport && (
          <button
            onClick={() => setAdminSubTab('stockAlerts')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
              adminSubTab === 'stockAlerts'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>Alertes Stock ({lowStockProducts.length})</span>
          </button>
        )}

        {isAdmin && (
          <button
            onClick={() => setAdminSubTab('preview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
              adminSubTab === 'preview'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <ArrowUpRight className="w-4 h-4 text-cyan-400" />
            <span>Aperçu Boutique Client & Test</span>
          </button>
        )}

        {isAdmin && (
          <button
            onClick={() => setAdminSubTab('marketing')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
              adminSubTab === 'marketing'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Key className="w-4 h-4 text-emerald-400" />
            <span>Marketing & SEO Digital</span>
          </button>
        )}

        {isAdmin && (
          <button
            onClick={() => setAdminSubTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
              adminSubTab === 'users'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Users className="w-4 h-4 text-indigo-400" />
            <span>Gestion Utilisateurs & Rôles ({users.length})</span>
          </button>
        )}
      </div>

      {/* SUB-TAB 1: PRODUCT MANAGEMENT TABLE */}
      {adminSubTab === 'products' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Filtrer nom, SKU, catégorie..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 shadow-sm"
              />
            </div>
            <span className="text-xs text-slate-500 font-medium">Total: {filteredProducts.length} référence(s)</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl overflow-x-auto shadow-sm">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-4">Produit & Version</th>
                  <th className="p-4">SKU</th>
                  <th className="p-4">Catégorie</th>
                  <th className="p-4">Prix</th>
                  <th className="p-4">Stock Réel</th>
                  <th className="p-4">Fichiers Rattachés</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((prod) => (
                  <tr key={prod.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 flex items-center space-x-3">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-100 border border-slate-200 shrink-0"
                      />
                      <div>
                        <span className="font-bold text-slate-900 block">{prod.name}</span>
                        {prod.version && (
                          <span className="text-[10px] font-mono font-bold text-indigo-600">{prod.version}</span>
                        )}
                      </div>
                    </td>

                    <td className="p-4 font-mono text-slate-500">{prod.sku}</td>

                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-bold text-[10px]">
                        {prod.category}
                      </span>
                    </td>

                    <td className="p-4 font-black text-slate-900">{formatPrice(prod.price)}</td>

                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateStock(prod.id, -1)}
                          className="w-6 h-6 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center font-bold"
                        >
                          -
                        </button>
                        <span
                          className={`font-bold px-2.5 py-0.5 rounded-full text-[11px] ${
                            prod.stock === 0
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : prod.stock <= prod.minStockAlert
                              ? 'bg-amber-50 text-amber-700 border border-amber-200 animate-pulse'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}
                        >
                          {prod.stock} un.
                        </span>
                        <button
                          onClick={() => updateStock(prod.id, +1)}
                          className="w-6 h-6 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center font-bold"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="p-4 text-slate-500">
                      {prod.attachments && prod.attachments.length > 0 ? (
                        <span className="inline-flex items-center space-x-1 text-indigo-700 font-bold text-[11px]">
                          <FileText className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{prod.attachments.length} fichier(s)</span>
                        </span>
                      ) : (
                        <span className="text-slate-400 italic">Aucun</span>
                      )}
                    </td>

                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => {
                          setSelectedProductForEdit(prod);
                          setIsProductModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-indigo-600"
                        title="Éditer"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => setProductToDelete({ id: prod.id, name: prod.name })}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-rose-600 cursor-pointer"
                        title="Supprimer le produit"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: ORDERS MANAGEMENT */}
      {adminSubTab === 'orders' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-3xl overflow-x-auto shadow-sm">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-4">N° Commande & Date</th>
                  <th className="p-4">Client</th>
                  <th className="p-4">Articles</th>
                  <th className="p-4">Montant Total</th>
                  <th className="p-4">Statut & Action Push</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 transition">
                    <td className="p-4">
                      <span className="font-mono font-bold text-indigo-600 block">{order.id}</span>
                      <span className="text-[10px] text-slate-500">
                        {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className="font-bold text-slate-900 block">{order.customer.fullName}</span>
                      <span className="text-[10px] text-slate-500">{order.customer.email}</span>
                    </td>

                    <td className="p-4 text-slate-700">
                      {order.items.length} article(s)
                    </td>

                    <td className="p-4 font-black text-slate-900">{formatPrice(order.total)}</td>

                    <td className="p-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className="px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="Payée">Payée</option>
                        <option value="En préparation">En préparation</option>
                        <option value="Expédiée">Expédiée 🚚</option>
                        <option value="Livrée">Livrée ✅</option>
                        <option value="Annulée">Annulée ❌</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: AUTOMATED INVENTORY ALERTS */}
      {adminSubTab === 'stockAlerts' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>
              <strong>Système de réapprovisionnement automatique :</strong> Les produits ci-dessous ont atteint le seuil d'alerte configuré. Vous pouvez réapprovisionner les stocks en un clic.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lowStockProducts.length === 0 ? (
              <div className="col-span-2 p-8 text-center text-slate-500 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-800">Tous les niveaux de stock sont optimaux.</p>
              </div>
            ) : (
              lowStockProducts.map(prod => (
                <div key={prod.id} className="p-4 bg-white border border-slate-200 rounded-3xl flex items-center justify-between shadow-sm">
                  <div className="flex items-center space-x-3">
                    <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded-xl object-cover bg-slate-100 border border-slate-200" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{prod.name}</h4>
                      <p className="text-[11px] text-slate-500">Stock actuel : <strong className="text-amber-600">{prod.stock} un.</strong> (seuil: {prod.minStockAlert})</p>
                    </div>
                  </div>

                  <button
                    onClick={() => updateStock(prod.id, 20)}
                    className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm"
                  >
                    +20 Unités
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: USER & ROLE MANAGEMENT */}
      {adminSubTab === 'users' && isAdmin && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-indigo-600 shrink-0" />
              <span>
                <strong>Gestion de l'Equipe & Droits d'Accès (RBAC) :</strong> Vous pouvez attribuer des rôles spécifiques aux membres de votre équipe (Admin, Manager Stock, Support Client ou Client standard).
              </span>
            </div>
            <button
              onClick={() => setIsAddUserModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition shrink-0 ml-2"
            >
              + Nouvel Utilisateur
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl overflow-x-auto shadow-sm">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-4">Utilisateur</th>
                  <th className="p-4">Email & Authentification</th>
                  <th className="p-4">Rôle Actuel</th>
                  <th className="p-4">Changer le Rôle</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 transition">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={u.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.fullName)}`}
                          alt={u.fullName}
                          className="w-9 h-9 rounded-xl object-cover bg-slate-100 border border-slate-200"
                        />
                        <div>
                          <span className="font-bold text-slate-900 block">{u.fullName}</span>
                          <span className="text-[10px] text-slate-400 font-mono">ID: {u.id}</span>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="font-semibold text-slate-800 block">{u.email}</span>
                      <span className="text-[10px] text-slate-500">
                        {u.authMethod === 'google' ? '🔑 Gmail OAuth' : '✉️ Password / Email'}
                      </span>
                    </td>

                    <td className="p-4">
                      {getRoleBadge(u.role)}
                    </td>

                    <td className="p-4">
                      <select
                        value={u.role}
                        onChange={(e) => updateUserRole(u.id, e.target.value as UserRole)}
                        disabled={u.id === currentUser?.id}
                        className="px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 cursor-pointer"
                      >
                        <option value="admin">⚡ Super Admin (Accès Total)</option>
                        <option value="manager">🛠️ Manager (Produits & Stocks)</option>
                        <option value="support">🎧 Support (Gestion Commandes)</option>
                        <option value="customer">👤 Client Standard</option>
                      </select>
                    </td>

                    <td className="p-4 text-right">
                      <button
                        onClick={() => setUserToDelete({ id: u.id, name: u.fullName })}
                        disabled={u.id === currentUser?.id || u.role === 'admin'}
                        className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 disabled:opacity-30 disabled:hover:bg-transparent transition cursor-pointer"
                        title={u.id === currentUser?.id ? 'Action impossible sur vous-même' : 'Supprimer'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: LIVE CLIENT STORE INSPECTOR & PREVIEW */}
      {adminSubTab === 'preview' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-cyan-900 text-white text-xs flex items-center justify-between shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-cyan-800 border border-cyan-700 shrink-0">
                <ArrowUpRight className="w-5 h-5 text-cyan-300" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-white">Console d'Inspection Boutique Client Live</h4>
                <p className="text-cyan-200/90 text-[11px] mt-0.5">
                  Visualisez le catalogue produit tel qu'il apparaît en direct pour les clients et effectuez des recherches instantanées.
                </p>
              </div>
            </div>
            <button
              onClick={() => useStore().setActiveTab('shop')}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs rounded-xl shadow-md transition shrink-0"
            >
              Ouvrir la Boutique Client Full Screen ↗
            </button>
          </div>

          {/* Quick Client Search & Filter Test Tool */}
          <div className="p-5 bg-white border border-slate-200 rounded-3xl space-y-4 shadow-sm">
            <h3 className="text-xs font-black uppercase text-indigo-600 tracking-wider">Testeur de Recherche & Filtre Client</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Mot-clé Recherche</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tapez un nom de logiciel, SKU..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Nombre Total Références Live</label>
                <div className="px-3 py-2 bg-indigo-50 border border-indigo-200 rounded-xl text-xs font-black text-indigo-900">
                  {filteredProducts.length} Produit(s) actif(s)
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Action Rapide Webmaster</label>
                <button
                  onClick={() => setSearchQuery('')}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
                >
                  Effacer les Filtres de Recherche
                </button>
              </div>
            </div>
          </div>

          {/* Live Product Cards Inspector Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredProducts.slice(0, 6).map((prod) => (
              <div key={prod.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm hover:shadow-md transition">
                <div className="relative aspect-video rounded-xl bg-slate-100 overflow-hidden border border-slate-100">
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold rounded-md">
                    {prod.category}
                  </span>
                  <span className={`absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold rounded-md ${
                    prod.stock > 0 ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                  }`}>
                    {prod.stock > 0 ? `${prod.stock} en stock` : 'Rupture'}
                  </span>
                </div>
                <div>
                  <h5 className="font-bold text-xs text-slate-900 line-clamp-1">{prod.name}</h5>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{prod.description}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <span className="font-black text-indigo-600">{useStore().formatPrice(prod.price)}</span>
                  <button
                    onClick={() => {
                      setSelectedProductForEdit(prod);
                      setIsProductModalOpen(true);
                    }}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-50 text-indigo-700 font-bold text-[11px] rounded-lg transition"
                  >
                    Éditer Référence
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 6: MARKETING & SEO SUITE */}
      {adminSubTab === 'marketing' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-slate-900 text-white text-xs flex items-center space-x-3 shadow-lg">
            <div className="p-2.5 rounded-xl bg-indigo-600 shrink-0">
              <Key className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-white">Suite Marketing Digital & Outils d'Acquisition SEO</h4>
              <p className="text-slate-300 text-[11px] mt-0.5">
                Créez des codes promo, configurez vos balises meta SEO Google, et suivez la conversion de vos campagnes d'acquisition.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Promo Codes Manager */}
            <div className="p-5 bg-white border border-slate-200 rounded-3xl space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase text-indigo-600 tracking-wider">Codes Promo Actifs & Réductions</h3>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold text-[10px] rounded-full border border-emerald-200">2 Actifs</span>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="font-mono font-black text-indigo-600 text-xs block">NEXUS20</span>
                    <span className="text-[10px] text-slate-500">-20% sur tout le catalogue logiciel</span>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-lg">14 utilisations</span>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="font-mono font-black text-indigo-600 text-xs block">WELCOME10</span>
                    <span className="text-[10px] text-slate-500">-10% de bienvenue pour nouveaux clients</span>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-lg">38 utilisations</span>
                </div>
              </div>

              <button
                onClick={() => alert('Code promo VIP "GRATLAB15" activé avec succès (-15%).')}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition shadow-sm"
              >
                + Générer un nouveau code promo
              </button>
            </div>

            {/* SEO & Social OpenGraph Card Preview */}
            <div className="p-5 bg-white border border-slate-200 rounded-3xl space-y-4 shadow-sm">
              <h3 className="text-xs font-black uppercase text-indigo-600 tracking-wider">Aperçu Référencement SEO & Réseaux Sociaux</h3>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                <div className="flex items-center space-x-2 text-[11px] text-slate-500 font-mono">
                  <span>https://gratlab.app</span>
                  <span>›</span>
                  <span className="text-emerald-600">e-commerce</span>
                </div>
                <h4 className="text-xs font-bold text-blue-700 hover:underline cursor-pointer">
                  NEXUS Tech - Plateforme E-Commerce & Licences Logiciels Officielles
                </h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Achetez vos licences et équipements informatiques officiels avec livraison instantanée, paiement sécurisé Stripe, Wave Mobile Money et PayPal.
                </p>
              </div>

              <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-2xl text-[11px] text-indigo-900 leading-relaxed">
                💡 <strong>Conseil Webmaster :</strong> Les métadonnées OpenGraph sont optimisées automatiquement pour la création de cartes d'aperçu sur WhatsApp, X, Facebook et LinkedIn.
              </div>
            </div>
          </div>
        </div>
      )}
      {isAddUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden p-6 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <UserPlus className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-extrabold text-slate-900">Ajouter un Membre / Utilisateur</h3>
              </div>
              <button
                onClick={() => setIsAddUserModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreateUserSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nom Complet</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="ex: Sophie Laurent"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Adresse Email</label>
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="ex: sophie@gratlab.com"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Rôle & Permissions Attribuées</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                >
                  <option value="admin">⚡ Super Admin (Accès Total)</option>
                  <option value="manager">🛠️ Manager Stock (Gestion Produits & Stocks)</option>
                  <option value="support">🎧 Support Client (Accès Commandes Client)</option>
                  <option value="customer">👤 Client Standard (Achats & Licences)</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAddUserModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-sm"
                >
                  Créer l'Utilisateur
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modals */}
      <ProductFormModal
        isOpen={isProductModalOpen}
        productToEdit={selectedProductForEdit}
        onClose={() => setIsProductModalOpen(false)}
      />

      <CSVImportModal
        isOpen={isCSVModalOpen}
        onClose={() => setIsCSVModalOpen(false)}
      />

      {/* Delete Product Confirm Modal */}
      <ConfirmModal
        isOpen={!!productToDelete}
        onClose={() => setProductToDelete(null)}
        onConfirm={() => {
          if (productToDelete) {
            deleteProduct(productToDelete.id);
            setProductToDelete(null);
          }
        }}
        title="Supprimer ce produit ?"
        message="Êtes-vous sûr de vouloir supprimer définitivement ce produit du catalogue ?"
        itemName={productToDelete?.name}
        confirmText="Supprimer du catalogue"
        cancelText="Annuler"
      />

      {/* Delete User Confirm Modal */}
      <ConfirmModal
        isOpen={!!userToDelete}
        onClose={() => setUserToDelete(null)}
        onConfirm={() => {
          if (userToDelete) {
            deleteUser(userToDelete.id);
            setUserToDelete(null);
          }
        }}
        title="Supprimer cet utilisateur ?"
        message="Êtes-vous sûr de vouloir supprimer cet utilisateur et révoquer ses accès ?"
        itemName={userToDelete?.name}
        confirmText="Supprimer l'utilisateur"
        cancelText="Annuler"
      />

    </div>
  );
};

export default AdminPanel;
