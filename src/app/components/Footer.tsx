import { Link } from 'react-router';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import imgRentAutoParkLogo from 'figma:asset/9dc2741c80442a9c10210d581cef155e54689565.png';

export function Footer() {
  const { language } = useLanguage();
  const { user } = useAuth();

  // Hide footer for admin users
  if (user?.role === 'admin') {
    return null;
  }

  const translations = {
    ro: {
      footerDesc: 'Rent AutoPark - Închiriere Auto Moldova',
      quickLinks: 'Linkuri rapide',
      cars: 'Mașini',
      about: 'Despre noi',
      contact: 'Contact',
      contactUs: 'Contactează-ne',
      allRightsReserved: 'Toate drepturile rezervate',
    },
    ru: {
      footerDesc: 'Rent AutoPark - Аренда автомобилей Молдова',
      quickLinks: 'Быстрые ссылки',
      cars: 'Автомобили',
      about: 'О нас',
      contact: 'Контакт',
      contactUs: 'Свяжитесь с нами',
      allRightsReserved: 'Все права защищены',
    },
    en: {
      footerDesc: 'Rent AutoPark - Car Rental Moldova',
      quickLinks: 'Quick Links',
      cars: 'Cars',
      about: 'About Us',
      contact: 'Contact',
      contactUs: 'Contact Us',
      allRightsReserved: 'All rights reserved',
    },
  };

  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center mb-4 group">
              <img 
                src={imgRentAutoParkLogo} 
                alt="Rent AutoPark - Închiriere Auto Moldova" 
                className="h-10 w-auto transform group-hover:scale-105 transition-transform brightness-0 invert" 
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              {translations[language].footerDesc}
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-[#FE5001] rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-[#FE5001] rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links - doar pentru vizitatori nelogați */}
          {!user && (
            <div>
              <h3 className="font-bold mb-4">{translations[language].quickLinks}</h3>
              <ul className="space-y-2">
                {[
                  { path: '/cars', label: translations[language].cars },
                  { path: '/about', label: translations[language].about },
                  { path: '/contact', label: translations[language].contact },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-[#FE5001] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">{translations[language].contactUs}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FE5001] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Chișinău, Republica Moldova<br />
                  Str. Nicolae Testemițanu 29/5
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#FE5001] flex-shrink-0" />
                <a href="tel:+37368001155" className="text-gray-400 hover:text-[#FE5001] transition-colors text-sm">
                  +373 68001155
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#FE5001] flex-shrink-0" />
                <a href="mailto:info@rentautopark.md" className="text-gray-400 hover:text-[#FE5001] transition-colors text-sm">
                  info@rentautopark.md
                </a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="font-bold mb-4">Program</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex justify-between">
                <span>Luni - Vineri:</span>
                <span className="text-white">24/7</span>
              </li>
              <li className="flex justify-between">
                <span>Sâmbătă:</span>
                <span className="text-white">24/7</span>
              </li>
              <li className="flex justify-between">
                <span>Duminică:</span>
                <span className="text-white">24/7</span>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-[#FE5001]/10 rounded-lg border border-[#FE5001]/20">
              <p className="text-xs text-gray-400">
                <span className="text-[#FE5001] font-bold">NON-STOP</span> - Disponibili 24/7
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2026 Rent AutoPark. {translations[language].allRightsReserved}.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy" className="text-gray-400 hover:text-[#FE5001] transition-colors">
              {language === 'ro' ? 'Politica de confidențialitate' : language === 'ru' ? 'Политика конфиденциальности' : 'Privacy Policy'}
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-[#FE5001] transition-colors">
              {language === 'ro' ? 'Termeni și condiții' : language === 'ru' ? 'Условия и положения' : 'Terms and Conditions'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}