import React from 'react';
import { Bell, CheckCheck, Package, AlertTriangle, Sparkles, X, ArrowRight, Zap, Volume2, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface NotificationDrawerProps {
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ onClose }) => {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setActiveTab,
    sendTestPushNotification,
    requestPushPermission,
    hasPushPermission
  } = useStore();

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <Package className="w-4 h-4 text-emerald-400" />;
      case 'stock':
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case 'promo':
        return <Sparkles className="w-4 h-4 text-indigo-400" />;
      default:
        return <Bell className="w-4 h-4 text-blue-400" />;
    }
  };

  const handleClickNotif = (linkView?: 'shop' | 'admin' | 'orders' | 'analytics', id?: string) => {
    if (id) markNotificationAsRead(id);
    if (linkView) setActiveTab(linkView);
    onClose();
  };

  return (
    <div className="absolute right-0 top-12 w-80 sm:w-96 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
      {/* Drawer Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700/80">
        <div className="flex items-center space-x-2">
          <Bell className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-bold text-white">Notifications Push</h3>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-extrabold flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>ACTIVÉ</span>
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {notifications.some(n => !n.read) && (
            <button
              onClick={markAllNotificationsAsRead}
              className="text-[11px] text-indigo-300 hover:text-white flex items-center space-x-1"
              title="Tout marquer comme lu"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Tout lire</span>
            </button>
          )}
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Push Activation & Test Control Card */}
      <div className="p-3 bg-indigo-950/40 border-b border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center space-x-1.5 text-indigo-200 font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Service Push Temps Réel</span>
          </span>
          <span className="text-[10px] text-slate-400 flex items-center space-x-1">
            <Volume2 className="w-3 h-3 text-indigo-400" />
            <span>Sonorisé</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={sendTestPushNotification}
            className="flex-1 py-1.5 px-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] flex items-center justify-center space-x-1.5 transition shadow-sm cursor-pointer"
          >
            <Zap className="w-3 h-3 text-amber-300" />
            <span>Tester une Alerte Push</span>
          </button>
          <button
            onClick={requestPushPermission}
            className="py-1.5 px-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-[11px] flex items-center space-x-1 transition border border-slate-700 cursor-pointer"
            title="S'assurer que le navigateur autorise les alertes"
          >
            <Bell className="w-3 h-3 text-indigo-400" />
            <span>Synchro</span>
          </button>
        </div>
      </div>

      {/* Notification List */}
      <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/60 p-1">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-400">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-30 text-indigo-300" />
            <p className="text-xs">Aucune notification pour le moment.</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => handleClickNotif(notif.linkView, notif.id)}
              className={`p-3 rounded-xl transition cursor-pointer hover:bg-slate-800/60 flex items-start space-x-3 ${
                !notif.read ? 'bg-indigo-950/30 border-l-2 border-indigo-500' : 'opacity-80'
              }`}
            >
              <div className="p-2 rounded-lg bg-slate-800 border border-slate-700/60 shrink-0 mt-0.5">
                {getNotifIcon(notif.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-100 truncate">{notif.title}</h4>
                  <span className="text-[10px] text-slate-500 shrink-0 ml-1">
                    {new Date(notif.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">{notif.message}</p>
                {notif.linkView && (
                  <span className="inline-flex items-center space-x-1 text-[10px] text-indigo-400 font-semibold mt-1.5 hover:underline">
                    <span>Ouvrir l'action</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-slate-800/40 border-t border-slate-800 text-center text-[10px] text-slate-400">
        Notifications Push d'inventaire, commandes & alertes système.
      </div>
    </div>
  );
};

export default NotificationDrawer;
