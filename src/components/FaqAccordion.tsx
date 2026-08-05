import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Download, Key, ShieldCheck, RefreshCw, Sparkles, CreditCard } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'telechargement' | 'licences' | 'compte';
  icon: React.ReactNode;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'download-process',
    category: 'telechargement',
    icon: <Download className="w-4 h-4 text-indigo-600" />,
    question: "Comment télécharger mon logiciel ou mes fichiers après l'achat ?",
    answer: "Dès que votre commande est validée, l'accès au téléchargement est immédiatement débloqué. Vous pouvez télécharger vos fichiers (.ZIP / .EXE / .DMG) directement depuis la page de confirmation de commande ou à tout moment dans votre espace « Mes Commandes ». Les liens sont hébergés sur nos serveurs haute vitesse sécurisés SSL."
  },
  {
    id: 'license-activation',
    category: 'licences',
    icon: <Key className="w-4 h-4 text-emerald-600" />,
    question: "Comment fonctionnent et s'activent les clés de licence ?",
    answer: "Chaque clé de licence est générée automatiquement et de manière unique lors de la commande. Elle apparaît dans votre récapitulatif ainsi que sur votre facture. Pour l'activer, il vous suffit de lancer le logiciel téléchargé et de coller la clé dans le champ d'activation du produit."
  },
  {
    id: 'reinstall-transfer',
    category: 'licences',
    icon: <RefreshCw className="w-4 h-4 text-amber-600" />,
    question: "Puis-je réinstaller mon logiciel si je change d'ordinateur ?",
    answer: "Oui ! Vos licences et liens de téléchargement restent enregistrés indéfiniment sur votre compte GratLab. Vous pouvez vous connecter depuis n'importe quel nouvel ordinateur pour récupérer vos clés et réinstaller vos logiciels."
  },
  {
    id: 'free-products',
    category: 'telechargement',
    icon: <Sparkles className="w-4 h-4 text-purple-600" />,
    question: "Les produits 100% GRATUITS nécessitent-ils une carte bancaire ?",
    answer: "Non, aucun moyen de paiement n'est requis pour obtenir les produits gratuits. Il vous suffit de les ajouter à votre panier ou de cliquer sur « Télécharger » pour récupérer l'archive et la clé gratuite immédiatement."
  },
  {
    id: 'download-issue',
    category: 'telechargement',
    icon: <ShieldCheck className="w-4 h-4 text-blue-600" />,
    question: "Que faire si le lien de téléchargement expire ou si le fichier est corrompu ?",
    answer: "Si vous rencontrez un problème de téléchargement, vous pouvez réénégérer un lien propre en 1 clic depuis l'onglet « Mes Commandes », ou contacter notre support technique 24/7 à support@gratlab.com pour un renouvellement instantané."
  },
  {
    id: 'delivery-time',
    category: 'compte',
    icon: <CreditCard className="w-4 h-4 text-rose-600" />,
    question: "Quel est le délai de réception de ma licence après paiement ?",
    answer: "La livraison est 100% instantanée (0 seconde d'attente). Dès le paiement confirmé par carte, Mobile Money ou PayPal, votre clé de licence et le lien direct apparaissent à l'écran et sont enregistrés dans votre compte."
  }
];

export const FaqAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('download-process');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'telechargement' | 'licences' | 'compte'>('all');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredItems = selectedCategory === 'all'
    ? FAQ_ITEMS
    : FAQ_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 text-white shadow-2xl space-y-8 my-10">
      
      {/* FAQ Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold">
            <HelpCircle className="w-4 h-4" />
            <span>Foire Aux Questions</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Questions Fréquentes & Aide aux Licences
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Retrouvez ici toutes les réponses concernant l'activation de vos logiciels, la récupération de vos clés de licence et le processus de téléchargement direct.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 self-start md:self-auto">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Toutes ({FAQ_ITEMS.length})
          </button>
          <button
            onClick={() => setSelectedCategory('telechargement')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              selectedCategory === 'telechargement'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Téléchargements
          </button>
          <button
            onClick={() => setSelectedCategory('licences')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              selectedCategory === 'licences'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Licences & Clés
          </button>
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-slate-800/80 border-indigo-500/50 shadow-lg shadow-indigo-950/20'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Accordion Trigger Header */}
              <button
                onClick={() => toggleAccordion(item.id)}
                className="w-full px-5 py-4 flex items-center justify-between text-left space-x-3 cursor-pointer group"
                aria-expanded={isOpen}
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div className={`p-2 rounded-xl border transition ${
                    isOpen
                      ? 'bg-indigo-600/20 border-indigo-500/30 text-indigo-400'
                      : 'bg-slate-900 border-slate-800 text-slate-400 group-hover:text-slate-200'
                  }`}>
                    {item.icon}
                  </div>
                  <span className={`text-sm font-bold transition ${
                    isOpen ? 'text-white' : 'text-slate-200 group-hover:text-white'
                  }`}>
                    {item.question}
                  </span>
                </div>
                <div className={`p-1 rounded-lg transition-transform duration-200 shrink-0 ${
                  isOpen ? 'rotate-180 bg-indigo-500/20 text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'
                }`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {/* Accordion Content Panel */}
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 animate-in fade-in duration-150">
                  <p className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-slate-300">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Support Banner */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-slate-400 gap-3">
        <div className="flex items-center space-x-2">
          <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0" />
          <span>Une autre question non répertoriée ? Notre équipe répond sous 15 minutes.</span>
        </div>
        <a
          href="mailto:support@gratlab.com"
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition shadow-sm cursor-pointer whitespace-nowrap shrink-0"
        >
          Contacter le Support Direct
        </a>
      </div>

    </div>
  );
};
