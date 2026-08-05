import React, { useState } from 'react';
import {
  Cpu,
  ShieldCheck,
  Zap,
  Download,
  ArrowRight,
  Tag,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  Activity,
  Layers,
  Star,
  Users,
  Clock,
  Key,
  Globe2,
  TrendingUp,
  Award,
  ChevronRight,
  Lock,
  Terminal,
  Shield
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Hero: React.FC = () => {
  const { setSelectedCategory, addToCart, products, formatPrice } = useStore();
  const [copiedCode, setCopiedCode] = useState(false);

  // Flagship featured product
  const flagshipProduct = products.find(p => p.id === 'prod-01') || {
    id: 'prod-01',
    name: 'GratLab AI Studio Enterprise',
    description: 'Suite complète de développement & IA autonome',
    price: 299,
    originalPrice: 499,
    category: 'Software',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    stock: 45
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText('TECH2026');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <section id="hero-section" className="pt-2 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      
      {/* High-Impact Master Hero Container */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">
        
        {/* Rich Background Overlay with Dark Tech Imagery and Gradient Vignette */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=2000&q=80"
            alt="Tech Grid Background"
            className="w-full h-full object-cover object-center opacity-20 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-indigo-950/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60"></div>
          
          {/* Animated Glow Elements */}
          <div className="absolute top-1/4 right-10 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-600/15 rounded-full blur-3xl"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 p-6 sm:p-10 lg:p-12 space-y-8">
          
          {/* Top Live Ticker Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 px-4 rounded-2xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-xl text-xs text-slate-300 shadow-lg">
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-2 font-mono text-[11px] text-emerald-400 bg-emerald-950/90 px-3 py-1 rounded-full border border-emerald-700/60 font-bold shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>DISPONIBILITÉ EN DIRECT 24/7</span>
              </span>
              <span className="hidden lg:inline text-slate-700">|</span>
              <span className="hidden md:flex items-center space-x-1.5 text-slate-300 font-medium">
                <Users className="w-3.5 h-3.5 text-indigo-400" />
                <span>Utilisé par <strong>+14 800 professionnels</strong> & développeurs</span>
              </span>
            </div>

            <div className="flex items-center space-x-4 text-[11px] font-semibold text-slate-300 shrink-0">
              <span className="flex items-center space-x-1">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Distributeur Officiel Agréé</span>
              </span>
              <span className="text-slate-700">•</span>
              <span className="flex items-center space-x-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span><strong>4.9/5</strong> (2 450+ avis certifiés)</span>
              </span>
            </div>
          </div>

          {/* Master Grid: Headline + Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Headline and CTAs (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 text-xs font-extrabold backdrop-blur-md shadow-md">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                  <span>N°1 E-Commerce Tech & Distribution de Licences</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold backdrop-blur-md">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Livraison Instantanée (0 Sec)</span>
                </span>
              </div>

              {/* Main Typography */}
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
                  Solutions Tech & <br />
                  <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
                    Licences Logiciel Pro
                  </span>
                </h1>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal max-w-xl">
                  Accédez immédiatement aux clés d'activation officielles, logiciels certifiés et équipements matériels haute performance. Téléchargements sécurisés et génération instantanée 24/7.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    setSelectedCategory('Software');
                    const el = document.getElementById('catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-7 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-600/40 hover:shadow-indigo-500/60 transition-all duration-200 flex items-center space-x-3 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Explorer les Logiciels</span>
                  <ArrowRight className="w-4 h-4 opacity-80" />
                </button>

                <button
                  onClick={() => {
                    setSelectedCategory('Hardware');
                    const el = document.getElementById('catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-7 py-4 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 text-slate-100 font-bold text-sm border border-slate-700/80 hover:border-slate-600 transition duration-200 flex items-center space-x-2.5 cursor-pointer backdrop-blur-md"
                >
                  <Cpu className="w-4 h-4 text-indigo-400" />
                  <span>Matériel High-Tech</span>
                </button>
              </div>

              {/* Micro Features */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 max-w-xl">
                <div className="bg-slate-900/80 backdrop-blur-md p-3 rounded-2xl border border-slate-800 text-center space-y-0.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-400 mx-auto" />
                  <span className="block text-xs font-black text-indigo-300">100% Officiel</span>
                  <span className="block text-[10px] text-slate-400">Garantie Éditeur</span>
                </div>
                <div className="bg-slate-900/80 backdrop-blur-md p-3 rounded-2xl border border-slate-800 text-center space-y-0.5">
                  <Zap className="w-4 h-4 text-emerald-400 mx-auto" />
                  <span className="block text-xs font-black text-emerald-300">Clé Immediate</span>
                  <span className="block text-[10px] text-slate-400">Email & Espace Client</span>
                </div>
                <div className="bg-slate-900/80 backdrop-blur-md p-3 rounded-2xl border border-slate-800 text-center space-y-0.5">
                  <Lock className="w-4 h-4 text-amber-400 mx-auto" />
                  <span className="block text-xs font-black text-amber-300">Paiement SSL</span>
                  <span className="block text-[10px] text-slate-400">Securisé 256-bit</span>
                </div>
              </div>

            </div>

            {/* Featured Product Card Overlay (5 Cols) */}
            <div className="lg:col-span-5 bg-gradient-to-b from-indigo-950/90 via-slate-900/90 to-slate-950/90 rounded-3xl p-6 text-white border border-indigo-500/30 shadow-2xl backdrop-blur-xl flex flex-col justify-between space-y-5 relative group">
              
              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <span className="px-3.5 py-1 bg-indigo-500/25 rounded-full text-indigo-200 text-xs font-extrabold border border-indigo-400/30 flex items-center space-x-1.5 backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Produit Phare v4.2</span>
                </span>
                <span className="text-[10px] bg-emerald-500 text-slate-950 px-2.5 py-1 rounded-full font-black uppercase tracking-wider flex items-center space-x-1 shadow-md">
                  <CheckCircle2 className="w-3 h-3 text-slate-950" />
                  <span>En Stock ({flagshipProduct.stock})</span>
                </span>
              </div>

              {/* Showcase Image */}
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-indigo-500/30 shadow-xl group/img">
                <img
                  src={flagshipProduct.image}
                  alt={flagshipProduct.name}
                  className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 text-indigo-300 font-bold border border-indigo-500/30 backdrop-blur-md">
                    Licence Perpétuelle
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-extrabold shadow-md">
                    -40% Réduction
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-1.5">
                <h3 className="text-xl font-black text-white tracking-tight group-hover:text-indigo-300 transition-colors">
                  {flagshipProduct.name}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  {flagshipProduct.description}
                </p>
              </div>

              {/* Pricing Box */}
              <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-4 border border-indigo-500/20 space-y-2">
                <div className="flex items-center justify-between text-xs pb-1.5 border-b border-slate-800">
                  <span className="text-slate-400">Livraison :</span>
                  <span className="font-mono text-indigo-300 font-bold text-[11px]">
                    Clé Numérique + ISO Download
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-slate-400 text-xs font-semibold">Prix Promotionnel :</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-white">{formatPrice(flagshipProduct.price)}</span>
                    {flagshipProduct.originalPrice && (
                      <span className="text-xs text-slate-500 line-through block font-medium">
                        {formatPrice(flagshipProduct.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Add to Cart CTA */}
              <button
                onClick={() => addToCart(flagshipProduct)}
                className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-indigo-600/40 flex items-center justify-center space-x-2 transition cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                <span>Obtenir la Licence Maintenant</span>
              </button>

            </div>

          </div>

          {/* Promo Coupon Footer Strip */}
          <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <Tag className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>Réduction exclusive : <strong>-10% supplémentaires avec votre code</strong></span>
            </div>
            <div className="flex items-center space-x-2 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800 backdrop-blur-md">
              <span className="text-slate-400">Code promo:</span>
              <span className="font-mono font-black text-indigo-300">TECH2026</span>
              <button
                onClick={handleCopyCode}
                className="p-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 transition cursor-pointer"
                title="Copier le code promo"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
