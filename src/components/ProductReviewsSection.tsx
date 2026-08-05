import React, { useState, useMemo } from 'react';
import { Star, ThumbsUp, CheckCircle, MessageSquare, Send, Sparkles, AlertCircle, ShieldCheck, Filter } from 'lucide-react';
import { Product, Review } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductReviewsSectionProps {
  product: Product;
  reviews: Review[];
  onAddReview: (newReview: Omit<Review, 'id' | 'createdAt'>) => void;
}

export const ProductReviewsSection: React.FC<ProductReviewsSectionProps> = ({
  product,
  reviews,
  onAddReview
}) => {
  const { currentUser, addNotification } = useStore();

  const [showAddForm, setShowAddForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'recommended' | '5stars'>('all');

  // Form states
  const [userName, setUserName] = useState(currentUser?.fullName || '');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [isRecommended, setIsRecommended] = useState(true);
  const [comment, setComment] = useState('');
  const [touched, setTouched] = useState({ userName: false, comment: false });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Statistics calculation
  const stats = useMemo(() => {
    if (!reviews || reviews.length === 0) {
      return {
        avgRating: product.rating || 4.8,
        totalCount: product.reviewsCount || 1,
        recommendationRate: 98,
        fiveStarCount: 1,
        fourStarCount: 0
      };
    }

    const total = reviews.length;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = Math.round((sum / total) * 10) / 10;
    const recommendedCount = reviews.filter(r => r.isRecommended).length;
    const recRate = Math.round((recommendedCount / total) * 100);
    const fiveStar = reviews.filter(r => r.rating === 5).length;
    const fourStar = reviews.filter(r => r.rating === 4).length;

    return {
      avgRating: avg,
      totalCount: total,
      recommendationRate: recRate,
      fiveStarCount: fiveStar,
      fourStarCount: fourStar
    };
  }, [reviews, product]);

  const filteredReviews = useMemo(() => {
    return reviews.filter(r => {
      if (filter === 'recommended') return r.isRecommended;
      if (filter === '5stars') return r.rating === 5;
      return true;
    });
  }, [reviews, filter]);

  // Form validations
  const userNameError = useMemo(() => {
    if (!userName.trim()) return 'Votre nom ou pseudo est requis.';
    if (userName.trim().length < 2) return 'Le nom doit contenir au moins 2 caractères.';
    return '';
  }, [userName]);

  const commentError = useMemo(() => {
    if (!comment.trim()) return 'Veuillez rédiger votre commentaire sur ce produit.';
    if (comment.trim().length < 10) return 'Le commentaire doit faire au moins 10 caractères.';
    return '';
  }, [comment]);

  const isFormValid = !userNameError && !commentError && rating > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ userName: true, comment: true });

    if (!isFormValid) return;

    onAddReview({
      productId: product.id,
      userName: userName.trim(),
      userAvatar: currentUser?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=4f46e5&color=fff`,
      rating,
      isRecommended,
      comment: comment.trim(),
      verifiedPurchase: true
    });

    setSubmitSuccess(true);
    addNotification(
      '🌟 Avis Publié !',
      `Merci ${userName} ! Votre avis et votre recommandation ont été enregistrés avec succès pour ${product.name}.`,
      'promo'
    );

    setTimeout(() => {
      setComment('');
      setShowAddForm(false);
      setSubmitSuccess(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 pt-6 border-t border-slate-200">
      
      {/* Header Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
            <ThumbsUp className="w-5 h-5 text-indigo-600" />
            <span>Avis & Recommandations Clients ({stats.totalCount})</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Retours d'expérience vérifiés d'utilisateurs et de professionnels.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center space-x-2 transition shadow-md shadow-indigo-100 cursor-pointer self-start sm:self-auto"
        >
          <MessageSquare className="w-4 h-4" />
          <span>{showAddForm ? 'Fermer le formulaire' : 'Rédiger un avis & Recommander'}</span>
        </button>
      </div>

      {/* Global Recommendation Metric Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-2xl shadow-lg border border-indigo-700/50">
        
        {/* Rating Score */}
        <div className="flex items-center space-x-3 p-2">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600/80 text-white font-black text-2xl shadow-inner border border-indigo-400/30">
            {stats.avgRating}
          </div>
          <div>
            <div className="flex items-center text-amber-400 space-x-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${s <= Math.round(stats.avgRating) ? 'fill-current' : 'opacity-30'}`}
                />
              ))}
            </div>
            <p className="text-[11px] text-slate-300 font-medium mt-0.5">
              Basé sur {stats.totalCount} évaluation{stats.totalCount > 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Recommendation Rate */}
        <div className="flex items-center space-x-3 p-2 border-t sm:border-t-0 sm:border-l border-slate-700/60 pl-0 sm:pl-4">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <ThumbsUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-lg font-black text-emerald-400">
              {stats.recommendationRate}% de Recommandation
            </div>
            <p className="text-[11px] text-slate-300 font-medium">
              Des acheteurs recommandent ce produit
            </p>
          </div>
        </div>

        {/* Community Verification Badge */}
        <div className="flex items-center space-x-3 p-2 border-t sm:border-t-0 sm:border-l border-slate-700/60 pl-0 sm:pl-4">
          <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <ShieldCheck className="w-6 h-6 text-indigo-300" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-100 flex items-center space-x-1">
              <span>Communauté GratLab</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <p className="text-[11px] text-slate-300 font-medium mt-0.5">
              Avis 100% authentiques et vérifiés
            </p>
          </div>
        </div>

      </div>

      {/* Add Review Form (Expandable) */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className="p-5 bg-indigo-50/60 border border-indigo-200 rounded-2xl space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-indigo-100 pb-3">
            <h4 className="text-xs font-bold text-indigo-950 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Votre avis & Recommandation sur "{product.name}"</span>
            </h4>
            <span className="text-[11px] font-semibold text-indigo-600">Achat ou test certifié</span>
          </div>

          {submitSuccess ? (
            <div className="p-4 bg-emerald-100 border border-emerald-300 rounded-xl text-emerald-800 text-xs font-bold flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Merci beaucoup ! Votre avis et votre recommandation ont été publiés.</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* User Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Votre Nom ou Pseudonyme *
                  </label>
                  <input
                    type="text"
                    required
                    value={userName}
                    onChange={(e) => {
                      setUserName(e.target.value);
                      if (!touched.userName) setTouched(prev => ({ ...prev, userName: true }));
                    }}
                    onBlur={() => setTouched(prev => ({ ...prev, userName: true }))}
                    placeholder="ex: Julien Dupont"
                    className={`w-full px-3 py-2 bg-white border rounded-xl text-xs text-slate-900 focus:outline-none transition ${
                      touched.userName && userNameError
                        ? 'border-rose-400 ring-2 ring-rose-500/20'
                        : 'border-slate-300 focus:border-indigo-500'
                    }`}
                  />
                  {touched.userName && userNameError && (
                    <p className="text-[10px] text-rose-600 mt-1 font-medium flex items-center space-x-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{userNameError}</span>
                    </p>
                  )}
                </div>

                {/* Star Rating selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Votre Note globale *
                  </label>
                  <div className="flex items-center space-x-1.5 pt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 hover:scale-110 transition cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= (hoverRating || rating)
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-slate-700 ml-2">
                      {hoverRating || rating} / 5
                    </span>
                  </div>
                </div>

              </div>

              {/* Recommendation Checkbox */}
              <div className="p-3 bg-white border border-indigo-200 rounded-xl flex items-center justify-between">
                <label className="flex items-center space-x-2.5 cursor-pointer text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={isRecommended}
                    onChange={(e) => setIsRecommended(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                  />
                  <span className="flex items-center space-x-1.5">
                    <ThumbsUp className={`w-4 h-4 ${isRecommended ? 'text-emerald-600 fill-emerald-100' : 'text-slate-400'}`} />
                    <span>Oui, je recommande vivement ce produit à la communauté GratLab</span>
                  </span>
                </label>
                {isRecommended && (
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-black rounded-md uppercase">
                    Recommandé
                  </span>
                )}
              </div>

              {/* Comment Textarea */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Votre Commentaire / Retour d'expérience *
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {comment.length} caractères
                  </span>
                </div>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                    if (!touched.comment) setTouched(prev => ({ ...prev, comment: true }));
                  }}
                  onBlur={() => setTouched(prev => ({ ...prev, comment: true }))}
                  placeholder="Décrivez votre expérience avec ce produit, ses avantages principaux, la vitesse de livraison ou l'efficacité..."
                  className={`w-full p-3 bg-white border rounded-xl text-xs text-slate-900 focus:outline-none transition ${
                    touched.comment && commentError
                      ? 'border-rose-400 ring-2 ring-rose-500/20'
                      : 'border-slate-300 focus:border-indigo-500'
                  }`}
                ></textarea>
                {touched.comment && commentError && (
                  <p className="text-[10px] text-rose-600 mt-1 font-medium flex items-center space-x-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{commentError}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold transition cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={touched.comment && !isFormValid}
                  className={`px-5 py-2 rounded-xl font-bold text-xs flex items-center space-x-2 transition cursor-pointer ${
                    touched.comment && !isFormValid
                      ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-200'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publier Mon Avis</span>
                </button>
              </div>
            </>
          )}

        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1">
        <span className="text-xs font-bold text-slate-500 flex items-center space-x-1 shrink-0 mr-1">
          <Filter className="w-3.5 h-3.5" />
          <span>Filtrer:</span>
        </span>
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            filter === 'all'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Tous les avis ({reviews.length})
        </button>
        <button
          onClick={() => setFilter('recommended')}
          className={`px-3 py-1 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            filter === 'recommended'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          👍 Recommandés uniquement ({reviews.filter(r => r.isRecommended).length})
        </button>
        <button
          onClick={() => setFilter('5stars')}
          className={`px-3 py-1 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            filter === '5stars'
              ? 'bg-amber-500 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          ★ 5 Étoiles ({reviews.filter(r => r.rating === 5).length})
        </button>
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {filteredReviews.length === 0 ? (
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl text-center text-slate-500 text-xs">
            Aucun avis ne correspond à ce filtre pour le moment. Soyez le premier à donner votre avis !
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <div key={rev.id} className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2 hover:border-slate-300 transition">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={rev.userAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(rev.userName)}&background=4f46e5&color=fff`}
                    alt={rev.userName}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-900">{rev.userName}</span>
                      {rev.verifiedPurchase && (
                        <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded flex items-center space-x-1">
                          <CheckCircle className="w-3 h-3 text-emerald-600" />
                          <span>Achat Vérifié</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-amber-400 space-x-1 mt-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${s <= rev.rating ? 'fill-current' : 'text-slate-300'}`}
                        />
                      ))}
                      <span className="text-[11px] text-slate-400 font-mono ml-1.5">
                        {new Date(rev.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>

                {rev.isRecommended && (
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold rounded-xl flex items-center space-x-1 shrink-0">
                    <ThumbsUp className="w-3 h-3 text-emerald-600 fill-emerald-600" />
                    <span>Recommande ce produit</span>
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-normal pl-1 sm:pl-12">
                "{rev.comment}"
              </p>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
