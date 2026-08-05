import { Product, Order, PushNotification } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-00',
    name: 'GratLab AI Community Starter Kit & SDK',
    category: 'Software',
    price: 0,
    originalPrice: 5000,
    stock: 999,
    minStockAlert: 10,
    description: 'Kit de développement communautaire gratuit pour intégrer les API d\'IA, automatiser vos scripts et déployer vos projets sans aucun frais.',
    longDescription: 'Le GratLab Community DevKit est 100% gratuit et libre d\'accès. Il met à la disposition des développeurs, étudiants et créateurs des bibliothèques d\'automatisation TypeScript/Python, des exemples complets d\'intégration LLM et des guides d\'architecture en PDF.',
    roleAndAdvantages: 'Permet à tout utilisateur d\'expérimenter et d\'intégrer des fonctionnalités d\'intelligence artificielle sans investissement financier. Avantages : gratuité absolue, aucun numéro de carte requis, téléchargement direct de l\'archive ZIP et accès au support communautaire GratLab.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviewsCount: 340,
    isFree: true,
    features: [
      '100% Gratuit — Aucun moyen de paiement requis',
      'Téléchargement direct immédiat des installateurs et scripts',
      'Exemples de code Python, TypeScript, Node.js et Go',
      'Guide technique d\'architecture au format PDF'
    ],
    licenseType: 'Standard',
    version: 'v1.2.0-FREE',
    sku: 'SOFT-FREE-00',
    createdAt: '2026-03-01T10:00:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-free-01',
        name: 'GratLab_Community_DevKit_v1.2.zip',
        type: 'zip',
        size: '42 MB',
        url: '#',
        downloadCount: 1820
      },
      {
        id: 'att-free-02',
        name: 'Guide_Demarrage_Gratuit_GratLab.pdf',
        type: 'pdf',
        size: '2.8 MB',
        url: '#',
        downloadCount: 2450
      }
    ]
  },
  {
    id: 'prod-01',
    name: 'GratLab AI Studio Enterprise 2026',
    category: 'Software',
    price: 15000,
    originalPrice: 20000,
    stock: 18,
    minStockAlert: 5,
    description: 'Suite logicielle d\'intelligence artificielle pour le développement d\'applications, la génération de code multimodale et l\'analyse prédictive.',
    longDescription: 'GratLab AI Studio 2026 orchestre les modèles LLM de dernière génération. Il inclut le fine-tuning local, l\'auto-complétion intelligente de code et un environnement de déploiement 1-click. Livré avec licence perpétuelle et mises à jour incluses.',
    roleAndAdvantages: 'Ce logiciel professionnel a pour rôle de réduire de 80% le temps de conception de vos logiciels. Ses avantages majeurs : confidentialité totale de vos données par exécution locale, zéro bug de compilation, et intégration transparente avec vos IDE existants.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 124,
    features: [
      'Génération de code IA en temps réel',
      'Support multi-frameworks (React, Python, Node)',
      'Déploiement Cloud 1-click inclus',
      'Accès API illimité local',
      'Documentation & SDK complets'
    ],
    licenseType: 'Entreprise',
    version: 'v4.2.0-PRO',
    sku: 'SOFT-NEX-01',
    createdAt: '2026-01-15T10:00:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-01',
        name: 'GratLabAI_Installer_v4.2_x64.exe',
        type: 'exe',
        size: '142 MB',
        url: '#',
        downloadCount: 342
      },
      {
        id: 'att-02',
        name: 'Guide_Utilisateur_GratLab_2026.pdf',
        type: 'pdf',
        size: '4.8 MB',
        url: '#',
        downloadCount: 890
      }
    ]
  },
  {
    id: 'prod-02',
    name: 'QuantumKey Ergonomic Mechanical Keyboard',
    category: 'Hardware',
    price: 12000,
    originalPrice: 15000,
    stock: 3,
    minStockAlert: 5,
    description: 'Clavier mécanique sans fil haute précision avec switchs opto-magnétiques, châssis aluminium et frappe ultra-silencieuse.',
    longDescription: 'Le QuantumKey est conçu pour offrir une frappe fluide et confortable lors des longues sessions de programmation. Il dispose de switchs réglables à effet Hall, d\'un rétroéclairage RGB personnalisable et d\'une triple connectivité (Bluetooth 5.3, 2.4Ghz sans fil et USB-C).',
    roleAndAdvantages: 'Accroît la rapidité de saisie tout en réduisant la fatigue des poignets. Ses avantages : autonomie de 120 heures, construction en aluminium anodisé inaltérable et logiciel de reprogrammation des touches inclus.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 89,
    features: [
      'Switchs Opto-Magnétiques Hall Effect',
      'Autonomie 120 Heures RGB Off',
      'Châssis Aluminium Anodisé CNC',
      'Logiciel Macro & Drivers Inclus'
    ],
    licenseType: 'Matériel',
    sku: 'HARD-QK-02',
    createdAt: '2026-02-01T14:20:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-03',
        name: 'QuantumKey_Configurator_v2.1.dmg',
        type: 'dmg',
        size: '68 MB',
        url: '#',
        downloadCount: 156
      },
      {
        id: 'att-04',
        name: 'Manuel_Technique_FR.pdf',
        type: 'pdf',
        size: '2.1 MB',
        url: '#',
        downloadCount: 210
      }
    ]
  },
  {
    id: 'prod-03',
    name: 'CyberShield OS Enterprise Server License',
    category: 'Systems',
    price: 18000,
    originalPrice: 25000,
    stock: 25,
    minStockAlert: 5,
    description: 'Système d\'exploitation serveur sécurisé avec chiffrement post-quantique et pare-feu d\'IA prédictif contre les attaques informatiques.',
    longDescription: 'CyberShield OS Enterprise garantit une étanchéité totale pour vos infrastructures critiques. Il intègre une architecture Zero-Trust, un pare-feu réseau autonome mû par IA et une isolation mémoire matérielle.',
    roleAndAdvantages: 'Protège vos données sensibles contre les ransomwares et les intrusions. Avantages : zéro interruption de service grâce aux patchs à chaud, chiffrement AES-512 d\'entreprise et conformité aux standards de sécurité bancaires.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviewsCount: 43,
    features: [
      'Chiffrement Post-Quantique AES-512',
      'Zero-Trust Architecture intégrée',
      'Mises à jour de sécurité à chaud sans reboot',
      'Support technique dédié 24/7'
    ],
    licenseType: 'SaaS Lifetime',
    version: 'v8.0.1-SEC',
    sku: 'SYS-CS-03',
    createdAt: '2026-01-20T09:15:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-05',
        name: 'CyberShield_Server_Installer.zip',
        type: 'zip',
        size: '1.2 GB',
        url: '#',
        downloadCount: 78
      }
    ]
  },
  {
    id: 'prod-04',
    name: 'AuraSound Noise-Canceling ANC Headset',
    category: 'Hardware',
    price: 12500,
    originalPrice: 16000,
    stock: 12,
    minStockAlert: 4,
    description: 'Casque audio sans fil haute fidélité avec réduction de bruit active adaptative jusqu\'à 45dB et microphone studio.',
    longDescription: 'Plongez dans une bulle de concentration absolue. Ce casque isole efficacement les bruits ambiants de bureau ou de transport tout en délivrant une signature sonore cristalline grâce à ses transducteurs en béryllium de 40 mm.',
    roleAndAdvantages: 'Élimine les distractions sonores extérieures pour maximiser votre productivité. Ses avantages : 60 heures d\'autonomie avec charge rapide, microphone anti-vent pour appels d\'une clarté parfaite et mousse à mémoire de forme.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewsCount: 210,
    features: [
      'Réduction de Bruit Active 45dB',
      'Microphone IA Anti-Vent & Bruit Ambiant',
      'Autonomie 60h avec charge rapide',
      'Multipoint Bluetooth 5.4'
    ],
    licenseType: 'Matériel',
    sku: 'HARD-AS-04',
    createdAt: '2026-02-10T11:00:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-06',
        name: 'Firmware_Updater_Tool.zip',
        type: 'zip',
        size: '22 MB',
        url: '#',
        downloadCount: 190
      },
      {
        id: 'att-06b',
        name: 'Manuel_Utilisateur_AuraSound.pdf',
        type: 'pdf',
        size: '3.4 MB',
        url: '#',
        downloadCount: 240
      }
    ]
  },
  {
    id: 'prod-05',
    name: 'DevDeck Stream & Automation Control Pad',
    category: 'DevTools',
    price: 8000,
    originalPrice: 10000,
    stock: 2,
    minStockAlert: 5,
    description: 'Console de raccourcis 15 touches LCD interactives pour déclencher vos builds, scripts, visioconférences et macros en un geste.',
    longDescription: 'DevDeck est la console ultime de productivité. Intégration directe avec VS Code, Docker, GitHub, Slack, OBS et Teams. Chaque touche LCD affiche une icône dynamique mise à jour en temps réel selon vos applications ouvertes.',
    roleAndAdvantages: 'Automatise les tâches répétitives de développement. Avantages : écran LCD personnalisable, scripts multi-actions combinés et SDK Python/Node.js ouvert pour créer vos propres plugins.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 67,
    features: [
      '15 Touches LCD personnalisables',
      'Plugin SDK Python / Node.js ouvert',
      'Boîtier inclinable aimanté',
      'Profils applicatifs automatiques'
    ],
    licenseType: 'Matériel',
    sku: 'DEV-DD-05',
    createdAt: '2026-02-15T16:00:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-07',
        name: 'DevDeck_SDK_and_Plugins.zip',
        type: 'zip',
        size: '85 MB',
        url: '#',
        downloadCount: 310
      }
    ]
  },
  {
    id: 'prod-06',
    name: 'DataPulse BI Analytics Platform (Clé Annuelle)',
    category: 'Software',
    price: 22000,
    originalPrice: 28000,
    stock: 45,
    minStockAlert: 10,
    description: 'Plateforme d\'analyse décisionnelle et tableaux de bord financiers interactifs en temps réel pour entreprises.',
    longDescription: 'DataPulse centralise vos flux de données depuis PostgreSQL, MongoDB, Stripe, Google Analytics et Salesforce. Génère automatiquement des tableaux de bord dynamiques et des rapports prédictifs.',
    roleAndAdvantages: 'Donner une visibilité instantanée sur la santé financière et opérationnelle de votre organisation. Avantages : visualisations interactives ultra-rapides, alertes automatiques et exportation multi-formats (PDF, Excel, API).',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 52,
    features: [
      'Connecteurs natifs 50+ bases de données',
      'Dashboards interactifs Recharts & D3',
      'Export PDF, Excel & API Webhooks',
      'Multi-utilisateurs & Rôles avancés'
    ],
    licenseType: 'Entreprise',
    version: 'v5.1.0',
    sku: 'SOFT-DP-06',
    createdAt: '2026-02-18T08:30:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-08',
        name: 'DataPulse_Documentation_API.pdf',
        type: 'pdf',
        size: '12.4 MB',
        url: '#',
        downloadCount: 450
      },
      {
        id: 'att-09',
        name: 'DataPulse_License_Generator.license',
        type: 'license',
        size: '2 KB',
        url: '#',
        downloadCount: 112
      }
    ]
  },
  {
    id: 'prod-07',
    name: 'ThunderDock 12-in-1 USB-C Hub 100W',
    category: 'Accessories',
    price: 4500,
    originalPrice: 6000,
    stock: 30,
    minStockAlert: 5,
    description: 'Station d\'accueil en aluminium avec triple affichage 4K, alimentation 100W Power Delivery et port Ethernet 2.5 Gbps.',
    longDescription: 'Transformez un simple port USB-C en une station de travail complète. Connectez jusqu\'à 3 moniteurs 4K, vos cartes SD, casques audio, claviers et câble réseau à haute vitesse.',
    roleAndAdvantages: 'Centralise l\'ensemble des périphériques réseau, vidéo et de recharge sur un seul câble. Avantages : boîtier en aluminium dissipateur de chaleur, alimentation 100W ultra-rapide et compatibilité universelle.',
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    reviewsCount: 145,
    features: [
      'Pass-Through Power Delivery 100W',
      '2x DisplayPort 1.4 + 1x HDMI 2.1',
      'Port Ethernet RJ45 2.5 Gbps',
      'Lecteur de carte SD / MicroSD 312MB/s'
    ],
    licenseType: 'Matériel',
    sku: 'ACC-TD-07',
    createdAt: '2026-02-22T13:45:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-10',
        name: 'SpecSheet_ThunderDock_2026.pdf',
        type: 'pdf',
        size: '1.1 MB',
        url: '#',
        downloadCount: 88
      }
    ]
  },
  {
    id: 'prod-08',
    name: 'KubeMaster CLI DevOps Automation Suite',
    category: 'DevTools',
    price: 3500,
    originalPrice: 5000,
    stock: 8,
    minStockAlert: 5,
    description: 'Suite d\'outils en ligne de commande pour auditer, sécuriser et optimiser vos clusters Kubernetes et scripts Terraform.',
    longDescription: 'KubeMaster analyse vos configurations YAML et Helm pour détecter les failles de sécurité, corriger la syntaxe et réduire vos coûts d\'infrastructure Cloud jusqu\'à 40%.',
    roleAndAdvantages: 'Sécuriser et automatiser le déploiement de vos conteneurs conteneurisés. Avantages : exécution rapide en ligne de commande, audits certifiés CIS Benchmarks et correction automatique des erreurs.',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 78,
    features: [
      'Audit de sécurité CIS Benchmarks',
      'Cost Estimator temps réel',
      'Autofix des erreurs YAML & Helm',
      'CLI compatible Linux, macOS & Windows'
    ],
    licenseType: 'Standard',
    version: 'v3.0.0-DEV',
    sku: 'DEV-KM-08',
    createdAt: '2026-02-25T15:00:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-11',
        name: 'KubeMaster_CLI_v3.0_all_platforms.tar.gz',
        type: 'zip',
        size: '34 MB',
        url: '#',
        downloadCount: 520
      }
    ]
  },
  {
    id: 'prod-09',
    name: 'Windows 11 Enterprise Pro 2026 (Clé Cloud & ISO)',
    category: 'Systems',
    price: 8500,
    originalPrice: 12000,
    stock: 50,
    minStockAlert: 10,
    description: 'Licence officielle Windows 11 Enterprise avec BitLocker, fonctionnalités Azure Active Directory et accès ISO haut débit.',
    longDescription: 'Propose la version professionnelle la plus aboutie du système d\'exploitation Windows. Idéale pour les entreprises, postes de développement et machines virtuelles nécessitant un haut niveau de sécurité.',
    roleAndAdvantages: 'Fournir un environnement de travail réactif, sécurisé et prêt pour le Cloud. Avantages : activation officielle à vie, protection BitLocker intégrée et mises à jour mensuelles garantes de stabilité.',
    image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 188,
    features: [
      'Licence Officielle Activables 1-Click',
      'BitLocker Chiffrement Disque Total',
      'Support Azure Active Directory & Intune',
      'Mises à jour de sécurité mensuelles'
    ],
    licenseType: 'Standard',
    version: 'v23H2-ENT',
    sku: 'SYS-WIN-09',
    createdAt: '2026-02-28T10:00:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-12',
        name: 'Windows_11_Enterprise_2026_x64.iso',
        type: 'zip',
        size: '4.8 GB',
        url: '#',
        downloadCount: 890
      },
      {
        id: 'att-13',
        name: 'Clé_Activation_Procédure.pdf',
        type: 'pdf',
        size: '1.2 MB',
        url: '#',
        downloadCount: 1200
      }
    ]
  },
  {
    id: 'prod-10',
    name: 'RedHat Linux Enterprise Workstation v9.4',
    category: 'Systems',
    price: 10000,
    originalPrice: 14000,
    stock: 20,
    minStockAlert: 5,
    description: 'Système d\'exploitation RHEL certifié pour environnements informatiques critiques, calcul haute performance et serveurs.',
    longDescription: 'RedHat Enterprise Linux 9.4 offre la stabilité ultime pour les centres de données et postes de travail critiques. Il comprend la console de gestion Cockpit et le support conteneurisé Podman sans démon.',
    roleAndAdvantages: 'Garantir une plateforme Linux robuste et certifiée par les éditeurs de logiciels majeurs. Avantages : support à long terme de 5 ans, sécurité renforcée SELinux et outil de gestion à distance intégré.',
    image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 76,
    features: [
      'Noyau Linux Enterprise Certifié',
      'RHEL Management Console Cockpit',
      'Support Podman & Docker sans daemon',
      'Mises à jour de sécurité 5 ans'
    ],
    licenseType: 'Entreprise',
    version: 'v9.4-STABLE',
    sku: 'SYS-RHEL-10',
    createdAt: '2026-03-01T09:00:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-14',
        name: 'RHEL_9.4_Workstation_x86_64.iso',
        type: 'zip',
        size: '3.9 GB',
        url: '#',
        downloadCount: 410
      }
    ]
  },
  {
    id: 'prod-11',
    name: 'Support Technique & Infogérance VIP 24/7 (1 An)',
    category: 'Services',
    price: 5000,
    originalPrice: 8000,
    stock: 100,
    minStockAlert: 10,
    description: 'Assistance technique prioritaire et accompagnement VIP par des ingénieurs certifiés pour tous vos produits et infrastructures.',
    longDescription: 'Bénéficiez d\'une ligne téléphonique directe et d\'un canal prioritaire WhatsApp/Slack. Temps d\'intervention garanti inférieur à 15 minutes en cas de blocage technique.',
    roleAndAdvantages: 'Assurer une continuité de service sans interruption. Avantages : accès direct aux ingénieurs systèmes sans attente, audit trimestriel offert et résolution rapide de vos problèmes informatiques.',
    image: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviewsCount: 94,
    features: [
      'Ligne Directe VIP 24h/24 et 7j/7',
      'Temps de réponse garanti < 15 min',
      'Audit trimestriel de sécurité offert',
      'Assistance à la migration Cloud'
    ],
    licenseType: 'SaaS Lifetime',
    sku: 'SERV-VIP-11',
    createdAt: '2026-03-02T11:00:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-15',
        name: 'Contrat_SLA_Support_VIP_2026.pdf',
        type: 'pdf',
        size: '850 KB',
        url: '#',
        downloadCount: 305
      }
    ]
  },
  {
    id: 'prod-12',
    name: 'Hébergement Cloud Dédié High-Speed (Abonnement Annuel)',
    category: 'Services',
    price: 25000,
    originalPrice: 35000,
    stock: 15,
    minStockAlert: 3,
    description: 'Serveur Cloud Dédié (32 vCPU AMD EPYC, 128 Go RAM DDR5, 2 To NVMe) avec bande passante illimitée et protection anti-DDoS.',
    longDescription: 'Offre une infrastructure matérielle exclusive pour héberger vos applications à forte charge, bases de données volumineuses et services Web critiques. Sauvegardes automatisées quotidiennes incluses.',
    roleAndAdvantages: 'Fournir une puissance de calcul inégalée sans surcoût. Avantages : processeurs AMD EPYC ultra-rapides, protection contre les attaques par déni de service jusqu\'à 1 Tbps et accès Root complet.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 62,
    features: [
      '32 vCPU AMD EPYC 9004 Series',
      '128 Go RAM ECC DDR5 & 2 To NVMe',
      'Bande passante 10 Gbps Illimitée',
      'Protection Anti-DDoS Arbor 1Tbps'
    ],
    licenseType: 'Entreprise',
    sku: 'SERV-CLOUD-12',
    createdAt: '2026-03-03T14:00:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-16',
        name: 'Guide_Accès_Serveur_KVM.pdf',
        type: 'pdf',
        size: '1.4 MB',
        url: '#',
        downloadCount: 190
      }
    ]
  },
  {
    id: 'prod-13',
    name: 'Pass Crédits API Gemini & AI Studio (100 000 Requêtes)',
    category: 'Services',
    price: 3000,
    originalPrice: 5000,
    stock: 80,
    minStockAlert: 15,
    description: 'Crédits d\'accès aux modèles d\'IA générative Gemini 1.5 Pro et Flash avec temps de réponse prioritaire et très faible latence.',
    longDescription: 'Ce pass débloque 100 000 requêtes API haute priorité pour vos applications mobiles et Web. Permet de générer du texte, d\'analyser des visuels et d\'exécuter du code.',
    roleAndAdvantages: 'Alimenter vos propres logiciels en capacités d\'intelligence artificielle. Avantages : clé d\'activation délivrée immédiatement après validation, coûts maîtrisés et bande passante dédiée.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 112,
    features: [
      '100 000 Requêtes API Prioritaires',
      'Accès Gemini 1.5 Pro, Flash & Vision',
      'Clé API Instantanée après paiement',
      'Console de suivi de consommation'
    ],
    licenseType: 'Standard',
    sku: 'SERV-API-13',
    createdAt: '2026-03-04T12:00:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-17',
        name: 'Clé_API_Activation_Guide.pdf',
        type: 'pdf',
        size: '920 KB',
        url: '#',
        downloadCount: 540
      }
    ]
  },
  {
    id: 'prod-14',
    name: 'Photopros Studio Ultra 2026 (Suite Créative)',
    category: 'Software',
    price: 6500,
    originalPrice: 9000,
    stock: 35,
    minStockAlert: 5,
    description: 'Logiciel complet de retouche photo, création graphique et montage vidéo accéléré par intelligence artificielle.',
    longDescription: 'Photopros Studio intègre des outils de détourage automatique, d\'agrandissement d\'images 8K sans perte et de filtres cinématographiques. Licence définitive sans abonnement mensuel.',
    roleAndAdvantages: 'Faciliter la production graphique et audiovisuelle de haute qualité. Avantages : interface claire, traitement accéléré par carte graphique et aucune redevance récurrente.',
    image: 'https://images.unsplash.com/photo-1542744094-3a317272018a?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewsCount: 156,
    features: [
      'Détourage & Retouche IA 1-Click',
      'Exportation vidéo 4K HDR 60fps',
      'Licence Perpétuelle sans abonnement',
      'Compatible Windows & macOS'
    ],
    licenseType: 'Standard',
    version: 'v6.0-PRO',
    sku: 'SOFT-PHOTO-14',
    createdAt: '2026-03-05T08:30:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-18',
        name: 'Photopros_Studio_Setup.exe',
        type: 'exe',
        size: '380 MB',
        url: '#',
        downloadCount: 620
      },
      {
        id: 'att-19',
        name: 'Photopros_Studio_Mac.dmg',
        type: 'dmg',
        size: '410 MB',
        url: '#',
        downloadCount: 480
      }
    ]
  },
  // New Everyday & Accessible Tech Products Added Below
  {
    id: 'prod-15',
    name: 'Souris Optique Sans Fil Silent Click 2.4Ghz',
    category: 'Accessories',
    price: 3500,
    originalPrice: 5000,
    stock: 40,
    minStockAlert: 10,
    description: 'Souris ergonomique avec clics ultra-silencieux, capteur optique 2400 DPI et autonomie prolongée de 12 mois.',
    longDescription: 'Offre une expérience de navigation agréable et fluide. Son design profilé épouse la paume de la main tandis que ses boutons silencieux vous permettent de travailler sans déranger votre entourage.',
    roleAndAdvantages: 'Offrir une navigation précise sans le moindre bruit de clic. Avantages : récepteur USB Plug & Play instantané, économie d\'énergie intelligente et boutons de défilement réactifs.',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 230,
    features: [
      'Clics Ultra-Silencieux 90% Réduction de bruit',
      'Ajustement DPI 800/1200/1600/2400',
      'Nano-récepteur USB Plug & Play',
      'Autonomie jusqu\'à 12 mois avec 1 pile AA'
    ],
    licenseType: 'Matériel',
    sku: 'ACC-MOUSE-15',
    createdAt: '2026-03-06T10:00:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-20',
        name: 'Guide_Configuration_Souris.pdf',
        type: 'pdf',
        size: '890 KB',
        url: '#',
        downloadCount: 310
      }
    ]
  },
  {
    id: 'prod-16',
    name: 'Câble USB-C Tressé Ultra-Robe 100W (2 Mètres)',
    category: 'Accessories',
    price: 2000,
    originalPrice: 3000,
    stock: 60,
    minStockAlert: 15,
    description: 'Câble renforcé en nylon tressé supportant la charge ultra-rapide 100W Power Delivery et le transfert de données 10Gbps.',
    longDescription: 'Conçu en blindage métallique et maille nylon tressée haute densité. Résiste à plus de 25 000 tests de flexion sans altération de la puissance délivrée.',
    roleAndAdvantages: 'Assurer une charge rapide et sécurisée de vos PC portables, téléphones et tablettes. Avantages : puce E-Marker de protection électrique, longueur confortable de 2 mètres et connecteurs anti-corrosion.',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 310,
    features: [
      'Charge Rapide 100W Power Delivery',
      'Nylon Tressé Ultra-Résistant 2m',
      'Transfert de données 10 Gbps',
      'Puce E-Marker de protection intelligente'
    ],
    licenseType: 'Matériel',
    sku: 'ACC-CABLE-16',
    createdAt: '2026-03-07T11:00:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-21',
        name: 'Fiche_Technique_Câble_100W.pdf',
        type: 'pdf',
        size: '620 KB',
        url: '#',
        downloadCount: 410
      }
    ]
  },
  {
    id: 'prod-17',
    name: 'Clé USB 3.2 High-Speed Metal 128 Go Bootable',
    category: 'Accessories',
    price: 4500,
    originalPrice: 7000,
    stock: 25,
    minStockAlert: 5,
    description: 'Clé USB haute vitesse en alliage de zinc étanche avec vitesses de transfert jusqu\'à 200 Mo/s.',
    longDescription: 'Idéale pour emporter vos fichiers importants, créer des clés d\'installation système bootables et sauvegarder vos photos en toute sécurité. Son boîtier monobloc résiste aux chocs et à l\'eau.',
    roleAndAdvantages: 'Sauvegarder et transporter vos données informatiques en toute sécurité. Avantages : vitesse de lecture 200 Mo/s, boîtier métallique incassable et utilitaire de création de clé amorçable inclus.',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewsCount: 185,
    features: [
      'Capacité 128 Go Réelle',
      'Vitesse Lecture jusqu\'à 200 Mo/s',
      'Boîtier Métallique Étanche & Anti-Choc',
      'Pré-Formatée exFAT Multimédia'
    ],
    licenseType: 'Matériel',
    sku: 'ACC-USB-17',
    createdAt: '2026-03-08T09:30:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-22',
        name: 'Outil_Formatage_Bootable_GratLab.exe',
        type: 'exe',
        size: '15 MB',
        url: '#',
        downloadCount: 520
      }
    ]
  },
  {
    id: 'prod-18',
    name: 'Kaspersky Total Security 2026 (Licence 1 An / 3 Postes)',
    category: 'Software',
    price: 5000,
    originalPrice: 8500,
    stock: 50,
    minStockAlert: 10,
    description: 'Protection antivirus complète, pare-feu en temps réel, VPN illimité et coffre-fort de mots de passe pour 3 appareils.',
    longDescription: 'Kaspersky Total Security neutralise les virus, malwares, tentatives de hameçonnage et ransomwares avant qu\'ils n\'atteignent vos fichiers. Valable sur Windows, macOS, Android et iOS.',
    roleAndAdvantages: 'Sécuriser l\'ensemble des appareils informatiques du foyer ou du bureau. Avantages : protection bancaire renforcée, coffre-fort de mots de passe et VPN rapide pour naviguer anonymement.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 290,
    features: [
      'Antivirus & Anti-Ransomware en temps réel',
      'Protection Paiement Bancaire Sécurisé',
      'VPN Illimité inclus',
      'Gestionnaire de mots de passe coffre-fort'
    ],
    licenseType: 'Standard',
    version: 'v2026.1',
    sku: 'SOFT-KASP-18',
    createdAt: '2026-03-09T14:00:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-23',
        name: 'Kaspersky_Setup_2026_Multi.exe',
        type: 'exe',
        size: '215 MB',
        url: '#',
        downloadCount: 780
      }
    ]
  },
  {
    id: 'prod-19',
    name: 'Pack Microsoft Office 2026 Pro Plus (Licence Perpétuelle)',
    category: 'Software',
    price: 6500,
    originalPrice: 11000,
    stock: 45,
    minStockAlert: 10,
    description: 'Suite bureautique professionnelle complète incluant Word, Excel, PowerPoint, Outlook, Access et Publisher.',
    longDescription: 'Licence officielle à vie à activer directement en ligne. Profitez de toutes les applications de traitement de texte, tableur et présentation dans leurs versions les plus récentes et performantes.',
    roleAndAdvantages: 'Rôle essentiel : Réaliser tous vos travaux de bureautique, rapports et présentations. Avantages : achat définitif sans abonnement mensuel, intégration multilingue et lien de téléchargement ISO sécurisé.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 420,
    features: [
      'Word, Excel, PowerPoint, Outlook, Access 2026',
      'Licence Perpétuelle sans abonnement mensuel',
      'Activation 100% Officielle Microsoft',
      'Support Multilingue Français inclus'
    ],
    licenseType: 'Standard',
    version: 'v2026-PRO',
    sku: 'SOFT-OFF-19',
    createdAt: '2026-03-10T08:00:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-24',
        name: 'Microsoft_Office_2026_ProPlus_x64.iso',
        type: 'zip',
        size: '4.1 GB',
        url: '#',
        downloadCount: 1100
      }
    ]
  },
  {
    id: 'prod-20',
    name: 'Support Ventilé RGB pour PC Portable 12"-17"',
    category: 'Accessories',
    price: 7000,
    originalPrice: 9500,
    stock: 18,
    minStockAlert: 4,
    description: 'Refroidisseur ultra-efficace équipé de 6 ventilateurs silencieux, écran LCD et 7 modes d\'éclairage RGB.',
    longDescription: 'Maintenez votre ordinateur portable à une température optimale lors des longues séances d\'utilisation. Dispose d\'un écran LCD de contrôle de la vitesse des ventilateurs et d\'un hub 2 ports USB.',
    roleAndAdvantages: 'Empêcher la surchauffe et prolonger la durée de vie de votre ordinateur portable. Avantages : 5 angles d\'inclinaison ergonomiques, ventilation silencieuse et éclairage RGB soigné.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewsCount: 112,
    features: [
      '6 Ventilateurs LED Silencieux réglables',
      'Écran LCD de contrôle de vitesse',
      '2 Ports USB intégrés',
      '5 Niveaux de hauteur ergonomiques'
    ],
    licenseType: 'Matériel',
    sku: 'ACC-COOL-20',
    createdAt: '2026-03-11T12:00:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-25',
        name: 'Manuel_Utilisation_CoolerPad.pdf',
        type: 'pdf',
        size: '1.5 MB',
        url: '#',
        downloadCount: 180
      }
    ]
  },
  {
    id: 'prod-21',
    name: 'Webcam HD 1080p avec Micro Réduction de Bruit',
    category: 'Hardware',
    price: 8500,
    originalPrice: 12000,
    stock: 14,
    minStockAlert: 4,
    description: 'Webcam USB Full HD 1080p avec cache de confidentialité physique, microphone stéréo et correction automatique de lumière.',
    longDescription: 'Offre une image nette et fluide à 30 images par seconde pour toutes vos visioconférences (Zoom, Teams, Meet). Son clapet de confidentialité garantit votre vie privée lorsque la caméra n\'est pas utilisée.',
    roleAndAdvantages: 'Assurer des réunions vidéo nettes et professionnelles. Avantages : microphone haute sensibilité filtrant les bruits de fond, branchement USB immédiat et pince de fixation adaptable sur tout écran.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 165,
    features: [
      'Résolution Full HD 1080p 30fps',
      'Microphone stéréo avec réduction de bruit',
      'Cache de confidentialité physique pivotant',
      'Connexion USB Plug & Play sans driver'
    ],
    licenseType: 'Matériel',
    sku: 'HARD-CAM-21',
    createdAt: '2026-03-12T15:30:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-26',
        name: 'Webcam_Utility_Settings_v1.0.exe',
        type: 'exe',
        size: '18 MB',
        url: '#',
        downloadCount: 220
      }
    ]
  },
  {
    id: 'prod-22',
    name: 'Écouteurs Sans Fil TWS Bluetooth 5.3 Bass+',
    category: 'Hardware',
    price: 6000,
    originalPrice: 9000,
    stock: 30,
    minStockAlert: 5,
    description: 'Écouteurs sans fil tactiles avec boîtier de charge à affichage numérique LED, basses renforcées et 32h d\'autonomie.',
    longDescription: 'Profitez d\'un son dynamique et puissant sans fil. Résistants à l\'eau et à la sueur (norme IPX5), ces écouteurs garantissent un maintien confortable lors de vos déplacements ou activités sportives.',
    roleAndAdvantages: 'Écouter votre musique et passer des appels en mobilité avec un son riche. Avantages : affichage précis du niveau de charge en %, connexion Bluetooth 5.3 instantanée et commandes tactiles.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 275,
    features: [
      'Bluetooth 5.3 Faible Latence',
      'Affichage LED du niveau de batterie',
      'Autonomie 8h + 24h avec le boîtier',
      'Résistant à l\'eau & sueur IPX5'
    ],
    licenseType: 'Matériel',
    sku: 'HARD-TWS-22',
    createdAt: '2026-03-13T09:00:00Z',
    isFeatured: true,
    attachments: [
      {
        id: 'att-27',
        name: 'Manuel_Utilisateur_TWS_FR.pdf',
        type: 'pdf',
        size: '1.1 MB',
        url: '#',
        downloadCount: 390
      }
    ]
  },
  {
    id: 'prod-23',
    name: 'Chargeur Rapide GaN 65W Multi-Ports (2x USB-C + USB-A)',
    category: 'Accessories',
    price: 5500,
    originalPrice: 8000,
    stock: 22,
    minStockAlert: 5,
    description: 'Chargeur mural compact à technologie GaN V pour recharger simultanément votre ordinateur portable, tablette et smartphone.',
    longDescription: 'Remplace tous vos autres chargeurs grâce à sa puissance de 65W distribuée intelligemment sur 3 ports. La technologie au Nitrure de Gallium (GaN) permet un format de poche sans échauffement.',
    roleAndAdvantages: 'Recharger rapidement tous vos équipements électroniques avec un seul adaptateur compact. Avantages : charge un MacBook ou PC USB-C en moins de 1h30, protection contre les surtensions et taille minimale.',
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 198,
    features: [
      'Puissance 65W Max Technologie GaN',
      '2 Ports USB-C PD 3.0 + 1 Port USB-A QuickCharge',
      'Recharge un MacBook Pro 13" à 50% en 30 min',
      'Design ultra-compact et prêt pour les voyages'
    ],
    licenseType: 'Matériel',
    sku: 'ACC-GAN-23',
    createdAt: '2026-03-14T11:20:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-28',
        name: 'Certificat_Sécurité_GaN65W.pdf',
        type: 'pdf',
        size: '780 KB',
        url: '#',
        downloadCount: 140
      }
    ]
  },
  {
    id: 'prod-24',
    name: 'Tapis de Souris Gaming XXL (90cm x 40cm)',
    category: 'Accessories',
    price: 2500,
    originalPrice: 4000,
    stock: 35,
    minStockAlert: 5,
    description: 'Grand tapis de bureau à surface micro-tissée imperméable, bordures cousues anti-effilochage et base en caoutchouc antidérapant.',
    longDescription: 'Ce tapis géant offre un confort total pour votre clavier et votre souris. Sa surface glissante assure un contrôle précis du pointeur pour les joueurs et les professionnels exigeants.',
    roleAndAdvantages: 'Protéger votre bureau tout en améliorant la précision de votre souris. Avantages : revêtement imperméable nettoyable à l\'eau, bordures renforcées et adhérence parfaite sur toute surface.',
    image: 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewsCount: 142,
    features: [
      'Dimensions Géantes 900 x 400 x 3 mm',
      'Surface Micro-Tissée Imperméable',
      'Bords Cousus Anti-Effilochage',
      'Base Caoutchouc Antidérapante'
    ],
    licenseType: 'Matériel',
    sku: 'ACC-PAD-24',
    createdAt: '2026-03-15T16:00:00Z',
    isFeatured: false,
    attachments: [
      {
        id: 'att-29',
        name: 'Guide_Entretien_Tapis.pdf',
        type: 'pdf',
        size: '500 KB',
        url: '#',
        downloadCount: 95
      }
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'CMD-2026-4202',
    customer: {
      fullName: 'Alexandre Dubois',
      email: 'alex.dubois@gmail.com',
      phone: '+33 6 88 44 22 11',
      address: '24 Rue de la Paix',
      city: 'Paris',
      postalCode: '75002',
      country: 'France'
    },
    items: [
      {
        productId: 'prod-04',
        productName: 'AuraSound Noise-Canceling ANC Headset',
        productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        price: 12500,
        quantity: 4,
        licenseKey: 'HARD-AS-04-2V2NKP-YK191R',
        downloadUrl: '#',
        attachments: [
          {
            id: 'att-06',
            name: 'Firmware_Updater_Tool.zip',
            type: 'zip',
            size: '22 MB',
            url: '#',
            downloadCount: 190
          },
          {
            id: 'att-06b',
            name: 'Manuel_Utilisateur_AuraSound.pdf',
            type: 'pdf',
            size: '3.4 MB',
            url: '#',
            downloadCount: 240
          }
        ]
      }
    ],
    subtotal: 50000,
    discount: 0,
    shipping: 0,
    total: 50000,
    status: 'Payée',
    paymentMethod: 'card',
    paymentId: 'pi_3M78a2X89234A',
    createdAt: '2026-08-04T10:15:00Z',
    trackingNumber: 'FR4012543876',
    estimatedDelivery: '2026-08-07'
  },
  {
    id: 'CMD-2026-8901',
    customer: {
      fullName: 'Marc Antoine Laurent',
      email: 'm.laurent@techcorp.io',
      phone: '+33 6 12 34 56 78',
      address: '14 Avenue des Champs-Élysées',
      city: 'Paris',
      postalCode: '75008',
      country: 'France'
    },
    items: [
      {
        productId: 'prod-01',
        productName: 'GratLab AI Studio Enterprise 2026',
        productImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
        price: 15000,
        quantity: 1,
        licenseKey: 'GRATLAB-ENT-2026-9A82-X7B1-4402',
        downloadUrl: '#',
        attachments: [
          {
            id: 'att-01',
            name: 'GratLabAI_Installer_v4.2_x64.exe',
            type: 'exe',
            size: '142 MB',
            url: '#',
            downloadCount: 1
          }
        ]
      }
    ],
    subtotal: 15000,
    discount: 0,
    shipping: 0,
    total: 15000,
    status: 'Livrée',
    paymentMethod: 'card',
    paymentId: 'pi_3M78a2X89234A',
    createdAt: '2026-08-01T14:30:00Z',
    trackingNumber: 'FR8923471029384',
    estimatedDelivery: '2026-08-02'
  },
  {
    id: 'CMD-2026-8902',
    customer: {
      fullName: 'Sophie Durand',
      email: 'sophie.durand@devstudio.com',
      phone: '+33 7 98 76 54 32',
      address: '8 Rue de la République',
      city: 'Lyon',
      postalCode: '69002',
      country: 'France'
    },
    items: [
      {
        productId: 'prod-02',
        productName: 'QuantumKey Ergonomic Mechanical Keyboard',
        productImage: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
        price: 12000,
        quantity: 1,
        attachments: [
          {
            id: 'att-03',
            name: 'QuantumKey_Configurator_v2.1.dmg',
            type: 'dmg',
            size: '68 MB',
            url: '#',
            downloadCount: 156
          }
        ]
      },
      {
        productId: 'prod-07',
        productName: 'ThunderDock 12-in-1 USB-C Hub 100W',
        productImage: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
        price: 4500,
        quantity: 1,
        attachments: [
          {
            id: 'att-10',
            name: 'SpecSheet_ThunderDock_2026.pdf',
            type: 'pdf',
            size: '1.1 MB',
            url: '#',
            downloadCount: 88
          }
        ]
      }
    ],
    subtotal: 16500,
    discount: 1500,
    shipping: 0,
    total: 15000,
    status: 'Expédiée',
    paymentMethod: 'applepay',
    paymentId: 'pi_3M78b9900213B',
    createdAt: '2026-08-02T10:15:00Z',
    trackingNumber: 'FR7723901823741',
    estimatedDelivery: '2026-08-05'
  },
  {
    id: 'CMD-2026-8903',
    customer: {
      fullName: 'Alexandre Meyer',
      email: 'alex.meyer@cloudsystems.de',
      phone: '+49 171 1234567',
      address: 'Berliner Straße 45',
      city: 'Berlin',
      postalCode: '10115',
      country: 'Allemagne'
    },
    items: [
      {
        productId: 'prod-03',
        productName: 'CyberShield OS Enterprise Server License',
        productImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
        price: 18000,
        quantity: 2,
        licenseKey: 'CS-SERVER-KEY-9901-8821-KEY-A & B',
        downloadUrl: '#',
        attachments: [
          {
            id: 'att-05',
            name: 'CyberShield_Server_Installer.zip',
            type: 'zip',
            size: '1.2 GB',
            url: '#',
            downloadCount: 2
          }
        ]
      }
    ],
    subtotal: 36000,
    discount: 3600,
    shipping: 0,
    total: 32400,
    status: 'En préparation',
    paymentMethod: 'card',
    paymentId: 'pi_3M78c4451290C',
    createdAt: '2026-08-03T11:00:00Z',
    trackingNumber: 'DE901238491029',
    estimatedDelivery: '2026-08-06'
  }
];

export const INITIAL_NOTIFICATIONS: PushNotification[] = [
  {
    id: 'notif-1',
    title: '📦 Commande Expédiée !',
    message: 'Votre commande CMD-2026-8902 contenant le QuantumKey est en cours d\'acheminement.',
    type: 'order',
    timestamp: '2026-08-03T16:00:00Z',
    read: false,
    linkView: 'orders'
  },
  {
    id: 'notif-2',
    title: '⚠️ Alerte Automatique d\'Inventaire',
    message: 'Le stock du produit "QuantumKey Ergonomic Mechanical Keyboard" est à 3 unités (sous le seuil de 5).',
    type: 'stock',
    timestamp: '2026-08-03T14:20:00Z',
    read: false,
    linkView: 'admin'
  },
  {
    id: 'notif-3',
    title: '🎉 Code Promo de Bienvenue',
    message: 'Profitez de 10% de réduction sur tout le matériel avec le code "TECH2026".',
    type: 'promo',
    timestamp: '2026-08-01T09:00:00Z',
    read: true,
    linkView: 'shop'
  }
];
