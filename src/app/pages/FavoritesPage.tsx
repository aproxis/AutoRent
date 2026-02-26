import { motion } from 'motion/react';
import { Heart, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useCars } from '../contexts/CarsContext';
import { CarCard } from '../components/CarCard';
import { Button } from '../components/ui/button';
import { Link } from 'react-router';

export function FavoritesPage() {
  const { language } = useLanguage();
  const { favorites } = useFavorites();
  const { cars } = useCars();

  const favoriteCars = cars.filter((car) => favorites.includes(car.id));

  const content = {
    ro: {
      title: 'Favorite',
      subtitle: 'Mașinile tale preferate',
      emptyTitle: 'Nu ai favorite încă',
      emptyDescription: 'Adaugă mașini la favorite pentru a le găsi mai ușor aici',
      browseButton: 'Descoperă Automobile',
      count: (count: number) => `${count} ${count === 1 ? 'mașină' : 'mașini'} favorite`,
    },
    ru: {
      title: 'Избранное',
      subtitle: 'Ваши любимые автомобили',
      emptyTitle: 'У вас пока нет избранных',
      emptyDescription: 'Добавьте автомобили в избранное, чтобы легко находить их здесь',
      browseButton: 'Просмотреть Автомобили',
      count: (count: number) => `${count} ${count === 1 ? 'автомобиль' : count < 5 ? 'автомобиля' : 'автомобилей'} в избранном`,
    },
    en: {
      title: 'Favorites',
      subtitle: 'Your favorite cars',
      emptyTitle: 'No favorites yet',
      emptyDescription: 'Add cars to favorites to find them easily here',
      browseButton: 'Browse Cars',
      count: (count: number) => `${count} favorite ${count === 1 ? 'car' : 'cars'}`,
    },
  };

  const currentContent = content[language];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FE5001] to-[#E54801] py-16 sm:py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Heart className="w-16 h-16 md:w-20 md:h-20 text-white mx-auto mb-6 fill-white" />
            <h1 className="font-bold text-[32px] sm:text-[36px] md:text-[40px] lg:text-[48px] text-white mb-4">
              {currentContent.title}
            </h1>
            <p className="text-white text-[16px] md:text-[18px] lg:text-[20px] max-w-3xl mx-auto opacity-90">
              {currentContent.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
          
          {favoriteCars.length > 0 ? (
            <>
              {/* Count */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <p className="text-[16px] md:text-[18px] text-gray-600">
                  {currentContent.count(favoriteCars.length)}
                </p>
              </motion.div>

              {/* Cars Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {favoriteCars.map((car, index) => {
                  // Map CarsContext format to CarCard props format
                  const carProps = {
                    ...car,
                    image: car.imageUrls?.[0] || '',
                    images: car.imageUrls || [],
                    price: car.pricePerDay,
                  };
                  return (
                    <motion.div
                      key={car.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <CarCard {...carProps} />
                    </motion.div>
                  );
                })}
              </motion.div>
            </>
          ) : (
            /* Empty State */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20 max-w-2xl mx-auto"
            >
              <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <Heart className="w-16 h-16 text-gray-400" />
              </div>
              
              <h2 className="font-bold text-[28px] md:text-[32px] text-[#222] mb-4">
                {currentContent.emptyTitle}
              </h2>
              
              <p className="text-[16px] md:text-[18px] text-gray-600 mb-8">
                {currentContent.emptyDescription}
              </p>
              
              <Link to="/cars">
                <Button className="bg-[#FE5001] hover:bg-[#E54801] text-white px-8 py-6 text-[16px] gap-2 group">
                  {currentContent.browseButton}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          )}

        </div>
      </section>
    </div>
  );
}