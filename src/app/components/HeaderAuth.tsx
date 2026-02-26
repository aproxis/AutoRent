import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, LogOut, Settings, User, Menu, X, Heart, ShieldCheck, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../contexts/FavoritesContext';
import imgRentAutoParkLogo from 'figma:asset/9dc2741c80442a9c10210d581cef155e54689565.png';

export function HeaderAuth() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const location = useLocation();
  const navigate = useNavigate();

  const languages = [
    { code: 'ro', name: 'RO', flag: '🇲🇩' },
    { code: 'ru', name: 'RU', flag: '🇷🇺' },
    { code: 'en', name: 'EN', flag: '🇬🇧' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    navigate('/');
  };

  const translations = {
    ro: {
      bookings: 'Rezervări',
      cars: 'Automobile',
      favorites: 'Favorite',
      profile: 'Profil',
      settings: 'Setări',
      logout: 'Ieșire',
      verify: 'Verificare',
      verifyBadge: 'Finalizează verificarea',
    },
    ru: {
      bookings: 'Бронирования',
      cars: 'Автомобили',
      favorites: 'Избранное',
      profile: 'Профиль',
      settings: 'Настройки',
      logout: 'Выход',
      verify: 'Верификация',
      verifyBadge: 'Завершите верификацию',
    },
    en: {
      bookings: 'Bookings',
      cars: 'Cars',
      favorites: 'Favorites',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout',
      verify: 'Verification',
      verifyBadge: 'Complete verification',
    },
  };

  const trans = translations[language];

  // Show verification badge if user is not verified
  const showVerificationBadge = user && (!user.verificationStatus || user.verificationStatus === 'unverified' || user.verificationStatus === 'rejected');

  // Admin: No header - sidebar navigation only
  if (user?.role === 'admin') {
    return null;
  }

  // Client Header
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center group">
            <img 
              src={imgRentAutoParkLogo} 
              alt="Rent AutoPark" 
              className="h-9 w-auto transform group-hover:scale-105 transition-transform" 
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-[#FE5001] transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {/* Rezervări */}
            <Link
              to="/dashboard"
              className={`py-2 font-medium transition-colors ${
                isActive('/dashboard')
                  ? 'text-[#FE5001]'
                  : 'text-foreground hover:text-[#FE5001]'
              }`}
            >
              {trans.bookings}
            </Link>

            {/* Automobile */}
            <Link
              to="/cars"
              className={`py-2 font-medium transition-colors ${
                isActive('/cars')
                  ? 'text-[#FE5001]'
                  : 'text-foreground hover:text-[#FE5001]'
              }`}
            >
              {trans.cars}
            </Link>

            {/* Favorites Icon */}
            <Link
              to="/favorites"
              className={`py-2 transition-colors relative ${
                isActive('/favorites')
                  ? 'text-[#FE5001]'
                  : 'text-foreground hover:text-[#FE5001]'
              }`}
              title={trans.favorites}
            >
              <Heart 
                className={`w-6 h-6 ${isActive('/favorites') ? 'fill-[#FE5001]' : ''}`} 
              />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-2 w-5 h-5 bg-[#FE5001] text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 py-2 font-medium text-foreground hover:text-[#FE5001] transition-colors relative"
              >
                {trans.profile}
                {showVerificationBadge && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"
                  />
                )}
                <ChevronDown className={`w-4 h-4 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-border overflow-hidden"
                  >
                    {/* Verification Badge */}
                    {showVerificationBadge && (
                      <Link
                        to="/verification"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 bg-amber-50 hover:bg-amber-100 transition-colors border-b border-border relative overflow-hidden"
                      >
                        <div className="relative z-10 flex items-center gap-3">
                          <div className="p-2 bg-amber-500 rounded-lg">
                            <AlertCircle className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-amber-900 text-sm">{trans.verifyBadge}</div>
                            <div className="text-xs text-amber-700">{trans.verify}</div>
                          </div>
                        </div>
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-amber-100 to-transparent opacity-50"
                          animate={{
                            x: ['-100%', '100%'],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        />
                      </Link>
                    )}

                    {/* Settings */}
                    <Link
                      to="/profile"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-secondary transition-colors border-b border-border"
                    >
                      <Settings className="w-5 h-5 text-[#FE5001]" />
                      <span className="font-medium">{trans.settings}</span>
                    </Link>

                    {/* Languages */}
                    <div className="px-4 py-3 border-b border-border">
                      <div className="grid grid-cols-3 gap-2">
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setLanguage(lang.code as 'ro' | 'ru' | 'en');
                            }}
                            className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                              language === lang.code 
                                ? 'bg-[#FE5001] text-white' 
                                : 'bg-secondary hover:bg-secondary/80'
                            }`}
                          >
                            <span className="text-xl">{lang.flag}</span>
                            <span className="text-xs font-medium">{lang.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Logout */}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary transition-colors text-destructive"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="font-medium">{trans.logout}</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border overflow-hidden"
            >
              <nav className="py-4 space-y-2">
                {/* Verification Badge for Mobile */}
                {showVerificationBadge && (
                  <Link
                    to="/verification"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="mx-4 mb-3 flex items-center gap-3 px-4 py-3 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors relative overflow-hidden"
                  >
                    <div className="relative z-10 flex items-center gap-3">
                      <div className="p-2 bg-amber-500 rounded-lg flex-shrink-0">
                        <AlertCircle className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-amber-900 text-sm">{trans.verifyBadge}</div>
                        <div className="text-xs text-amber-700">{trans.verify}</div>
                      </div>
                    </div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-amber-100 to-transparent opacity-50"
                      animate={{
                        x: ['-100%', '100%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  </Link>
                )}

                {/* Dashboard */}
                <Link
                  to="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                    isActive('/dashboard')
                      ? 'bg-[#FE5001]/10 text-[#FE5001]'
                      : 'text-foreground hover:bg-secondary'
                  }`}
                >
                  {trans.bookings}
                </Link>

                {/* Cars */}
                <Link
                  to="/cars"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                    isActive('/cars')
                      ? 'bg-[#FE5001]/10 text-[#FE5001]'
                      : 'text-foreground hover:bg-secondary'
                  }`}
                >
                  {trans.cars}
                </Link>

                {/* Favorites */}
                <Link
                  to="/favorites"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors relative ${
                    isActive('/favorites')
                      ? 'bg-[#FE5001]/10 text-[#FE5001]'
                      : 'text-foreground hover:bg-secondary'
                  }`}
                >
                  <div className="relative">
                    <Heart className={`w-5 h-5 ${isActive('/favorites') ? 'fill-[#FE5001] text-[#FE5001]' : 'text-[#FE5001]'}`} />
                    {favorites.length > 0 && (
                      <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#FE5001] text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                        {favorites.length}
                      </span>
                    )}
                  </div>
                  <span>{trans.favorites}</span>
                </Link>

                {/* Settings */}
                <Link
                  to="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  <Settings className="w-5 h-5 text-[#FE5001]" />
                  <span>{trans.settings}</span>
                </Link>

                {/* Languages */}
                <div className="px-4 py-3">
                  <div className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                    {language === 'ro' ? 'Limbă' : language === 'ru' ? 'Язык' : 'Language'}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code as 'ro' | 'ru' | 'en');
                        }}
                        className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                          language === lang.code 
                            ? 'bg-[#FE5001] text-white' 
                            : 'bg-secondary hover:bg-secondary/80'
                        }`}
                      >
                        <span className="text-xl">{lang.flag}</span>
                        <span className="text-xs font-medium">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* User Info & Logout */}
                <div className="px-4 pt-2 border-t border-border mt-2">
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      {user?.profilePhoto ? (
                        <img
                          src={user.profilePhoto}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover border-2 border-[#FE5001]/20"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#FE5001]/10 flex items-center justify-center">
                          <User className="w-5 h-5 text-[#FE5001]" />
                        </div>
                      )}
                      <div>
                        <div className="font-medium text-foreground">{user?.name}</div>
                        <div className="text-xs text-muted-foreground">{user?.email}</div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-secondary transition-colors text-destructive font-medium"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>{trans.logout}</span>
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}