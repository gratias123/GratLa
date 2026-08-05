import React, { useState, useEffect } from 'react';
import {
  fetchGoogleContacts,
  createGoogleContact,
  deleteGoogleContact,
  ContactPerson
} from '../../services/contactsService';
import { getCachedAccessToken, signInWithGoogleWorkspace } from '../../lib/firebase';
import GoogleSignInButton from '../GoogleSignInButton';
import {
  Users,
  UserPlus,
  Trash2,
  RefreshCw,
  Search,
  CheckCircle,
  AlertCircle,
  X,
  Mail,
  Phone,
  Building,
  UserCheck,
  ShieldCheck,
  Plus
} from 'lucide-react';

interface ContactsSectionProps {
  onOpenComposeGmail?: (email: string) => void;
}

export const ContactsSection: React.FC<ContactsSectionProps> = ({ onOpenComposeGmail }) => {
  const [accessToken, setAccessToken] = useState<string | null>(() => getCachedAccessToken());
  const [isLoadingToken, setIsLoadingToken] = useState(false);

  const [contacts, setContacts] = useState<ContactPerson[]>([]);
  const [isLoadingContacts, setIsLoadingContacts] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // New Contact Modal
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [givenName, setGivenName] = useState('');
  const [familyName, setFamilyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');

  // Confirmation Modal
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    actionType: 'add' | 'delete';
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    description: '',
    actionType: 'add',
    onConfirm: () => {}
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConnectGoogle = async () => {
    setIsLoadingToken(true);
    setErrorMsg(null);
    try {
      const res = await signInWithGoogleWorkspace();
      setAccessToken(res.accessToken);
      loadContacts(res.accessToken);
    } catch (err: any) {
      if (err?.code === 'auth/popup-closed-by-user' || err?.message?.includes('popup-closed-by-user') || err?.message?.includes('fermée')) {
        setErrorMsg('La fenêtre de connexion Google a été fermée avant la fin de l\'authentification.');
      } else {
        setErrorMsg(err.message || 'Échec de la connexion à Google Contacts.');
      }
    } finally {
      setIsLoadingToken(false);
    }
  };

  const loadContacts = async (tokenToUse?: string) => {
    const token = tokenToUse || accessToken;
    if (!token) return;

    setIsLoadingContacts(true);
    setErrorMsg(null);
    try {
      const list = await fetchGoogleContacts(token);
      setContacts(list);
    } catch (err: any) {
      console.error('Error fetching contacts:', err);
      setErrorMsg(err.message || 'Impossible de récupérer la liste des contacts.');
    } finally {
      setIsLoadingContacts(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      loadContacts(accessToken);
    }
  }, [accessToken]);

  const requestAddContact = () => {
    if (!givenName.trim()) {
      setErrorMsg('Veuillez saisir au moins le prénom du contact.');
      return;
    }
    if (!email.trim()) {
      setErrorMsg('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    setConfirmModal({
      isOpen: true,
      title: 'Ajouter un nouveau contact',
      description: `Êtes-vous sûr de vouloir créer le contact "${givenName} ${familyName}" (${email}) dans votre répertoire Google Contacts ?`,
      actionType: 'add',
      onConfirm: executeAddContact
    });
  };

  const executeAddContact = async () => {
    if (!accessToken) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const newPerson = await createGoogleContact(accessToken, {
        givenName,
        familyName,
        email,
        phone,
        organization
      });

      setContacts(prev => [newPerson, ...prev]);
      setSuccessToast(`Contact "${givenName} ${familyName}" créé avec succès !`);
      setIsAddOpen(false);
      setGivenName('');
      setFamilyName('');
      setEmail('');
      setPhone('');
      setOrganization('');
      setConfirmModal(prev => ({ ...prev, isOpen: false }));
    } catch (err: any) {
      setErrorMsg(err.message || 'Échec de la création du contact.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const requestDeleteContact = (resourceName: string, name: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Suppression de contact',
      description: `Êtes-vous sûr de vouloir supprimer définitivement le contact "${name}" de votre répertoire Google Contacts ?`,
      actionType: 'delete',
      onConfirm: () => executeDeleteContact(resourceName)
    });
  };

  const executeDeleteContact = async (resourceName: string) => {
    if (!accessToken) return;
    setIsSubmitting(true);
    try {
      await deleteGoogleContact(accessToken, resourceName);
      setContacts(prev => prev.filter(c => c.resourceName !== resourceName));
      setSuccessToast('Contact supprimé avec succès.');
      setConfirmModal(prev => ({ ...prev, isOpen: false }));
    } catch (err: any) {
      setErrorMsg(err.message || 'Échec de la suppression du contact.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredContacts = contacts.filter(c => {
    const q = searchQuery.toLowerCase();
    return (
      c.displayName.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      (c.phone && c.phone.toLowerCase().includes(q)) ||
      (c.organization && c.organization.toLowerCase().includes(q))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-blue-100">
            <Users className="w-3.5 h-3.5" />
            <span>Google Contacts API</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Répertoire Google Contacts</h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Gérez vos contacts professionnels en direct, ajoutez de nouvelles fiches clients et envoyez-leur un e-mail via Gmail en un clic.
          </p>
        </div>

        <div>
          {accessToken ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsAddOpen(true)}
                className="px-4 py-2.5 bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs rounded-xl shadow-lg transition flex items-center space-x-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Nouveau Contact</span>
              </button>
              <button
                onClick={() => loadContacts()}
                className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-md transition cursor-pointer"
                title="Rafraîchir"
              >
                <RefreshCw className={`w-4 h-4 ${isLoadingContacts ? 'animate-spin' : ''}`} />
              </button>
            </div>
          ) : (
            <GoogleSignInButton onClick={handleConnectGoogle} isLoading={isLoadingToken} text="Connecter Google Contacts" />
          )}
        </div>
      </div>

      {/* Error Toast */}
      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center justify-between text-rose-800 text-xs shadow-sm">
          <div className="flex items-center space-x-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-rose-500 hover:text-rose-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Success Toast */}
      {successToast && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-emerald-800 text-xs shadow-sm">
          <div className="flex items-center space-x-2.5">
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successToast}</span>
          </div>
          <button onClick={() => setSuccessToast(null)} className="text-emerald-500 hover:text-emerald-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Container */}
      {!accessToken ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-sm space-y-4">
          <div className="w-16 h-16 bg-blue-50 border border-blue-200 text-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Connexion Google Contacts Requise</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Synchronisez votre carnet d'adresses Google pour gérer les fiches clients directement depuis l'application e-commerce.
          </p>
          <div className="pt-2">
            <GoogleSignInButton onClick={handleConnectGoogle} isLoading={isLoadingToken} className="w-full py-3" />
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col">
          
          {/* Search Header */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher un contact..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div className="text-xs text-slate-500 font-medium">
              {filteredContacts.length} contact(s) disponible(s)
            </div>
          </div>

          {/* Contacts Grid */}
          <div className="p-6">
            {isLoadingContacts ? (
              <div className="py-12 text-center text-xs text-slate-400 space-y-2">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto text-blue-600" />
                <p>Chargement des contacts Google...</p>
              </div>
            ) : filteredContacts.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400 space-y-2">
                <Users className="w-10 h-10 mx-auto text-slate-300" />
                <p>Aucun contact trouvé.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredContacts.map((contact) => (
                  <div
                    key={contact.resourceName}
                    className="p-5 border border-slate-200 rounded-2xl bg-white hover:border-blue-300 hover:shadow-md transition space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        {contact.photoUrl ? (
                          <img
                            src={contact.photoUrl}
                            alt={contact.displayName}
                            className="w-10 h-10 rounded-full object-cover border border-slate-200"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">
                            {contact.displayName.charAt(0).toUpperCase()}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs font-bold text-slate-900 truncate">{contact.displayName}</h4>
                          {contact.organization && (
                            <div className="flex items-center space-x-1 text-[11px] text-slate-500 truncate">
                              <Building className="w-3 h-3 text-slate-400 shrink-0" />
                              <span className="truncate">{contact.organization}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-2 space-y-1.5 text-xs text-slate-600">
                        {contact.email && (
                          <div className="flex items-center space-x-2 truncate">
                            <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            <span className="truncate">{contact.email}</span>
                          </div>
                        )}
                        {contact.phone && (
                          <div className="flex items-center space-x-2 truncate">
                            <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{contact.phone}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      {contact.email && onOpenComposeGmail ? (
                        <button
                          onClick={() => onOpenComposeGmail(contact.email)}
                          className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl transition flex items-center space-x-1.5 cursor-pointer"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Envoyer Email</span>
                        </button>
                      ) : <div />}

                      <button
                        onClick={() => requestDeleteContact(contact.resourceName, contact.displayName)}
                        className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Contact Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <UserPlus className="w-4 h-4" />
                <h3 className="font-bold text-sm">Nouveau Contact Google</h3>
              </div>
              <button onClick={() => setIsAddOpen(false)} className="text-white/80 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Prénom *</label>
                  <input
                    type="text"
                    placeholder="Jean"
                    value={givenName}
                    onChange={(e) => setGivenName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nom</label>
                  <input
                    type="text"
                    placeholder="Dupont"
                    value={familyName}
                    onChange={(e) => setFamilyName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Adresse E-mail *</label>
                <input
                  type="email"
                  placeholder="jean.dupont@entreprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Téléphone</label>
                <input
                  type="tel"
                  placeholder="+33 6 12 34 56 78"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Entreprise / Organisation</label>
                <input
                  type="text"
                  placeholder="ACME Corp"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Enregistrement sécurisé</span>
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl transition"
                >
                  Annuler
                </button>
                <button
                  onClick={requestAddContact}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center space-x-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Créer Contact</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full shadow-2xl p-6 space-y-4 text-center">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto ${confirmModal.actionType === 'delete' ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-blue-50 text-blue-600 border border-blue-200'}`}>
              {confirmModal.actionType === 'delete' ? <Trash2 className="w-6 h-6" /> : <UserPlus className="w-6 h-6" />}
            </div>
            <h3 className="text-base font-bold text-slate-900">{confirmModal.title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{confirmModal.description}</p>

            <div className="pt-2 flex items-center space-x-3">
              <button
                onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
              >
                Annuler
              </button>
              <button
                onClick={confirmModal.onConfirm}
                disabled={isSubmitting}
                className={`flex-1 py-2.5 text-white font-bold text-xs rounded-xl shadow-md transition ${confirmModal.actionType === 'delete' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-blue-600 hover:bg-blue-700'}`}
              >
                {isSubmitting ? 'Traitement...' : 'Confirmer'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ContactsSection;
