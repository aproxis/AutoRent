import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, User, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { Button } from './ui/button';
import imgRentAutoParkLogo from 'figma:asset/9dc2741c80442a9c10210d581cef155e54689565.png';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { favorites } = useFavorites();
  const location = useLocation();

  const languages = [
    { code: 'ro', name: 'RO', flag: '🇲🇩' },
    { code: 'ru', name: 'RU', flag: '🇷🇺' },
    { code: 'en', name: 'EN', flag: '🇬🇧' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img 
              src={imgRentAutoParkLogo} 
              alt="Rent AutoPark - Închiriere Auto Moldova" 
              className="h-9 w-auto transform group-hover:scale-105 transition-transform" 
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { path: '/cars', label: t('cars') },
              { path: '/about', label: t('about') },
              { path: '/contact', label: t('contact') },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-2 transition-colors ${
                  isActive(link.path)
                    ? 'text-[#FE5001]'
                    : 'text-foreground hover:text-[#FE5001]'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FE5001]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}

            {/* User Menu */}
            <Link to="/login">
              <Button variant="ghost" size="sm" className="gap-2">
                <User className="w-4 h-4" />
                {t('login')}
              </Button>
            </Link>

            <Link to="/register">
              <Button size="sm" className="bg-[#FE5001] hover:bg-[#E54801]">
                {t('register')}
              </Button>
            </Link>

            {/* Favorites Button */}
            <Link to="/favorites">
              <Button variant="ghost" size="sm" className="gap-2 relative">
                <Heart className={`w-4 h-4 ${isActive('/favorites') ? 'fill-[#FE5001] text-[#FE5001]' : ''}`} />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FE5001] text-white text-xs rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Button>
            </Link>

            {/* Language Selector - moved to last */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary transition-colors"
              >
                <span>{languages.find((l) => l.code === language)?.flag}</span>
                <span className="font-medium">{languages.find((l) => l.code === language)?.name}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border border-border overflow-hidden"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code as 'ro' | 'ru' | 'en');
                          setIsLangOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary transition-colors ${
                          language === lang.code ? 'bg-secondary' : ''
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-white"
          >
            <div className="container mx-auto px-4 py-4 space-y-4">
              {[
                { path: '/cars', label: t('cars') },
                { path: '/about', label: t('about') },
                { path: '/contact', label: t('contact') },
                { path: '/favorites', label: language === 'ro' ? 'Favorite' : language === 'ru' ? 'Избранное' : 'Favorites', icon: Heart },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block py-2 px-4 rounded-lg transition-colors flex items-center gap-2 ${
                    isActive(link.path)
                      ? 'bg-[#FE5001] text-white'
                      : 'hover:bg-secondary'
                  }`}
                >
                  {link.icon && <link.icon className={`w-4 h-4 ${link.path === '/favorites' && favorites.length > 0 ? 'fill-current' : ''}`} />}
                  {link.label}
                  {link.path === '/favorites' && favorites.length > 0 && (
                    <span className={`ml-auto w-5 h-5 ${isActive(link.path) ? 'bg-white text-[#FE5001]' : 'bg-[#FE5001] text-white'} text-xs rounded-full flex items-center justify-center`}>
                      {favorites.length}
                    </span>
                  )}
                </Link>
              ))}
              
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    {t('login')}
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-[#FE5001] hover:bg-[#E54801]">
                    {t('register')}
                  </Button>
                </Link>
              </div>

              {/* Language Selector Mobile - moved to last */}
              <div className="flex gap-2 py-2 border-t border-border">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as 'ro' | 'ru' | 'en');
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg transition-colors ${
                      language === lang.code
                        ? 'bg-[#FE5001] text-white'
                        : 'bg-secondary'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span className="font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}