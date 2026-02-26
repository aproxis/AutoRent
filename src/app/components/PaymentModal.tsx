import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Smartphone, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { useState } from 'react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  amount: number;
  reason: string;
}

export function PaymentModal({ isOpen, onClose, onSuccess, amount, reason }: PaymentModalProps) {
  const { language } = useLanguage();
  const [selectedMethod, setSelectedMethod] = useState<'apple' | 'google' | 'card' | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [cardName, setCardName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Detect device type
  const isAppleDevice = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
  const isAndroid = /Android/.test(navigator.userAgent);

  const translations = {
    ro: {
      title: 'Plată Diferență',
      subtitle: 'Completează plata pentru a confirma modificările',
      amount: 'Sumă de plată',
      reason: 'Motiv',
      selectMethod: 'Selectează metoda de plată',
      applePay: 'Apple Pay',
      googlePay: 'Google Pay',
      creditCard: 'Card Bancar',
      cardNumber: 'Număr card',
      cardExpiry: 'Data expirării (LL/AA)',
      cardCVV: 'CVV',
      cardName: 'Nume pe card',
      cancel: 'Anulează',
      pay: 'Plătește',
      processing: 'Se procesează...',
      success: 'Plată Finalizată!',
      successMessage: 'Plata a fost procesată cu succes. Modificările au fost confirmate.',
      continue: 'Continuă',
      securePayment: 'Plată securizată SSL',
    },
    ru: {
      title: 'Оплата Разницы',
      subtitle: 'Завершите оплату для подтверждения изменений',
      amount: 'Сумма к оплате',
      reason: 'Причина',
      selectMethod: 'Выберите способ оплаты',
      applePay: 'Apple Pay',
      googlePay: 'Google Pay',
      creditCard: 'Банковская карта',
      cardNumber: 'Номер карты',
      cardExpiry: 'Срок действия (ММ/ГГ)',
      cardCVV: 'CVV',
      cardName: 'Имя на карте',
      cancel: 'Отмена',
      pay: 'Оплатить',
      processing: 'Обработка...',
      success: 'Оплата Завершена!',
      successMessage: 'Платеж успешно обработан. Изменения подтверждены.',
      continue: 'Продолжить',
      securePayment: 'Защищенный платеж SSL',
    },
    en: {
      title: 'Pay Difference',
      subtitle: 'Complete payment to confirm changes',
      amount: 'Amount to Pay',
      reason: 'Reason',
      selectMethod: 'Select payment method',
      applePay: 'Apple Pay',
      googlePay: 'Google Pay',
      creditCard: 'Credit Card',
      cardNumber: 'Card number',
      cardExpiry: 'Expiry date (MM/YY)',
      cardCVV: 'CVV',
      cardName: 'Name on card',
      cancel: 'Cancel',
      pay: 'Pay',
      processing: 'Processing...',
      success: 'Payment Successful!',
      successMessage: 'Payment processed successfully. Changes have been confirmed.',
      continue: 'Continue',
      securePayment: 'Secure SSL payment',
    },
  };

  const trans = translations[language];

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted.substring(0, 19); // Max 16 digits + 3 spaces
  };

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiry(e.target.value);
    setCardExpiry(formatted);
  };

  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').substring(0, 3);
    setCardCVV(value);
  };

  const handlePayment = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setPaymentSuccess(true);

    // Close and trigger success after showing success message
    setTimeout(() => {
      onSuccess();
      handleClose();
    }, 2000);
  };

  const handleClose = () => {
    setSelectedMethod(null);
    setCardNumber('');
    setCardExpiry('');
    setCardCVV('');
    setCardName('');
    setPaymentSuccess(false);
    setIsProcessing(false);
    onClose();
  };

  const isFormValid = () => {
    if (selectedMethod === 'card') {
      return (
        cardNumber.replace(/\s/g, '').length === 16 &&
        cardExpiry.length === 5 &&
        cardCVV.length === 3 &&
        cardName.trim().length > 0
      );
    }
    return selectedMethod !== null;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto pointer-events-auto"
            >
              {paymentSuccess ? (
                // Success State
                <div className="p-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', duration: 0.5 }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-4" />
                  </motion.div>
                  <h2 className="text-2xl font-bold mb-2">{trans.success}</h2>
                  <p className="text-muted-foreground mb-6">{trans.successMessage}</p>
                  <Button
                    onClick={() => {
                      onSuccess();
                      handleClose();
                    }}
                    className="w-full bg-green-500 hover:bg-green-600"
                  >
                    {trans.continue}
                  </Button>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div className="bg-gradient-to-r from-[#FE5001] to-orange-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
                    <div>
                      <h2 className="text-xl font-bold">{trans.title}</h2>
                      <p className="text-sm text-white/90 mt-0.5">{trans.subtitle}</p>
                    </div>
                    <button
                      onClick={handleClose}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6">
                    {/* Amount Display */}
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border-2 border-[#FE5001]">
                      <div className="text-sm text-muted-foreground mb-1">{trans.amount}</div>
                      <div className="text-3xl font-bold text-[#FE5001]">€{amount}</div>
                      <div className="text-xs text-muted-foreground mt-2">
                        {trans.reason}: {reason}
                      </div>
                    </div>

                    {/* Payment Method Selection */}
                    <div>
                      <h3 className="font-semibold mb-3">{trans.selectMethod}</h3>
                      <div className="space-y-2">
                        {/* Apple Pay (only on Apple devices) */}
                        {isAppleDevice && (
                          <button
                            onClick={() => setSelectedMethod('apple')}
                            className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                              selectedMethod === 'apple'
                                ? 'border-[#FE5001] bg-orange-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xl">
                              
                            </div>
                            <div className="flex-1 text-left">
                              <div className="font-semibold">{trans.applePay}</div>
                              <div className="text-xs text-muted-foreground">
                                {language === 'ro' && 'Plătește cu Apple Pay'}
                                {language === 'ru' && 'Оплата через Apple Pay'}
                                {language === 'en' && 'Pay with Apple Pay'}
                              </div>
                            </div>
                            {selectedMethod === 'apple' && (
                              <CheckCircle2 className="w-5 h-5 text-[#FE5001]" />
                            )}
                          </button>
                        )}

                        {/* Google Pay (only on Android or non-Apple devices) */}
                        {!isAppleDevice && (
                          <button
                            onClick={() => setSelectedMethod('google')}
                            className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                              selectedMethod === 'google'
                                ? 'border-[#FE5001] bg-orange-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="w-12 h-12 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
                              <Smartphone className="w-6 h-6 text-blue-600" />
                            </div>
                            <div className="flex-1 text-left">
                              <div className="font-semibold">{trans.googlePay}</div>
                              <div className="text-xs text-muted-foreground">
                                {language === 'ro' && 'Plătește cu Google Pay'}
                                {language === 'ru' && 'Оплата через Google Pay'}
                                {language === 'en' && 'Pay with Google Pay'}
                              </div>
                            </div>
                            {selectedMethod === 'google' && (
                              <CheckCircle2 className="w-5 h-5 text-[#FE5001]" />
                            )}
                          </button>
                        )}

                        {/* Credit Card */}
                        <button
                          onClick={() => setSelectedMethod('card')}
                          className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                            selectedMethod === 'card'
                              ? 'border-[#FE5001] bg-orange-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
                            <CreditCard className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1 text-left">
                            <div className="font-semibold">{trans.creditCard}</div>
                            <div className="text-xs text-muted-foreground">
                              {language === 'ro' && 'Plătește cu cardul bancar'}
                              {language === 'ru' && 'Оплата банковской картой'}
                              {language === 'en' && 'Pay with credit/debit card'}
                            </div>
                          </div>
                          {selectedMethod === 'card' && (
                            <CheckCircle2 className="w-5 h-5 text-[#FE5001]" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Card Form */}
                    {selectedMethod === 'card' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-4 pt-2"
                      >
                        {/* Card Number */}
                        <div>
                          <label className="block text-sm font-medium mb-2">{trans.cardNumber}</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            placeholder="1234 5678 9012 3456"
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] font-mono"
                          />
                        </div>

                        {/* Card Name */}
                        <div>
                          <label className="block text-sm font-medium mb-2">{trans.cardName}</label>
                          <input
                            type="text"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value.toUpperCase())}
                            placeholder="JOHN DOE"
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] uppercase"
                          />
                        </div>

                        {/* Expiry & CVV */}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">{trans.cardExpiry}</label>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={handleExpiryChange}
                              placeholder="MM/YY"
                              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">{trans.cardCVV}</label>
                            <input
                              type="text"
                              value={cardCVV}
                              onChange={handleCVVChange}
                              placeholder="123"
                              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] font-mono"
                            />
                          </div>
                        </div>

                        {/* Security Badge */}
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                          <span className="text-xs text-green-700 font-medium">{trans.securePayment}</span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="border-t border-border px-6 py-4 flex gap-3">
                    <Button
                      onClick={handleClose}
                      variant="outline"
                      className="flex-1"
                      disabled={isProcessing}
                    >
                      {trans.cancel}
                    </Button>
                    <Button
                      onClick={handlePayment}
                      disabled={!isFormValid() || isProcessing}
                      className="flex-1 bg-[#FE5001] hover:bg-[#E54801] disabled:opacity-50"
                    >
                      {isProcessing ? trans.processing : `${trans.pay} €${amount}`}
                    </Button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
