import React, { useState, useEffect } from 'react';
import {
  fetchGmailMessages,
  sendGmailMessage,
  trashGmailMessage,
  markGmailMessageAsRead,
  GmailMessageSummary,
  GmailMessageDetail
} from '../../services/gmailService';
import { getCachedAccessToken, signInWithGoogleWorkspace } from '../../lib/firebase';
import GoogleSignInButton from '../GoogleSignInButton';
import {
  Mail,
  Send,
  Trash2,
  RefreshCw,
  Search,
  CheckCircle,
  AlertCircle,
  X,
  Inbox,
  UserCheck,
  Star,
  Clock,
  ArrowLeft,
  Paperclip,
  ShieldCheck,
  SendHorizontal
} from 'lucide-react';

export const GmailSection: React.FC = () => {
  const [accessToken, setAccessToken] = useState<string | null>(() => getCachedAccessToken());
  const [isLoadingToken, setIsLoadingToken] = useState(false);

  const [messages, setMessages] = useState<GmailMessageSummary[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'unread'>('all');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selectedMessage, setSelectedMessage] = useState<GmailMessageDetail | null>(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);

  // Compose Email state
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  // Confirmation Modal State (MANDATORY for mutating Workspace APIs)
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    actionType: 'send' | 'delete';
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    description: '',
    actionType: 'send',
    onConfirm: () => {}
  });

  const [isSending, setIsSending] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleConnectGoogle = async () => {
    setIsLoadingToken(true);
    setErrorMsg(null);
    try {
      const res = await signInWithGoogleWorkspace();
      setAccessToken(res.accessToken);
      loadEmails(res.accessToken);
    } catch (err: any) {
      if (err?.code === 'auth/popup-closed-by-user' || err?.message?.includes('popup-closed-by-user') || err?.message?.includes('fermée')) {
        setErrorMsg('La fenêtre de connexion Google a été fermée avant la fin de l\'authentification.');
      } else {
        setErrorMsg(err.message || 'Échec de la connexion à Gmail.');
      }
    } finally {
      setIsLoadingToken(false);
    }
  };

  const loadEmails = async (tokenToUse?: string) => {
    const token = tokenToUse || accessToken;
    if (!token) return;

    setIsLoadingMessages(true);
    setErrorMsg(null);
    try {
      const queryStr = filterType === 'unread' ? 'is:unread' : '';
      const list = await fetchGmailMessages(token, queryStr || searchQuery, 25);
      setMessages(list);
    } catch (err: any) {
      console.error('Error fetching Gmail messages:', err);
      setErrorMsg(err.message || 'Impossible de récupérer la boîte de réception Gmail.');
    } finally {
      setIsLoadingMessages(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      loadEmails(accessToken);
    }
  }, [accessToken, filterType]);

  const handleSelectMessage = async (summary: GmailMessageSummary) => {
    if (!accessToken) return;
    setIsLoadingDetail(true);
    try {
      const fullDetail = await fetchGmailMessages(accessToken, `id:${summary.id}`, 1);
      if (fullDetail && fullDetail.length > 0) {
        setSelectedMessage(fullDetail[0] as GmailMessageDetail);
      } else {
        setSelectedMessage({
          ...summary,
          bodyText: summary.snippet
        });
      }

      // Mark as read if unread
      if (summary.isUnread) {
        markGmailMessageAsRead(accessToken, summary.id);
        setMessages(prev => prev.map(m => m.id === summary.id ? { ...m, isUnread: false } : m));
      }
    } catch (err) {
      setSelectedMessage({
        ...summary,
        bodyText: summary.snippet
      });
    } finally {
      setIsLoadingDetail(false);
    }
  };

  // Prompt confirmation modal BEFORE sending email
  const requestSendEmail = () => {
    if (!composeTo.trim()) {
      setErrorMsg('Veuillez spécifier l\'adresse e-mail du destinataire.');
      return;
    }
    if (!composeSubject.trim()) {
      setErrorMsg('Veuillez spécifier un objet pour votre e-mail.');
      return;
    }

    setConfirmModal({
      isOpen: true,
      title: 'Confirmation d\'Envoi d\'E-mail',
      description: `Êtes-vous sûr de vouloir envoyer cet e-mail à "${composeTo}" avec l'objet "${composeSubject}" ?`,
      actionType: 'send',
      onConfirm: executeSendEmail
    });
  };

  const executeSendEmail = async () => {
    if (!accessToken) return;
    setIsSending(true);
    setErrorMsg(null);
    try {
      await sendGmailMessage(accessToken, composeTo, composeSubject, composeBody);
      setSuccessToast(`E-mail envoyé avec succès à ${composeTo}`);
      setIsComposeOpen(false);
      setComposeTo('');
      setComposeSubject('');
      setComposeBody('');
      setConfirmModal(prev => ({ ...prev, isOpen: false }));
      loadEmails(accessToken);
    } catch (err: any) {
      setErrorMsg(err.message || 'Échec de l\'envoi de l\'e-mail.');
    } finally {
      setIsSending(false);
    }
  };

  // Prompt confirmation modal BEFORE deleting email
  const requestDeleteMessage = (messageId: string, subject: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Suppression d\'E-mail',
      description: `Êtes-vous sûr de vouloir déplacer l'e-mail "${subject}" vers la corbeille ?`,
      actionType: 'delete',
      onConfirm: () => executeDeleteMessage(messageId)
    });
  };

  const executeDeleteMessage = async (messageId: string) => {
    if (!accessToken) return;
    try {
      await trashGmailMessage(accessToken, messageId);
      setMessages(prev => prev.filter(m => m.id !== messageId));
      if (selectedMessage?.id === messageId) {
        setSelectedMessage(null);
      }
      setSuccessToast('E-mail déplacé vers la corbeille.');
      setConfirmModal(prev => ({ ...prev, isOpen: false }));
    } catch (err: any) {
      setErrorMsg(err.message || 'Échec de la suppression de l\'e-mail.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-rose-100">
            <Mail className="w-3.5 h-3.5" />
            <span>Intégration Gmail Officielle</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Messagerie Gmail & Notifications</h1>
          <p className="text-xs sm:text-sm text-rose-100 leading-relaxed">
            Consultez votre boîte de réception Gmail en temps réel, rédigez et envoyez des e-mails sécurisés avec confirmation préalable.
          </p>
        </div>

        <div>
          {accessToken ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsComposeOpen(true)}
                className="px-4 py-2.5 bg-white text-rose-700 hover:bg-rose-50 font-bold text-xs rounded-xl shadow-lg transition flex items-center space-x-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Nouveau Message</span>
              </button>
              <button
                onClick={() => loadEmails()}
                className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-md transition cursor-pointer"
                title="Rafraîchir"
              >
                <RefreshCw className={`w-4 h-4 ${isLoadingMessages ? 'animate-spin' : ''}`} />
              </button>
            </div>
          ) : (
            <GoogleSignInButton onClick={handleConnectGoogle} isLoading={isLoadingToken} text="Connecter Gmail" />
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
          <div className="w-16 h-16 bg-rose-50 border border-rose-200 text-rose-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
            <Mail className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Connexion Gmail Requise</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Autorisez l'application à accéder à votre messagerie Gmail en toute sécurité via l'authentification Google OAuth 2.0.
          </p>
          <div className="pt-2">
            <GoogleSignInButton onClick={handleConnectGoogle} isLoading={isLoadingToken} className="w-full py-3" />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Email List Sidebar / Column */}
          <div className={`lg:col-span-5 bg-white border border-slate-200 rounded-3xl shadow-sm flex flex-col overflow-hidden ${selectedMessage ? 'hidden lg:flex' : 'flex'}`}>
            
            {/* Search & Filter Header */}
            <div className="p-4 border-b border-slate-100 space-y-3 bg-slate-50/50">
              <form onSubmit={(e) => { e.preventDefault(); loadEmails(); }} className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Rechercher dans Gmail..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
                />
              </form>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setFilterType('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${filterType === 'all' ? 'bg-rose-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  Tous
                </button>
                <button
                  onClick={() => setFilterType('unread')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${filterType === 'unread' ? 'bg-rose-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  Non lus
                </button>
              </div>
            </div>

            {/* List items */}
            <div className="divide-y divide-slate-100 overflow-y-auto max-h-[600px] flex-1">
              {isLoadingMessages ? (
                <div className="p-8 text-center text-xs text-slate-400 space-y-2">
                  <RefreshCw className="w-6 h-6 animate-spin mx-auto text-rose-500" />
                  <p>Chargement de vos e-mails Gmail...</p>
                </div>
              ) : messages.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400 space-y-2">
                  <Inbox className="w-8 h-8 mx-auto text-slate-300" />
                  <p>Aucun e-mail trouvé.</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    onClick={() => handleSelectMessage(msg)}
                    className={`p-4 hover:bg-rose-50/50 cursor-pointer transition flex items-start space-x-3 ${selectedMessage?.id === msg.id ? 'bg-rose-50/80 border-l-4 border-rose-600' : ''}`}
                  >
                    <div className="shrink-0 pt-0.5">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${msg.isUnread ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                        {msg.from.charAt(0).toUpperCase()}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs truncate ${msg.isUnread ? 'font-black text-slate-900' : 'font-medium text-slate-700'}`}>
                          {msg.from.split('<')[0].replace(/"/g, '')}
                        </span>
                        <span className="text-[10px] text-slate-400 shrink-0 ml-2">
                          {msg.date ? new Date(msg.date).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }) : ''}
                        </span>
                      </div>
                      <h4 className={`text-xs truncate mt-0.5 ${msg.isUnread ? 'font-bold text-slate-900' : 'text-slate-800'}`}>
                        {msg.subject}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 leading-relaxed">
                        {msg.snippet}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Email Detail Panel */}
          <div className={`lg:col-span-7 bg-white border border-slate-200 rounded-3xl shadow-sm flex flex-col overflow-hidden min-h-[500px] ${!selectedMessage ? 'hidden lg:flex items-center justify-center' : 'flex'}`}>
            {selectedMessage ? (
              <div className="flex-1 flex flex-col h-full">
                {/* Detail Header */}
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setSelectedMessage(null)}
                      className="lg:hidden p-2 text-slate-500 hover:text-slate-800 bg-white border border-slate-200 rounded-xl"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">{selectedMessage.subject}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">De : {selectedMessage.from}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => requestDeleteMessage(selectedMessage.id, selectedMessage.subject)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl border border-rose-200 transition"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Detail Body */}
                <div className="p-6 overflow-y-auto flex-1 space-y-4 text-xs text-slate-800 leading-relaxed whitespace-pre-wrap">
                  {selectedMessage.bodyText}
                </div>

                {/* Quick Reply Bar */}
                <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">Reçu le : {selectedMessage.date}</span>
                  <button
                    onClick={() => {
                      setComposeTo(selectedMessage.from.match(/<([^>]+)>/)?.[1] || selectedMessage.from);
                      setComposeSubject(`Re: ${selectedMessage.subject}`);
                      setIsComposeOpen(true);
                    }}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center space-x-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Répondre</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-slate-400 space-y-3">
                <Mail className="w-12 h-12 mx-auto text-slate-300" />
                <h4 className="text-sm font-bold text-slate-600">Sélectionnez un e-mail à afficher</h4>
                <p className="text-xs text-slate-400">Cliquez sur n'importe quel message dans la liste de gauche pour lire son contenu complet.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Compose Email Modal */}
      {isComposeOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-rose-600 to-indigo-600 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Send className="w-4 h-4" />
                <h3 className="font-bold text-sm">Nouveau Message Gmail</h3>
              </div>
              <button onClick={() => setIsComposeOpen(false)} className="text-white/80 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Destinataire (To) *</label>
                <input
                  type="email"
                  placeholder="exemple@domaine.com"
                  value={composeTo}
                  onChange={(e) => setComposeTo(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Objet du message *</label>
                <input
                  type="text"
                  placeholder="Sujet de l'e-mail..."
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Contenu du message *</label>
                <textarea
                  rows={8}
                  placeholder="Rédigez votre e-mail ici..."
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
                />
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Envoi sécurisé via l'API Gmail officielle</span>
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsComposeOpen(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl transition"
                >
                  Annuler
                </button>
                <button
                  onClick={requestSendEmail}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center space-x-2"
                >
                  <SendHorizontal className="w-3.5 h-3.5" />
                  <span>Envoyer l'E-mail</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal (MANDATORY User Confirmation for Workspace API Mutating Operations) */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full shadow-2xl p-6 space-y-4 text-center">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto ${confirmModal.actionType === 'delete' ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-indigo-50 text-indigo-600 border border-indigo-200'}`}>
              {confirmModal.actionType === 'delete' ? <Trash2 className="w-6 h-6" /> : <Send className="w-6 h-6" />}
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
                disabled={isSending}
                className={`flex-1 py-2.5 text-white font-bold text-xs rounded-xl shadow-md transition ${confirmModal.actionType === 'delete' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}
              >
                {isSending ? 'Traitement...' : 'Confirmer'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default GmailSection;
