import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router';
import { Users, Settings2, Zap, Fuel, Droplet, Leaf, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useBooking } from '../contexts/BookingContext';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';

interface CarCardProps {
  id: string;
  slug: string; // NEW: Add slug prop
  name: string;
  image: string;
  images?: string[];
  price: number;
  transmission: string;
  fuel: string;
  seats: number;
  featured?: boolean;
}

export function CarCard({
  id,
  slug, // NEW: Destructure slug
  name,
  image,
  images = [],
  price,
  transmission,
  fuel,
  seats,
  featured = false,
}: CarCardProps) {
  const { t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openBookingModal } = useBooking();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Use images array if available, otherwise fallback to single image
  const imageList = images.length > 0 ? images : [image];

  // Cycle through images on hover
  useEffect(() => {
    if (isHovering && imageList.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % imageList.length);
      }, 1500); // Change image every 1500ms (mai lent)

      return () => clearInterval(interval);
    } else {
      // Reset to first image when not hovering
      setCurrentImageIndex(0);
    }
  }, [isHovering, imageList.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300"
    >
      {/* Image Container */}
      <div
        className="relative aspect-[4/3] overflow-hidden bg-gray-100"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <button
          onClick={() => toggleFavorite(id)}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite(id) ? 'fill-[#FE5001] text-[#FE5001]' : 'text-gray-600'
            }`}
          />
        </button>

        {/* Image indicator dots */}
        {imageList.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
            {imageList.map((_, index) => (
              <motion.div
                key={index}
                animate={{
                  width: index === currentImageIndex ? 24 : 6,
                  backgroundColor: index === currentImageIndex ? '#FE5001' : 'rgba(255, 255, 255, 0.6)',
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.4, 0, 0.2, 1], // Custom cubic-bezier pentru fluid motion
                }}
                className="h-1.5 rounded-full"
              />
            ))}
          </div>
        )}

        {/* Image with smooth crossfade transition */}
        <div className="absolute inset-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <ImageWithFallback
                src={imageList[currentImageIndex]}
                alt={name}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <div className="mb-3">
          <Link to={`/cars/${slug}`}>
            <h3 className="text-xl font-bold text-foreground hover:text-[#FE5001] transition-colors cursor-pointer">{name}</h3>
          </Link>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-gray-100">
          <div className="flex flex-col items-center gap-1 text-center">
            {transmission === 'manual' ? (
              <Settings2 className="w-5 h-5 text-gray-400" />
            ) : (
              <Zap className="w-5 h-5 text-gray-400" />
            )}
            <span className="text-xs text-gray-600">{t(transmission)}</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            {fuel === 'petrol' ? (
              <Fuel className="w-5 h-5 text-gray-400" />
            ) : fuel === 'diesel' ? (
              <Droplet className="w-5 h-5 text-gray-400" />
            ) : (
              <Leaf className="w-5 h-5 text-gray-400" />
            )}
            <span className="text-xs text-gray-600">{t(fuel)}</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <Users className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-600">{seats} {t('seats')}</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-gray-500">{t('from')}</span>
              <span className="text-2xl font-bold text-foreground">€{price}</span>
              <span className="text-sm text-gray-500">{t('perDay')}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => openBookingModal(id, name, image, price)}
              className="flex-1 bg-[#FE5001] hover:bg-[#E54801] text-white"
            >
              {t('rentNow')}
            </Button>
            <Link to={`/cars/${slug}`} className="flex-1">
              <Button variant="outline" className="w-full border-gray-300 hover:border-[#FE5001] hover:bg-white hover:text-[#FE5001]">
                {t('viewDetails')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}