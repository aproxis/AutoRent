import { motion } from 'motion/react';
import { Heart, Settings2, Zap, Fuel, Droplet, Leaf, Users, Calendar } from 'lucide-react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CarListItemProps {
  id: number;
  slug: string; // NEW: Add slug prop
  name: string;
  brand: string;
  image: string;
  price: number;
  category: string;
  transmission: string;
  fuel: string;
  seats: number;
  year: number;
  features?: string[];
}

export function CarListItem({
  id,
  slug, // NEW: Destructure slug
  name,
  brand,
  image,
  price,
  category,
  transmission,
  fuel,
  seats,
  year,
  features = []
}: CarListItemProps) {
  const { language, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(id);

  const categoryNames = {
    economy: { ro: 'Economic', ru: 'Эконом', en: 'Economy' },
    comfort: { ro: 'Confort', ru: 'Комфорт', en: 'Comfort' },
    premium: { ro: 'Premium', ru: 'Премиум', en: 'Premium' },
    luxury: { ro: 'Lux', ru: 'Люкс', en: 'Luxury' },
    suv: { ro: 'SUV', ru: 'Внедорожник', en: 'SUV' },
    minivan: { ro: 'Minivan', ru: 'Минивэн', en: 'Minivan' }
  };

  const transmissionNames = {
    automatic: { ro: 'Automată', ru: 'Автоматическая', en: 'Automatic' },
    manual: { ro: 'Manuală', ru: 'Механическая', en: 'Manual' }
  };

  const fuelNames = {
    petrol: { ro: 'Benzină', ru: 'Бензин', en: 'Petrol' },
    diesel: { ro: 'Diesel', ru: 'Дизель', en: 'Diesel' },
    hybrid: { ro: 'Hibrid', ru: 'Гибрид', en: 'Hybrid' },
    electric: { ro: 'Electric', ru: 'Электро', en: 'Electric' }
  };

  return (
    <motion.div
      className="bg-white rounded-xl overflow-hidden border border-gray-100 transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row gap-4 p-4">
        {/* Image Section - Compact */}
        <div className="relative w-full sm:w-56 h-48 sm:h-56 flex-shrink-0 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
          
          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(id);
            }}
            className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all z-10"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                favorite ? 'fill-[#FE5001] text-[#FE5001]' : 'text-gray-600'
              }`}
            />
          </button>
        </div>

        {/* Content Section - Full Width */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Title */}
          <Link to={`/cars/${slug}`}>
            <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-[#FE5001] transition-colors cursor-pointer">
              {name}
            </h3>
          </Link>

          {/* Specs with Icons */}
          <div className="flex flex-wrap gap-4 mb-4 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-1.5 text-sm text-gray-600">
              {transmission === 'manual' ? (
                <Settings2 className="w-4 h-4 text-gray-400" />
              ) : (
                <Zap className="w-4 h-4 text-gray-400" />
              )}
              <span>{transmissionNames[transmission as keyof typeof transmissionNames]?.[language] || transmission}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-600">
              {fuel === 'petrol' ? (
                <Fuel className="w-4 h-4 text-gray-400" />
              ) : fuel === 'diesel' ? (
                <Droplet className="w-4 h-4 text-gray-400" />
              ) : (
                <Leaf className="w-4 h-4 text-gray-400" />
              )}
              <span>{fuelNames[fuel as keyof typeof fuelNames]?.[language] || fuel}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-600">
              <Users className="w-4 h-4 text-gray-400" />
              <span>{seats} {language === 'ro' ? 'locuri' : language === 'ru' ? 'мест' : 'seats'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-600">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{year}</span>
            </div>
          </div>

          {/* Features - Extended Horizontally */}
          {features.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {features.map((feature, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-lg"
                >
                  {feature}
                </span>
              ))}
            </div>
          )}

          {/* Price & Buttons - Horizontal */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-auto pt-3 border-t border-gray-100">
            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-gray-500">{t('from')}</span>
              <span className="text-2xl font-bold text-foreground">€{price}</span>
              <span className="text-sm text-gray-500">{t('perDay')}</span>
            </div>

            {/* Buttons */}
            <div className="flex gap-2 w-full sm:w-auto">
              <Link to={`/cars/${id}`} className="flex-1 sm:flex-none">
                <Button className="w-full sm:w-auto bg-[#FE5001] hover:bg-[#E54801] text-white text-sm py-2.5 px-6">
                  {t('rentNow')}
                </Button>
              </Link>
              <Link to={`/cars/${id}`} className="flex-1 sm:flex-none">
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 hover:border-[#FE5001] hover:bg-white hover:text-[#FE5001] text-sm py-2.5 px-6">
                  {t('viewDetails')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}