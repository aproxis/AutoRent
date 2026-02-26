import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { User, Lock, Mail, Phone, UserPlus, CheckCircle, Heart, Bell, Eye, EyeOff, Clock, Zap, Gift } from 'lucide-react';
import { DatePicker } from './DatePicker';

interface GuestBookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onContinue: (data: GuestBookingData) => void;
}

export interface GuestBookingData {
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  createAccount: boolean;
  password?: string;
}

export function GuestBookingDialog({ open, onOpenChange, onContinue }: GuestBookingDialogProps) {
  const { language } = useLanguage();
  const { login } = useAuth();
  const [createAccount, setCreateAccount] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data: GuestBookingData = {
      name,
      email,
      phone,
      birthDate,
      createAccount,
      password: createAccount ? password : undefined,
    };

    // Dacă creează cont, îl logăm automat
    if (createAccount) {
      login({
        id: Date.now().toString(),
        email,
        name,
        phone,
        role: 'user',
      });
    }

    onContinue(data);
  };

  const isFormValid = () => {
    const baseValid = name && email && phone && birthDate;
    if (createAccount) {
      return baseValid && password && password.length >= 6 && password === confirmPassword;
    }
    return baseValid;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-[22px] sm:text-[24px] font-bold text-[#222]">
            {language === 'ro' && 'Completează datele pentru rezervare'}
            {language === 'ru' && 'Заполните данные для бронирования'}
            {language === 'en' && 'Complete your booking details'}
          </DialogTitle>
        </DialogHeader>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: Nume & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nume Complet */}
            <div>
              <label className="block text-[14px] font-semibold text-[#222] mb-2">
                {language === 'ro' && 'Nume Complet'}
                {language === 'ru' && 'Полное имя'}
                {language === 'en' && 'Full Name'}
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    language === 'ro'
                      ? 'Ex: Ion Popescu'
                      : language === 'ru'
                      ? 'Пр: Иван Попеску'
                      : 'Ex: John Doe'
                  }
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent text-[15px]"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-[14px] font-semibold text-[#222] mb-2">
                {language === 'ro' && 'Email'}
                {language === 'ru' && 'Электронная почта'}
                {language === 'en' && 'Email'}
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemplu@email.com"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent text-[15px]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Row 2: Telefon & Data Nașterii */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Telefon */}
            <div>
              <label className="block text-[14px] font-semibold text-[#222] mb-2">
                {language === 'ro' && 'Telefon'}
                {language === 'ru' && 'Телефон'}
                {language === 'en' && 'Phone'}
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+373 69 123 456"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent text-[15px]"
                  required
                />
              </div>
            </div>

            {/* Data Nașterii */}
            <div>
              <label className="block text-[14px] font-semibold text-[#222] mb-2">
                {language === 'ro' && 'Data Nașterii'}
                {language === 'ru' && 'Дата рождения'}
                {language === 'en' && 'Date of Birth'}
                <span className="text-red-500 ml-1">*</span>
              </label>
              <DatePicker
                value={birthDate}
                onChange={setBirthDate}
                language={language}
                maxDate="2008-12-31"
              />
            </div>
          </div>

          {/* Create Account Toggle */}
          <div className="border-t border-gray-200 pt-6 mt-6">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={createAccount}
                onChange={(e) => setCreateAccount(e.target.checked)}
                className="w-5 h-5 mt-0.5 text-[#FE5001] border-gray-300 rounded focus:ring-2 focus:ring-[#FE5001] cursor-pointer"
              />
              <div className="flex-1">
                <span className="text-[15px] font-semibold text-[#222] group-hover:text-[#FE5001] transition-colors">
                  {language === 'ro' && 'Creează cont cu aceste date'}
                  {language === 'ru' && 'Создать аккаунт с этими данными'}
                  {language === 'en' && 'Create account with these details'}
                </span>
                <p className="text-[13px] text-gray-500 mt-1">
                  {language === 'ro' && 'Salvează datele și urmărește rezervările tale'}
                  {language === 'ru' && 'Сохраните данные и отслеживайте бронирования'}
                  {language === 'en' && 'Save your details and track your bookings'}
                </p>
              </div>
            </label>

            {/* Password Field & Benefits - Side by Side when checkbox is checked */}
            {createAccount && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Password Fields */}
                <div className="space-y-4">
                  {/* Password */}
                  <div>
                    <label className="block text-[14px] font-semibold text-[#222] mb-2">
                      {language === 'ro' && 'Parolă'}
                      {language === 'ru' && 'Пароль'}
                      {language === 'en' && 'Password'}
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={
                          language === 'ro'
                            ? 'Minim 6 caractere'
                            : language === 'ru'
                            ? 'Минимум 6 символов'
                            : 'Minimum 6 characters'
                        }
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent text-[15px]"
                        minLength={6}
                        required
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-[14px] font-semibold text-[#222] mb-2">
                      {language === 'ro' && 'Confirmă Parola'}
                      {language === 'ru' && 'Подтвердите пароль'}
                      {language === 'en' && 'Confirm Password'}
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={
                          language === 'ro'
                            ? 'Repetă parola'
                            : language === 'ru'
                            ? 'Повторите пароль'
                            : 'Repeat password'
                        }
                        className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent text-[15px] ${
                          confirmPassword && password !== confirmPassword
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                        minLength={6}
                        required
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {confirmPassword && password !== confirmPassword && (
                      <p className="text-[12px] text-red-500 mt-1.5">
                        {language === 'ro' && 'Parolele nu se potrivesc'}
                        {language === 'ru' && 'Пароли не совпадают'}
                        {language === 'en' && 'Passwords do not match'}
                      </p>
                    )}
                    {confirmPassword && password === confirmPassword && (
                      <p className="text-[12px] text-green-600 mt-1.5 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        {language === 'ro' && 'Parolele se potrivesc'}
                        {language === 'ru' && 'Пароли совпадают'}
                        {language === 'en' && 'Passwords match'}
                      </p>
                    )}
                  </div>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-r from-[#FE5001]/10 to-[#FE5001]/5 border border-[#FE5001]/20 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#FE5001] rounded-full flex items-center justify-center flex-shrink-0">
                      <UserPlus className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#222] text-[14px] mb-2">
                        {language === 'ro' && 'Avantaje cont:'}
                        {language === 'ru' && 'Преимущества аккаунта:'}
                        {language === 'en' && 'Account Benefits:'}
                      </p>
                      <ul className="space-y-1.5 text-[13px] text-gray-700">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-[#FE5001] flex-shrink-0" />
                          <span>
                            {language === 'ro' && 'Urmărește rezervările în timp real'}
                            {language === 'ru' && 'Отслеживайте бронирования в реальном времени'}
                            {language === 'en' && 'Track bookings in real-time'}
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Heart className="w-4 h-4 text-[#FE5001] flex-shrink-0" />
                          <span>
                            {language === 'ro' && 'Salvează mașinile favorite'}
                            {language === 'ru' && 'Сохраняйте любимые автомобили'}
                            {language === 'en' && 'Save favorite cars'}
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Bell className="w-4 h-4 text-[#FE5001] flex-shrink-0" />
                          <span>
                            {language === 'ro' && 'Primește oferte exclusive'}
                            {language === 'ru' && 'Получайте эксклюзивные предложения'}
                            {language === 'en' && 'Receive exclusive offers'}
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#FE5001] flex-shrink-0" />
                          <span>
                            {language === 'ro' && 'Istoric complet închirieri'}
                            {language === 'ru' && 'Полная история аренд'}
                            {language === 'en' && 'Complete rental history'}
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-[#FE5001] flex-shrink-0" />
                          <span>
                            {language === 'ro' && 'Rezervări rapide (date salvate)'}
                            {language === 'ru' && 'Быстрые бронирования (сохранённые данные)'}
                            {language === 'en' && 'Quick bookings (saved details)'}
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Gift className="w-4 h-4 text-[#FE5001] flex-shrink-0" />
                          <span>
                            {language === 'ro' && 'Program loialitate și reduceri'}
                            {language === 'ru' && 'Программа лояльности и скидки'}
                            {language === 'en' && 'Loyalty program & discounts'}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!isFormValid()}
            className="w-full bg-[#FE5001] hover:bg-[#E54801] text-white h-[50px] text-[16px] font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createAccount ? (
              <>
                {language === 'ro' && 'Creează Cont și Rezervă'}
                {language === 'ru' && 'Создать и Забронировать'}
                {language === 'en' && 'Create Account & Book'}
              </>
            ) : (
              <>
                {language === 'ro' && 'Confirmă Rezervarea'}
                {language === 'ru' && 'Подтвердить Бронирование'}
                {language === 'en' && 'Confirm Booking'}
              </>
            )}
          </Button>

          {/* Privacy Notice */}
          <p className="text-[11px] text-gray-500 text-center leading-relaxed">
            {language === 'ro' && (
              <>
                Prin continuare, accepți{' '}
                <button
                  type="button"
                  onClick={() => window.open('/terms', '_blank')}
                  className="text-[11px] text-[#FE5001] hover:text-[#E54801] font-bold transition-colors"
                >
                  Termenii și Condițiile
                </button>{' '}
                și{' '}
                <button
                  type="button"
                  onClick={() => window.open('/privacy', '_blank')}
                  className="text-[11px] text-[#FE5001] hover:text-[#E54801] font-bold transition-colors"
                >
                  Politica de Confidențialitate
                </button>{' '}
                a Rent AutoPark.
              </>
            )}
            {language === 'ru' && (
              <>
                Продолжая, вы принимаете{' '}
                <button
                  type="button"
                  onClick={() => window.open('/terms', '_blank')}
                  className="text-[11px] text-[#FE5001] hover:text-[#E54801] font-bold transition-colors"
                >
                  Условия использования
                </button>{' '}
                и{' '}
                <button
                  type="button"
                  onClick={() => window.open('/privacy', '_blank')}
                  className="text-[11px] text-[#FE5001] hover:text-[#E54801] font-bold transition-colors"
                >
                  Политику конфиденциальности
                </button>{' '}
                Rent AutoPark.
              </>
            )}
            {language === 'en' && (
              <>
                By continuing, you accept the{' '}
                <button
                  type="button"
                  onClick={() => window.open('/terms', '_blank')}
                  className="text-[11px] text-[#FE5001] hover:text-[#E54801] font-bold transition-colors"
                >
                  Terms & Conditions
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => window.open('/privacy', '_blank')}
                  className="text-[11px] text-[#FE5001] hover:text-[#E54801] font-bold transition-colors"
                >
                  Privacy Policy
                </button>{' '}
                of Rent AutoPark.
              </>
            )}
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}