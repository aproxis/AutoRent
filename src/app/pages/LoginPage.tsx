import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';

export function LoginPage() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login:', { email, password });
    // Here you would integrate with Supabase auth
    // For demo, redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-foreground mb-2 text-center">
            {language === 'ro' && 'Bun venit înapoi'}
            {language === 'ru' && 'Добро пожаловать'}
            {language === 'en' && 'Welcome Back'}
          </h1>
          <p className="text-gray-600 text-center mb-8">
            {language === 'ro' && 'Autentifică-te pentru a continua'}
            {language === 'ru' && 'Войдите, чтобы продолжить'}
            {language === 'en' && 'Sign in to continue'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                    placeholder="exemplu@email.com"
                  />
                </div>
              </div>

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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#FE5001] focus:ring-[#FE5001]" />
                <span className="text-sm text-gray-600">
                  {language === 'ro' && 'Ține-mă minte'}
                  {language === 'ru' && 'Запомнить меня'}
                  {language === 'en' && 'Remember me'}
                </span>
              </label>
              <a href="#" className="text-sm text-[#FE5001] hover:text-[#E54801]">
                {language === 'ro' && 'Ai uitat parola?'}
                {language === 'ru' && 'Забыли пароль?'}
                {language === 'en' && 'Forgot password?'}
              </a>
            </div>

            <Button type="submit" className="w-full bg-[#FE5001] hover:bg-[#E54801] text-white py-6">
              {language === 'ro' && 'Autentificare'}
              {language === 'ru' && 'Войти'}
              {language === 'en' && 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <span className="text-gray-600">
              {language === 'ro' && 'Nu ai cont? '}
              {language === 'ru' && 'Нет аккаунта? '}
              {language === 'en' && "Don't have an account? "}
            </span>
            <Link to="/register" className="text-[#FE5001] hover:text-[#E54801] font-medium">
              {language === 'ro' && 'Înregistrează-te'}
              {language === 'ru' && 'Зарегистрируйтесь'}
              {language === 'en' && 'Sign Up'}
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