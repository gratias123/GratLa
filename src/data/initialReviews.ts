import { Review } from '../types';

export const INITIAL_REVIEWS: Review[] = [
  // Free Starter Kit
  {
    id: 'rev-00-1',
    productId: 'prod-00',
    userName: 'Koffi Mensah',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    isRecommended: true,
    comment: 'Kit de démarrage exceptionnel ! Les exemples TypeScript et la doc PDF m\'ont permis de lancer mon projet d\'IA en moins de 30 minutes sans dépenser un centime.',
    createdAt: '2026-07-28T14:20:00Z',
    verifiedPurchase: true
  },
  {
    id: 'rev-00-2',
    productId: 'prod-00',
    userName: 'Aminata Diallo',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    isRecommended: true,
    comment: 'Super téléchargement direct sans besoin de carte de crédit. C\'est rare de trouver des outils aussi complets 100% gratuits.',
    createdAt: '2026-07-30T09:15:00Z',
    verifiedPurchase: true
  },
  {
    id: 'rev-00-3',
    productId: 'prod-00',
    userName: 'Marc-Aurèle V.',
    userAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    isRecommended: true,
    comment: 'Très bonne initiative de GratLab. La documentation est limpide et les scripts d\'automatisation fonctionnent parfaitement.',
    createdAt: '2026-08-01T16:45:00Z',
    verifiedPurchase: true
  },

  // AI Studio Enterprise
  {
    id: 'rev-01-1',
    productId: 'prod-01',
    userName: 'Alexandre Dubois',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    isRecommended: true,
    comment: 'Logiciel ultra puissant. La génération de code IA multimodale nous a fait gagner des semaines de développement sur notre plateforme SaaS.',
    createdAt: '2026-07-15T11:30:00Z',
    verifiedPurchase: true
  },
  {
    id: 'rev-01-2',
    productId: 'prod-01',
    userName: 'Fatou Ndiaye',
    userAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    isRecommended: true,
    comment: 'Licence entreprise rentabilisée dès le premier mois. L\'intégration de déploiement 1-click et l\'API locale sont parfaites.',
    createdAt: '2026-07-22T18:00:00Z',
    verifiedPurchase: true
  },
  {
    id: 'rev-01-3',
    productId: 'prod-01',
    userName: 'Jean-Baptiste M.',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 4,
    isRecommended: true,
    comment: 'Interface intuitive et mises à jour très régulières. Le support GratLab a répondu à toutes nos questions en moins d\'une heure.',
    createdAt: '2026-07-25T14:10:00Z',
    verifiedPurchase: true
  },

  // Mechanical Keyboard
  {
    id: 'rev-02-1',
    productId: 'prod-02',
    userName: 'Thomas Leroy',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    isRecommended: true,
    comment: 'Frappe extrêmement agréable, switches mécaniques silencieux et repose-poignet ergonomique. Idéal pour de longues journées de code.',
    createdAt: '2026-07-10T15:45:00Z',
    verifiedPurchase: true
  },
  {
    id: 'rev-02-2',
    productId: 'prod-02',
    userName: 'Camille B.',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    isRecommended: true,
    comment: 'Qualité de fabrication irréprochable. Recommandé sans aucune hésitation pour les développeurs et créateurs.',
    createdAt: '2026-07-18T09:20:00Z',
    verifiedPurchase: true
  }
];
