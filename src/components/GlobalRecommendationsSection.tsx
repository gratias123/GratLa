import React, { useState } from 'react';
import { Star, ThumbsUp, ShieldCheck, Sparkles, CheckCircle2, MessageSquare, Quote, Heart } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data/initialReviews';
import { Review } from '../types';

export const GlobalRecommendationsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [likedIds, setLikedIds] = useState<{ [id: string]: boolean }>({});

  const toggleLike = (id: string) => {
    setLikedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-12 bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white border-t border-slate-800 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 font-bold text-xs">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Avis Clients & Taux de Recommandation 100% Vérifiés</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Ce que pensent nos utilisateurs & développeurs
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Rejoignez plus de <strong className="text-indigo-400">12 400 professionnels</strong> et passionnés de tech qui font confiance à GratLab pour leurs logiciels, licences et matériels.
          </p>
        </div>

        {/* Highlight Stats Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-center">
            <div className="text-2xl sm:text-3xl font-black text-amber-400 mb-1 flex items-center justify-center space-x-1">
              <span>4.9</span>
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
            <p className="text-xs text-slate-300 font-semibold">Note Moyenne Globale</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-center">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 mb-1">
              98.4%
            </div>
            <p className="text-xs text-slate-300 font-semibold">Taux de Recommandation</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-center">
            <div className="text-2xl sm:text-3xl font-black text-indigo-400 mb-1">
              +15 000
            </div>
            <p className="text-xs text-slate-300 font-semibold">Téléchargements Réussis</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-center">
            <div className="text-2xl sm:text-3xl font-black text-cyan-400 mb-1 flex items-center justify-center space-x-1">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <p className="text-xs text-slate-300 font-semibold">Garantie & Support 24/7</p>
          </div>
        </div>

        {/* Featured Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((rev) => (
            <div
              key={rev.id}
              className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/70 hover:border-indigo-500/50 transition duration-300 flex flex-col justify-between space-y-4 shadow-lg backdrop-blur-sm"
            >
              <div className="space-y-3">
                
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={rev.userAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(rev.userName)}&background=4f46e5&color=fff`}
                      alt={rev.userName}
                      className="w-10 h-10 rounded-full object-cover border border-slate-600"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                        <span>{rev.userName}</span>
                        {rev.verifiedPurchase && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        )}
                      </h4>
                      <div className="flex items-center text-amber-400 space-x-0.5 mt-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${star <= rev.rating ? 'fill-current' : 'text-slate-600'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {rev.isRecommended && (
                    <span className="px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold text-[10px] flex items-center space-x-1 shrink-0">
                      <ThumbsUp className="w-3 h-3 fill-emerald-400" />
                      <span>Recommande</span>
                    </span>
                  )}
                </div>

                {/* Comment */}
                <div className="relative pt-1">
                  <Quote className="w-5 h-5 text-indigo-400/30 absolute -top-2 -left-1 pointer-events-none" />
                  <p className="text-xs text-slate-300 leading-relaxed italic pl-3">
                    "{rev.comment}"
                  </p>
                </div>

              </div>

              {/* Card Footer: Useful button */}
              <div className="pt-3 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-mono text-[10px]">
                  {new Date(rev.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>

                <button
                  onClick={() => toggleLike(rev.id)}
                  className={`flex items-center space-x-1 transition cursor-pointer ${
                    likedIds[rev.id] ? 'text-rose-400 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${likedIds[rev.id] ? 'fill-rose-400 text-rose-400' : ''}`} />
                  <span>{likedIds[rev.id] ? 'Utile (1)' : 'Utile'}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
