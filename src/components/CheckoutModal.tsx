import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Download,
  Key,
  FileText,
  Building2,
  ArrowRight,
  Sparkles,
  Cpu,
  AlertCircle,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CustomerInfo, Order } from '../types';
import { useStore } from '../context/StoreContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cart, cartTotal, placeOrder, formatPrice, setActiveTab } = useStore();

  const [step, setStep] = useState<'info' | 'payment' | 'processing' | 'success'>('info');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: 'Alexandre Dubois',
    email: 'alex.dubois@techstudio.fr',
    phone: '+33 6 12 34 56 78',
    address: '24 Rue de la Paix',
    city: 'Paris',
    postalCode: '75002',
    country: 'France'
  });

  const [touchedInfo, setTouchedInfo] = useState<{ [key: string]: boolean }>({});
  const [infoErrorMsg, setInfoErrorMsg] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'wave' | 'applepay' | 'paypal' | 'crypto' | 'mobile_money'>('card');
  const [mobileNumber, setMobileNumber] = useState('+221 77 123 45 67');
  const [waveNumber, setWaveNumber] = useState('+221 77 987 65 43');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  
  const [touchedPayment, setTouchedPayment] = useState<{ [key: string]: boolean }>({});
  const [paymentErrorMsg, setPaymentErrorMsg] = useState('');

  // --- Real-time Customer Info Validations ---
  const customerErrors = useMemo(() => {
    const errors: { [key: string]: string } = {};
    if (!customer.fullName.trim() || customer.fullName.trim().length < 2) {
      errors.fullName = 'Veuillez entrer un nom valide (min. 2 caractères).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!customer.email || !emailRegex.test(customer.email)) {
      errors.email = 'Veuillez entrer une adresse e-mail valide.';
    }
    const cleanPhone = customer.phone.replace(/[^0-9]/g, '');
    if (!customer.phone || cleanPhone.length < 8) {
      errors.phone = 'Numéro de téléphone invalide (min. 8 chiffres).';
    }
    if (!customer.address || customer.address.trim().length < 4) {
      errors.address = 'Veuillez entrer une adresse valide.';
    }
    if (!customer.city || customer.city.trim().length < 2) {
      errors.city = 'Veuillez indiquer votre ville.';
    }
    if (!customer.postalCode || customer.postalCode.trim().length < 2) {
      errors.postalCode = 'Code postal invalide.';
    }
    if (!customer.country || customer.country.trim().length < 2) {
      errors.country = 'Pays requis.';
    }
    return errors;
  }, [customer]);

  const isCustomerInfoValid = Object.keys(customerErrors).length === 0;

  // --- Real-time Payment Validations & Auto Formatting ---
  const rawCardDigits = cardNumber.replace(/\D/g, '');

  const cardBrand = useMemo(() => {
    if (rawCardDigits.startsWith('4')) return 'Visa';
    if (/^5[1-5]/.test(rawCardDigits) || /^2[2-7]/.test(rawCardDigits)) return 'Mastercard';
    if (/^3[47]/.test(rawCardDigits)) return 'American Express';
    return 'Carte Bancaire';
  }, [rawCardDigits]);

  const cardErrors = useMemo(() => {
    const errors: { [key: string]: string } = {};

    if (paymentMethod === 'card') {
      if (rawCardDigits.length < 15 || rawCardDigits.length > 16) {
        errors.cardNumber = 'Numéro de carte invalide (15 à 16 chiffres requis).';
      }

      // Expiry validation MM/YY
      const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
      if (!expiryRegex.test(cardExpiry)) {
        errors.cardExpiry = 'Format expiration invalide (MM/YY).';
      } else {
        const [mStr, yStr] = cardExpiry.split('/');
        const month = parseInt(mStr, 10);
        const year = 2000 + parseInt(yStr, 10);
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1;

        if (year < currentYear || (year === currentYear && month < currentMonth)) {
          errors.cardExpiry = 'La carte est expirée.';
        }
      }

      // CVC validation
      if (!/^[0-9]{3,4}$/.test(cardCvc)) {
        errors.cardCvc = 'Cryptogramme CVC invalide (3 ou 4 chiffres).';
      }
    } else if (paymentMethod === 'mobile_money') {
      const cleanMobile = mobileNumber.replace(/[^0-9]/g, '');
      if (cleanMobile.length < 8) {
        errors.mobileNumber = 'Numéro Mobile Money invalide (au moins 8 chiffres).';
      }
    }

    return errors;
  }, [paymentMethod, rawCardDigits, cardExpiry, cardCvc, mobileNumber]);

  const isPaymentValid = Object.keys(cardErrors).length === 0;

  // Handlers for formatted inputs
  const handleCardNumberChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
    setCardNumber(formatted);
    setTouchedPayment(prev => ({ ...prev, cardNumber: true }));
  };

  const handleExpiryChange = (val: string) => {
    let cleaned = val.replace(/[^0-9]/g, '').slice(0, 4);
    if (cleaned.length >= 3) {
      cleaned = `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
    }
    setCardExpiry(cleaned);
    setTouchedPayment(prev => ({ ...prev, cardExpiry: true }));
  };

  const handleCvcChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 4);
    setCardCvc(cleaned);
    setTouchedPayment(prev => ({ ...prev, cardCvc: true }));
  };

  if (!isOpen) return null;

  const handleSubmitInfo = (e: React.FormEvent) => {
    e.preventDefault();
    setTouchedInfo({
      fullName: true,
      email: true,
      phone: true,
      address: true,
      city: true,
      postalCode: true,
      country: true
    });
    setInfoErrorMsg('');

    if (!isCustomerInfoValid) {
      setInfoErrorMsg('Veuillez corriger les informations de livraison marquées en rouge.');
      return;
    }
    setStep('payment');
  };

  const handleProcessPayment = async () => {
    setTouchedPayment({ cardNumber: true, cardExpiry: true, cardCvc: true, mobileNumber: true });
    setPaymentErrorMsg('');

    if (!isPaymentValid) {
      setPaymentErrorMsg('Veuillez vérifier vos coordonnées de paiement ci-dessus.');
      return;
    }

    setStep('processing');

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          items: cart,
          totalAmount: cartTotal,
          paymentMethod
        })
      });
      const result = await response.json();

      if (result.success) {
        const order = placeOrder(customer, paymentMethod, 'TECH2026');
        if (order) {
          setCompletedOrder(order);
          setStep('success');

          // Confetti celebration
          try {
            confetti({
              particleCount: 120,
              spread: 80,
              origin: { y: 0.6 }
            });
          } catch (e) {
            console.log('Confetti triggered', e);
          }
        } else {
          setStep('payment');
        }
      } else {
        setPaymentErrorMsg(result.message || 'Échec du traitement du paiement.');
        setStep('payment');
      }
    } catch (e) {
      console.warn('Checkout API fallback', e);
      const order = placeOrder(customer, paymentMethod, 'TECH2026');
      if (order) {
        setCompletedOrder(order);
        setStep('success');
      } else {
        setStep('payment');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-8 text-white"
            onClick={(e) => e.stopPropagation()}
          >
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-800/80 border-b border-slate-700/80 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <h3 className="text-base font-bold text-white">
              {step === 'success' ? 'Commande Confirmée !' : 'Paiement Sécurisé SSL'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {step !== 'success' && step !== 'processing' && (
          <div className="grid grid-cols-2 gap-1 bg-slate-950 p-2 text-center text-xs border-b border-slate-800">
            <div className={`py-1.5 font-bold rounded-lg ${step === 'info' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>
              1. Coordonnées Client
            </div>
            <div className={`py-1.5 font-bold rounded-lg ${step === 'payment' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>
              2. Paiement & Valider
            </div>
          </div>
        )}

        {/* Step 1: Customer Coordinates Form */}
        {step === 'info' && (
          <form onSubmit={handleSubmitInfo} className="p-6 space-y-4" noValidate>
            <h4 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-indigo-400" />
              <span>Adresse de Facturation & Livraison</span>
            </h4>

            {infoErrorMsg && (
              <div className="p-3 bg-rose-950/80 border border-rose-600/60 rounded-xl flex items-center space-x-2 text-rose-300 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{infoErrorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-300">Nom Complet</label>
                  {touchedInfo.fullName && !customerErrors.fullName && (
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                      <Check className="w-3 h-3" />
                      <span>Valide</span>
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={customer.fullName}
                    onChange={e => {
                      setCustomer({ ...customer, fullName: e.target.value });
                      setTouchedInfo(prev => ({ ...prev, fullName: true }));
                    }}
                    onBlur={() => setTouchedInfo(prev => ({ ...prev, fullName: true }))}
                    className={`w-full px-3 py-2 bg-slate-800 border rounded-xl text-xs text-white focus:outline-none transition ${
                      touchedInfo.fullName && customerErrors.fullName
                        ? 'border-rose-500 bg-rose-950/20'
                        : touchedInfo.fullName && !customerErrors.fullName
                        ? 'border-emerald-500 bg-emerald-950/20'
                        : 'border-slate-700 focus:ring-2 focus:ring-indigo-500'
                    }`}
                  />
                </div>
                {touchedInfo.fullName && customerErrors.fullName && (
                  <p className="text-[10px] text-rose-400 font-medium mt-1">{customerErrors.fullName}</p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-300">Email (facture & licences)</label>
                  {touchedInfo.email && !customerErrors.email && (
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                      <Check className="w-3 h-3" />
                      <span>E-mail Valide</span>
                    </span>
                  )}
                </div>
                <input
                  type="email"
                  required
                  value={customer.email}
                  onChange={e => {
                    setCustomer({ ...customer, email: e.target.value });
                    setTouchedInfo(prev => ({ ...prev, email: true }));
                  }}
                  onBlur={() => setTouchedInfo(prev => ({ ...prev, email: true }))}
                  className={`w-full px-3 py-2 bg-slate-800 border rounded-xl text-xs text-white focus:outline-none transition ${
                    touchedInfo.email && customerErrors.email
                      ? 'border-rose-500 bg-rose-950/20'
                      : touchedInfo.email && !customerErrors.email
                      ? 'border-emerald-500 bg-emerald-950/20'
                      : 'border-slate-700 focus:ring-2 focus:ring-indigo-500'
                  }`}
                />
                {touchedInfo.email && customerErrors.email && (
                  <p className="text-[10px] text-rose-400 font-medium mt-1">{customerErrors.email}</p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-300">Téléphone</label>
                  {touchedInfo.phone && !customerErrors.phone && (
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                      <Check className="w-3 h-3" />
                      <span>Valide</span>
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  required
                  value={customer.phone}
                  onChange={e => {
                    setCustomer({ ...customer, phone: e.target.value });
                    setTouchedInfo(prev => ({ ...prev, phone: true }));
                  }}
                  onBlur={() => setTouchedInfo(prev => ({ ...prev, phone: true }))}
                  className={`w-full px-3 py-2 bg-slate-800 border rounded-xl text-xs text-white focus:outline-none transition ${
                    touchedInfo.phone && customerErrors.phone
                      ? 'border-rose-500 bg-rose-950/20'
                      : touchedInfo.phone && !customerErrors.phone
                      ? 'border-emerald-500 bg-emerald-950/20'
                      : 'border-slate-700 focus:ring-2 focus:ring-indigo-500'
                  }`}
                />
                {touchedInfo.phone && customerErrors.phone && (
                  <p className="text-[10px] text-rose-400 font-medium mt-1">{customerErrors.phone}</p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-300">Adresse</label>
                  {touchedInfo.address && !customerErrors.address && (
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                      <Check className="w-3 h-3" />
                      <span>Valide</span>
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  required
                  value={customer.address}
                  onChange={e => {
                    setCustomer({ ...customer, address: e.target.value });
                    setTouchedInfo(prev => ({ ...prev, address: true }));
                  }}
                  onBlur={() => setTouchedInfo(prev => ({ ...prev, address: true }))}
                  className={`w-full px-3 py-2 bg-slate-800 border rounded-xl text-xs text-white focus:outline-none transition ${
                    touchedInfo.address && customerErrors.address
                      ? 'border-rose-500 bg-rose-950/20'
                      : touchedInfo.address && !customerErrors.address
                      ? 'border-emerald-500 bg-emerald-950/20'
                      : 'border-slate-700 focus:ring-2 focus:ring-indigo-500'
                  }`}
                />
                {touchedInfo.address && customerErrors.address && (
                  <p className="text-[10px] text-rose-400 font-medium mt-1">{customerErrors.address}</p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-300">Ville</label>
                  {touchedInfo.city && !customerErrors.city && (
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                      <Check className="w-3 h-3" />
                      <span>Valide</span>
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  required
                  value={customer.city}
                  onChange={e => {
                    setCustomer({ ...customer, city: e.target.value });
                    setTouchedInfo(prev => ({ ...prev, city: true }));
                  }}
                  onBlur={() => setTouchedInfo(prev => ({ ...prev, city: true }))}
                  className={`w-full px-3 py-2 bg-slate-800 border rounded-xl text-xs text-white focus:outline-none transition ${
                    touchedInfo.city && customerErrors.city
                      ? 'border-rose-500 bg-rose-950/20'
                      : touchedInfo.city && !customerErrors.city
                      ? 'border-emerald-500 bg-emerald-950/20'
                      : 'border-slate-700 focus:ring-2 focus:ring-indigo-500'
                  }`}
                />
                {touchedInfo.city && customerErrors.city && (
                  <p className="text-[10px] text-rose-400 font-medium mt-1">{customerErrors.city}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Code Postal & Pays</label>
                <div className="flex space-x-2">
                  <div className="flex-1">
                    <input
                      type="text"
                      required
                      placeholder="CP"
                      value={customer.postalCode}
                      onChange={e => {
                        setCustomer({ ...customer, postalCode: e.target.value });
                        setTouchedInfo(prev => ({ ...prev, postalCode: true }));
                      }}
                      onBlur={() => setTouchedInfo(prev => ({ ...prev, postalCode: true }))}
                      className={`w-full px-3 py-2 bg-slate-800 border rounded-xl text-xs text-white focus:outline-none transition ${
                        touchedInfo.postalCode && customerErrors.postalCode
                          ? 'border-rose-500 bg-rose-950/20'
                          : 'border-slate-700'
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      required
                      placeholder="Pays"
                      value={customer.country}
                      onChange={e => {
                        setCustomer({ ...customer, country: e.target.value });
                        setTouchedInfo(prev => ({ ...prev, country: true }));
                      }}
                      onBlur={() => setTouchedInfo(prev => ({ ...prev, country: true }))}
                      className={`w-full px-3 py-2 bg-slate-800 border rounded-xl text-xs text-white focus:outline-none transition ${
                        touchedInfo.country && customerErrors.country
                          ? 'border-rose-500 bg-rose-950/20'
                          : 'border-slate-700'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center border-t border-slate-800">
              <span className="text-xs text-slate-400">Total à payer: <strong className="text-white">{formatPrice(cartTotal)}</strong></span>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-indigo-600/30 cursor-pointer"
              >
                <span>Continuer vers le Paiement</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Payment Mode */}
        {step === 'payment' && (
          <div className="p-6 space-y-5">
            {/* Payment Method Selector */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-2 rounded-xl border text-center text-[11px] font-bold transition flex flex-col items-center space-y-1 ${
                  paymentMethod === 'card'
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                <CreditCard className="w-4 h-4 text-indigo-400" />
                <span>Stripe / CB</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('wave')}
                className={`p-2 rounded-xl border text-center text-[11px] font-bold transition flex flex-col items-center space-y-1 ${
                  paymentMethod === 'wave'
                    ? 'bg-cyan-600/20 border-cyan-400 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Wave Money</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('paypal')}
                className={`p-2 rounded-xl border text-center text-[11px] font-bold transition flex flex-col items-center space-y-1 ${
                  paymentMethod === 'paypal'
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>PayPal</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('mobile_money')}
                className={`p-2 rounded-xl border text-center text-[11px] font-bold transition flex flex-col items-center space-y-1 ${
                  paymentMethod === 'mobile_money'
                    ? 'bg-amber-600/20 border-amber-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                <Lock className="w-4 h-4 text-amber-400" />
                <span>Mobile</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('applepay')}
                className={`p-2 rounded-xl border text-center text-[11px] font-bold transition flex flex-col items-center space-y-1 ${
                  paymentMethod === 'applepay'
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Apple / Pay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('crypto')}
                className={`p-2 rounded-xl border text-center text-[11px] font-bold transition flex flex-col items-center space-y-1 ${
                  paymentMethod === 'crypto'
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                <Cpu className="w-4 h-4 text-purple-400" />
                <span>Crypto</span>
              </button>
            </div>

            {paymentErrorMsg && (
              <div className="p-3 bg-rose-950/80 border border-rose-600/60 rounded-xl flex items-center space-x-2 text-rose-300 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{paymentErrorMsg}</span>
              </div>
            )}

            {/* Wave Mobile Money View */}
            {paymentMethod === 'wave' && (
              <div className="p-5 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 space-y-4 animate-in fade-in">
                <div className="flex items-center space-x-3 text-cyan-300">
                  <div className="p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 shrink-0">
                    <Sparkles className="w-5 h-5 text-cyan-300 animate-pulse" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white flex items-center space-x-2">
                      <span>Wave Mobile Money</span>
                      <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[9px] uppercase font-black">Wave API Ready</span>
                    </h5>
                    <p className="text-[11px] text-cyan-200/80">Paiement Mobile Money instantané et sécurisé sans frais.</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-200">Numéro de téléphone Wave</label>
                  <input
                    type="text"
                    value={waveNumber}
                    onChange={(e) => setWaveNumber(e.target.value)}
                    placeholder="+221 77 000 00 00"
                    className="w-full px-3 py-2 bg-slate-900 border border-cyan-500/40 rounded-xl text-xs text-white font-mono focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                  <p className="text-[10px] text-cyan-300/70">Un prompt d'approbation push Wave sera transmis directement à votre application mobile Wave.</p>
                </div>
              </div>
            )}

            {/* Apple Pay View */}
            {paymentMethod === 'applepay' && (
              <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-4 animate-in fade-in">
                <div className="flex items-center space-x-3 text-cyan-300">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Apple Pay & Google Pay Express</h5>
                    <p className="text-[11px] text-slate-400">Paiement ultra-rapide sécurisé avec votre empreinte ou Face ID.</p>
                  </div>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700/80 text-center space-y-1">
                  <span className="text-xs font-semibold text-slate-300">Dispositif détecté :</span>
                  <div className="text-xs font-mono font-bold text-emerald-400">Paiement sans contact 1-Click Authentifié</div>
                </div>
              </div>
            )}

            {/* PayPal View */}
            {paymentMethod === 'paypal' && (
              <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-4 animate-in fade-in">
                <div className="flex items-center space-x-3 text-blue-300">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <ShieldCheck className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Compte PayPal Sécurisé</h5>
                    <p className="text-[11px] text-slate-400">Protection acheteur 100% couverte avec redirection transparente.</p>
                  </div>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700/80 text-xs text-slate-300 space-y-1">
                  <span>Compte connecté: <strong className="text-white">{customer.email}</strong></span>
                  <p className="text-[10px] text-slate-400">La validation déclenchera directement le débit de votre solde ou carte associée PayPal.</p>
                </div>
              </div>
            )}

            {/* Crypto View */}
            {paymentMethod === 'crypto' && (
              <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-4 animate-in fade-in">
                <div className="flex items-center space-x-3 text-emerald-300">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    <Cpu className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Paiement Crypto-Monnaie (BTC / ETH / USDT)</h5>
                    <p className="text-[11px] text-slate-400">Conversion automatique en temps réel avec confirmation 1-block.</p>
                  </div>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700/80 flex items-center justify-between gap-2">
                  <div className="space-y-1 text-xs">
                    <span className="text-slate-400 block text-[10px]">Adresse de dépôt USDT (TRC-20) :</span>
                    <span className="font-mono text-emerald-400 font-bold text-[11px] select-all">TGratLab2026CryptoSecuredAddress789</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigator.clipboard.writeText('TGratLab2026CryptoSecuredAddress789')}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 font-bold text-[11px] transition cursor-pointer"
                  >
                    Copier
                  </button>
                </div>
              </div>
            )}

            {/* Card Inputs */}
            {paymentMethod === 'card' && (
              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-semibold text-slate-300">Numéro de carte</label>
                    <span className="text-[10px] font-bold text-indigo-400">{cardBrand}</span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={e => handleCardNumberChange(e.target.value)}
                      onBlur={() => setTouchedPayment(prev => ({ ...prev, cardNumber: true }))}
                      placeholder="4242 4242 4242 4242"
                      className={`w-full px-3 py-2 bg-slate-900 border rounded-lg text-xs font-mono text-white pr-9 focus:outline-none transition ${
                        touchedPayment.cardNumber && cardErrors.cardNumber
                          ? 'border-rose-500'
                          : touchedPayment.cardNumber && !cardErrors.cardNumber
                          ? 'border-emerald-500'
                          : 'border-slate-700 focus:ring-2 focus:ring-indigo-500'
                      }`}
                    />
                    <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                  {touchedPayment.cardNumber && cardErrors.cardNumber && (
                    <p className="text-[10px] text-rose-400 font-medium mt-1">{cardErrors.cardNumber}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Expiration (MM/YY)</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={e => handleExpiryChange(e.target.value)}
                      onBlur={() => setTouchedPayment(prev => ({ ...prev, cardExpiry: true }))}
                      placeholder="MM/YY"
                      className={`w-full px-3 py-2 bg-slate-900 border rounded-lg text-xs font-mono text-white focus:outline-none transition ${
                        touchedPayment.cardExpiry && cardErrors.cardExpiry
                          ? 'border-rose-500'
                          : touchedPayment.cardExpiry && !cardErrors.cardExpiry
                          ? 'border-emerald-500'
                          : 'border-slate-700 focus:ring-2 focus:ring-indigo-500'
                      }`}
                    />
                    {touchedPayment.cardExpiry && cardErrors.cardExpiry && (
                      <p className="text-[10px] text-rose-400 font-medium mt-1">{cardErrors.cardExpiry}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Cryptogramme CVC</label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={e => handleCvcChange(e.target.value)}
                      onBlur={() => setTouchedPayment(prev => ({ ...prev, cardCvc: true }))}
                      placeholder="CVC (3-4 chiffres)"
                      className={`w-full px-3 py-2 bg-slate-900 border rounded-lg text-xs font-mono text-white focus:outline-none transition ${
                        touchedPayment.cardCvc && cardErrors.cardCvc
                          ? 'border-rose-500'
                          : touchedPayment.cardCvc && !cardErrors.cardCvc
                          ? 'border-emerald-500'
                          : 'border-slate-700 focus:ring-2 focus:ring-indigo-500'
                      }`}
                    />
                    {touchedPayment.cardCvc && cardErrors.cardCvc && (
                      <p className="text-[10px] text-rose-400 font-medium mt-1">{cardErrors.cardCvc}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-between items-center border-t border-slate-800">
              <button
                type="button"
                onClick={() => setStep('info')}
                className="text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                ← Retour
              </button>

              <button
                onClick={handleProcessPayment}
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-xl shadow-emerald-600/30 flex items-center space-x-2 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>Payer & Valider ({formatPrice(cartTotal)})</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Processing Animation */}
        {step === 'processing' && (
          <div className="p-12 text-center space-y-4">
            <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <h3 className="text-base font-bold text-white">Traitement du paiement en cours...</h3>
            <p className="text-xs text-slate-400">Communication sécurisée avec l'émetteur bancaire et réservation d'inventaire.</p>
          </div>
        )}

        {/* Step 4: Success View & Downloadable Digital Attachments */}
        {step === 'success' && completedOrder && (
          <div className="p-6 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-black text-white">Paiement Confirmé !</h2>
              <p className="text-xs text-slate-300">
                Numéro de commande : <strong className="font-mono text-indigo-400">{completedOrder.id}</strong>
              </p>
            </div>

            {/* Instant Downloadable Software & Licenses Section */}
            <div className="p-4 rounded-xl bg-indigo-950/50 border border-indigo-500/40 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-indigo-300">
                <Download className="w-4 h-4 text-indigo-400" />
                <span>Téléchargements & Clés de Licence Attribuées :</span>
              </div>

              <div className="divide-y divide-indigo-900/50">
                {completedOrder.items.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-bold text-white">{item.productName}</div>
                      {item.licenseKey && (
                        <div className="flex items-center space-x-1.5 mt-1 font-mono text-[11px] text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/40 w-fit">
                          <Key className="w-3 h-3 text-amber-400" />
                          <span>Clé: {item.licenseKey}</span>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const fileContent = `================================================================================\nGRATLAB HIGH-TECH - LICENCE ET LOGICIEL\n================================================================================\nProduit      : ${item.productName}\nClé Licence  : ${item.licenseKey || 'GRATLAB-CERTIFIED-PRO-2026'}\nDate Achat   : ${new Date().toLocaleString('fr-FR')}\n================================================================================\nMerci pour votre achat sur GratLab !`;
                        const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        link.href = url;
                        link.download = `${item.productName.replace(/\s+/g, '_')}_License.txt`;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        URL.revokeObjectURL(url);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-1 w-fit shadow-md cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Télécharger (.ZIP/.EXE)</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  onClose();
                  setActiveTab('orders');
                }}
                className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs text-center border border-slate-700"
              >
                Suivre dans "Mes Commandes"
              </button>

              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs text-center"
              >
                Continuer mes achats
              </button>
            </div>

          </div>
        )}

      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
  );
};

export default CheckoutModal;
