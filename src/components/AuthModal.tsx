import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Mail,
  Lock,
  User,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Eye,
  EyeOff,
  Check
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalMode,
    login,
    registerUser,
    loginWithGoogle
  } = useStore();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>(authModalMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Real-time touched states for input feedback
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean; fullName?: boolean }>({});

  // Sync modal mode from store if changed
  React.useEffect(() => {
    setActiveTab(authModalMode);
    setEmail('');
    setPassword('');
    setFullName('');
    setErrorMsg('');
    setTouched({});
  }, [authModalMode, isAuthModalOpen]);

  // Real-time Validation Rules
  const emailError = useMemo(() => {
    if (!email) return 'L\'adresse e-mail est requise.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Format e-mail invalide (ex: nom@domaine.com).';
    return '';
  }, [email]);

  const passwordError = useMemo(() => {
    if (!password) return 'Le mot de passe est requis.';
    if (activeTab === 'register' && password.length < 6) {
      return 'Le mot de passe doit contenir au moins 6 caractères.';
    }
    if (password.length < 4) {
      return 'Le mot de passe doit contenir au moins 4 caractères.';
    }
    return '';
  }, [password, activeTab]);

  const fullNameError = useMemo(() => {
    if (activeTab !== 'register') return '';
    if (!fullName.trim()) return 'Le nom complet est requis.';
    if (fullName.trim().length < 2) return 'Le nom doit contenir au moins 2 caractères.';
    return '';
  }, [fullName, activeTab]);

  // Password strength calculation for registration
  const passwordStrength = useMemo(() => {
    if (!password) return { score: 0, label: '', color: 'bg-slate-200' };
    if (password.length < 6) return { score: 1, label: 'Trop court (min 6 car.)', color: 'bg-rose-500' };
    
    let score = 1;
    if (/[0-9]/.test(password)) score++;
    if (/[A-Z]/.test(password) || /[^A-Za-z0-9]/.test(password)) score++;

    if (score === 1) return { score: 1, label: 'Faible', color: 'bg-amber-500' };
    if (score === 2) return { score: 2, label: 'Moyen', color: 'bg-blue-500' };
    return { score: 3, label: 'Fort & Sécurisé', color: 'bg-emerald-500' };
  }, [password]);

  const isFormValid = useMemo(() => {
    if (activeTab === 'login') {
      return !emailError && !passwordError;
    } else {
      return !emailError && !passwordError && !fullNameError;
    }
  }, [activeTab, emailError, passwordError, fullNameError]);

  if (!isAuthModalOpen) {
    // Reset when closed
  }

  const handleBlur = (field: 'email' | 'password' | 'fullName') => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true, fullName: true });
    setErrorMsg('');

    if (!isFormValid) {
      setErrorMsg('Veuillez corriger les erreurs dans le formulaire avant de continuer.');
      return;
    }

    if (activeTab === 'login') {
      const res = login(email, password);
      if (!res.success) {
        setErrorMsg(res.message);
      }
    } else {
      const res = registerUser(fullName, email, password);
      if (!res.success) {
        setErrorMsg(res.message);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    setErrorMsg('');
    try {
      const res = await loginWithGoogle();
      if (res && !res.success && res.message) {
        setErrorMsg(res.message);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Erreur lors de l\'authentification Google.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md overflow-y-auto"
          onClick={closeAuthModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-md bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-8 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
        
        {/* Header */}
        <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-white text-sm shadow-md shadow-indigo-200">
              G
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-none">
                {activeTab === 'login' ? 'Espace Connexion' : 'Créer un Compte'}
              </h3>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                GratLab — Accès sécurisé
              </p>
            </div>
          </div>
          <button
            onClick={closeAuthModal}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-200/60 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="p-6 pb-2">
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-bold">
            <button
              onClick={() => { setActiveTab('login'); setErrorMsg(''); }}
              className={`py-2.5 rounded-xl transition cursor-pointer flex items-center justify-center space-x-1.5 ${
                activeTab === 'login'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Se Connecter</span>
            </button>
            <button
              onClick={() => { setActiveTab('register'); setErrorMsg(''); }}
              className={`py-2.5 rounded-xl transition cursor-pointer flex items-center justify-center space-x-1.5 ${
                activeTab === 'register'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>S'inscrire</span>
            </button>
          </div>
        </div>

        <div className="p-6 pt-2 space-y-4">
          
          {/* Google / Gmail Single Sign-On Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isGoogleLoading}
            className="w-full py-3 px-4 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-2xl border border-slate-300 flex items-center justify-center space-x-3 shadow-sm transition hover:shadow-md cursor-pointer disabled:opacity-60"
          >
            {/* Google official logo SVG */}
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>
              {isGoogleLoading
                ? 'Authentification Google...'
                : activeTab === 'login'
                ? 'Continuer avec Google / Gmail'
                : 'S\'inscrire avec un compte Gmail'}
            </span>
          </button>

          <div className="relative flex items-center justify-center my-2">
            <div className="border-t border-slate-200 w-full"></div>
            <span className="bg-white px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              ou par e-mail
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            
            {/* Full Name field for registration */}
            {activeTab === 'register' && (
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Nom Complet
                  </label>
                  {touched.fullName && !fullNameError && (
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center space-x-1">
                      <Check className="w-3 h-3" />
                      <span>Valide</span>
                    </span>
                  )}
                </div>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => {
                      setFullName(e.target.value);
                      if (!touched.fullName) setTouched(prev => ({ ...prev, fullName: true }));
                    }}
                    onBlur={() => handleBlur('fullName')}
                    placeholder="ex: Alexandre Dubois"
                    className={`w-full pl-10 pr-9 py-2.5 bg-slate-50 border rounded-2xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none transition ${
                      touched.fullName && fullNameError
                        ? 'border-rose-400 ring-2 ring-rose-500/20 bg-rose-50/30'
                        : touched.fullName && !fullNameError
                        ? 'border-emerald-400 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 focus:ring-2 focus:ring-indigo-500/50'
                    }`}
                  />
                  {touched.fullName && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {fullNameError ? (
                        <AlertCircle className="w-4 h-4 text-rose-500" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      )}
                    </div>
                  )}
                </div>
                {touched.fullName && fullNameError && (
                  <p className="text-[11px] text-rose-600 font-medium mt-1 flex items-center space-x-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{fullNameError}</span>
                  </p>
                )}
              </div>
            )}

            {/* Email Field */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Adresse E-mail
                </label>
                {touched.email && !emailError && (
                  <span className="text-[10px] text-emerald-600 font-bold flex items-center space-x-1">
                    <Check className="w-3 h-3" />
                    <span>Format Valide</span>
                  </span>
                )}
              </div>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    if (!touched.email) setTouched(prev => ({ ...prev, email: true }));
                  }}
                  onBlur={() => handleBlur('email')}
                  placeholder="nom@exemple.com"
                  className={`w-full pl-10 pr-9 py-2.5 bg-slate-50 border rounded-2xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none transition ${
                    touched.email && emailError
                      ? 'border-rose-400 ring-2 ring-rose-500/20 bg-rose-50/30'
                      : touched.email && !emailError
                      ? 'border-emerald-400 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 focus:ring-2 focus:ring-indigo-500/50'
                  }`}
                />
                {touched.email && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {emailError ? (
                      <AlertCircle className="w-4 h-4 text-rose-500" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    )}
                  </div>
                )}
              </div>
              {touched.email && emailError && (
                <p className="text-[11px] text-rose-600 font-medium mt-1 flex items-center space-x-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{emailError}</span>
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Mot de Passe
                </label>
                {touched.password && !passwordError && (
                  <span className="text-[10px] text-emerald-600 font-bold flex items-center space-x-1">
                    <Check className="w-3 h-3" />
                    <span>Conforme</span>
                  </span>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    if (!touched.password) setTouched(prev => ({ ...prev, password: true }));
                  }}
                  onBlur={() => handleBlur('password')}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-16 py-2.5 bg-slate-50 border rounded-2xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none transition ${
                    touched.password && passwordError
                      ? 'border-rose-400 ring-2 ring-rose-500/20 bg-rose-50/30'
                      : touched.password && !passwordError
                      ? 'border-emerald-400 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 focus:ring-2 focus:ring-indigo-500/50'
                  }`}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-1.5">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-700 p-0.5"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  {touched.password && (
                    passwordError ? (
                      <AlertCircle className="w-4 h-4 text-rose-500" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    )
                  )}
                </div>
              </div>

              {/* Password strength bar for registration */}
              {activeTab === 'register' && password && (
                <div className="mt-2 space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                    <span>Force du mot de passe:</span>
                    <span className={passwordStrength.score === 3 ? 'text-emerald-600' : passwordStrength.score === 2 ? 'text-blue-600' : 'text-amber-600'}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 h-1.5">
                    <div className={`rounded-full transition-all duration-300 ${passwordStrength.score >= 1 ? passwordStrength.color : 'bg-slate-200'}`}></div>
                    <div className={`rounded-full transition-all duration-300 ${passwordStrength.score >= 2 ? passwordStrength.color : 'bg-slate-200'}`}></div>
                    <div className={`rounded-full transition-all duration-300 ${passwordStrength.score >= 3 ? passwordStrength.color : 'bg-slate-200'}`}></div>
                  </div>
                </div>
              )}

              {touched.password && passwordError && (
                <p className="text-[11px] text-rose-600 font-medium mt-1 flex items-center space-x-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{passwordError}</span>
                </p>
              )}
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl flex items-start space-x-2 text-rose-700 text-xs font-medium">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={touched.email && !isFormValid}
              className={`w-full py-3 px-4 font-bold text-xs rounded-2xl shadow-md transition flex items-center justify-center space-x-2 cursor-pointer mt-2 ${
                touched.email && !isFormValid
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
              }`}
            >
              <span>{activeTab === 'login' ? 'Se Connecter à la Plateforme' : 'Créer Mon Compte'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* No public admin callout */}
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
  );
};

export default AuthModal;
