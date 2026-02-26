import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, UserPlus, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useBooking } from '../contexts/BookingContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';

export function AccountCreationModal() {
  const { language } = useLanguage();
  const { login } = useAuth();
  const { currentBooking, isAccountModalOpen, closeAccountModal, openPaymentModal } = useBooking();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validare parolă
    if (password.length < 6) {
      setError(
        language === 'ro'
          ? 'Parola trebuie să aibă minim 6 caractere'
          : language === 'ru'
          ? 'Пароль должен содержать минимум 6 символов'
          : 'Password must be at least 6 characters'
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        language === 'ro'
          ? 'Parolele nu coincid'
          : language === 'ru'
          ? 'Пароли не совпадают'
          : 'Passwords do not match'
      );
      return;
    }

    // Creează cont cu datele din booking
    if (currentBooking) {
      login({
        id: Date.now().toString(),
        email: currentBooking.email,
        name: currentBooking.fullName,
        phone: currentBooking.phone,
        role: 'user',
      });

      // Închide modal și mergi la plată
      closeAccountModal();
      openPaymentModal();
    }
  };

  const handleContinueWithoutAccount = () => {
    closeAccountModal();
    openPaymentModal();
  };

  if (!isAccountModalOpen || !currentBooking) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAccountModal}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full"
        >
          {/* Close Button */}
          <button
            onClick={closeAccountModal}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          {/* Header */}
          <div className="border-b border-gray-200 p-6">
            <div className="w-16 h-16 bg-[#FE5001]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-8 h-8 text-[#FE5001]" />
            </div>
            <h2 className="text-2xl font-bold text-foreground text-center mb-2">
              {language === 'ro' && 'Creează-ți cont gratuit'}
              {language === 'ru' && 'Создайте бесплатный аккаунт'}
              {language === 'en' && 'Create Free Account'}
            </h2>
            <p className="text-center text-gray-600">
              {language === 'ro' && 'Salvează-ți datele pentru rezervări mai rapide în viitor'}
              {language === 'ru' && 'Сохраните данные для быстрых бронирований в будущем'}
              {language === 'en' && 'Save your details for faster bookings in the future'}
            </p>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-800">
                <strong>
                  {language === 'ro' && 'Datele tale: '}
                  {language === 'ru' && 'Ваши данные: '}
                  {language === 'en' && 'Your details: '}
                </strong>
                {currentBooking.fullName} ({currentBooking.email})
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateAccount} className="space-y-4 mb-6">
              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ro' && 'Setează o parolă'}
                  {language === 'ru' && 'Установите пароль'}
                  {language === 'en' && 'Set a Password'}
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ro' && 'Confirmă parola'}
                  {language === 'ru' && 'Подтвердите пароль'}
                  {language === 'en' && 'Confirm Password'}
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <Button type="submit" className="w-full bg-[#FE5001] hover:bg-[#E54801] text-white py-6">
                {language === 'ro' && 'Creează cont și continuă'}
                {language === 'ru' && 'Создать аккаунт и продолжить'}
                {language === 'en' && 'Create Account & Continue'}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">
                  {language === 'ro' && 'sau'}
                  {language === 'ru' && 'или'}
                  {language === 'en' && 'or'}
                </span>
              </div>
            </div>

            {/* Continue Without Account */}
            <Button
              type="button"
              onClick={handleContinueWithoutAccount}
              variant="outline"
              className="w-full border-gray-300 hover:border-[#FE5001] hover:bg-white hover:text-[#FE5001] py-6"
            >
              {language === 'ro' && 'Continuă fără cont'}
              {language === 'ru' && 'Продолжить без аккаунта'}
              {language === 'en' && 'Continue Without Account'}
            </Button>

            {/* Info Text */}
            <p className="text-xs text-gray-500 text-center mt-4">
              {language === 'ro' &&
                'Creând un cont, ești de acord cu Termenii și Condițiile noastre'}
              {language === 'ru' && 'Создавая аккаунт, вы соглашаетесь с нашими Условиями'}
              {language === 'en' && 'By creating an account, you agree to our Terms & Conditions'}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
