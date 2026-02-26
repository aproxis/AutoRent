import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';

export function RegisterPage() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert(
        language === 'ro'
          ? 'Parolele nu se potrivesc'
          : language === 'ru'
          ? 'Пароли не совпадают'
          : 'Passwords do not match'
      );
      return;
    }
    console.log('Register:', formData);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-foreground mb-2 text-center">
            {language === 'ro' && 'Creează cont'}
            {language === 'ru' && 'Создать аккаунт'}
            {language === 'en' && 'Create Account'}
          </h1>
          <p className="text-gray-600 text-center mb-8">
            {language === 'ro' && 'Înregistrează-te pentru a începe'}
            {language === 'ru' && 'Зарегистрируйтесь, чтобы начать'}
            {language === 'en' && 'Sign up to get started'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ro' && 'Nume'}
                  {language === 'ru' && 'Фамилия'}
                  {language === 'en' && 'Last Name'}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                    placeholder={language === 'ro' ? 'Popescu' : language === 'ru' ? 'Попов' : 'Doe'}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ro' && 'Prenume'}
                  {language === 'ru' && 'Имя'}
                  {language === 'en' && 'First Name'}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                    placeholder={language === 'ro' ? 'Ion' : language === 'ru' ? 'Иван' : 'John'}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                    placeholder="exemplu@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ro' && 'Telefon'}
                  {language === 'ru' && 'Телефон'}
                  {language === 'en' && 'Phone'}
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                    placeholder="+373 68001155"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ro' && 'Parolă'}
                  {language === 'ru' && 'Пароль'}
                  {language === 'en' && 'Password'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ro' && 'Confirmă parola'}
                  {language === 'ru' && 'Подтвердите пароль'}
                  {language === 'en' && 'Confirm Password'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                    className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full bg-[#FE5001] hover:bg-[#E54801] text-white py-6">
              {language === 'ro' && 'Înregistrare'}
              {language === 'ru' && 'Зарегистрироваться'}
              {language === 'en' && 'Sign Up'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <span className="text-gray-600">
              {language === 'ro' && 'Ai deja cont? '}
              {language === 'ru' && 'Уже есть аккаунт? '}
              {language === 'en' && 'Already have an account? '}
            </span>
            <Link to="/login" className="text-[#FE5001] hover:text-[#E54801] font-medium">
              {language === 'ro' && 'Autentifică-te'}
              {language === 'ru' && 'Войти'}
              {language === 'en' && 'Sign In'}
            </Link>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          {language === 'ro' && 'Continuând, ești de acord cu '}
          {language === 'ru' && 'Продолжая, вы соглашаетесь с '}
          {language === 'en' && 'By continuing, you agree to '}
          <Link to="/terms" className="text-[#FE5001] hover:text-[#E54801]">
            {language === 'ro' && 'Termenii și Condițiile'}
            {language === 'ru' && 'Условиями и положениями'}
            {language === 'en' && 'Terms & Conditions'}
          </Link>
        </p>
      </motion.div>
    </div>
  );
}