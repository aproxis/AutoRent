import { Link } from 'react-router';
import { Facebook, Instagram, Youtube, Twitter, CheckCircle, Shield, Clock, MapPin, Car, CreditCard, Key, RotateCcw, MousePointerClick, CalendarCheck, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCars } from '../contexts/CarsContext';
import { Button } from '../components/ui/button';
import { CarCard } from '../components/CarCard';
import { useState, useRef } from 'react';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { FAQSection } from '../components/FAQSection';
import { AdditionalServices } from '../components/AdditionalServices';
import { RentalConditions } from '../components/RentalConditions';
import { CallNowButton } from '../components/CallNowButton';
import Slider from 'react-slick';
import { motion } from 'motion/react';

// Import Figma Assets
import imgImage from 'figma:asset/9dda6c91bfb0120e9b03478be857b2853b11d1d8.png';
import imgAMan from 'figma:asset/e374970238b72a280bc0b32f12c4f1a69ed3ad6e.png';
import imgAWoman from 'figma:asset/18737ebc45ebd6f803ef6bcd4f475c4d23b21f7a.png';
import imgAMan1 from 'figma:asset/12de91650fb13620f5c74717484f36c7c697da3d.png';
import imgPhoto from 'figma:asset/db29212837496472b7a9bfb8dc7b1c03f357cb19.png';
import imgPhoto1 from 'figma:asset/32271b1393a715c681633f14bb02580033f606bf.png';
import imgPhoto2 from 'figma:asset/047f7ee8e422a87a7dc7712275913670a63a8b12.png';
import imgPhoto3 from 'figma:asset/96f916a170b06185f0cf4b6c78ab65cfb9c737bd.png';
import imgPhoto4 from 'figma:asset/1715b889824bcd631c08a497ce5b989a542b077e.png';
import imgPhoto5 from 'figma:asset/5a47ee98c752b8a673e0b63593c1de245f0cd3ae.png';
import imgImage1 from 'figma:asset/260309ff4d9b7ce502f67025f1bf0764fcc213b1.png';
import imgVolkswagenBlack from 'figma:asset/3bdd72e71b2c446198b27a0b3e6335fe73cfdb8f.png';
import img7JJn4J1VoTAxAPmp7OTqb24JnG4Png from 'figma:asset/3465983bd25aaff34d1669aea9ab027eb1c102bc.png';
import imgSectionDesktop from 'figma:asset/3364aa42e8c9a706dc3e8f3ed2b4719ec82daae5.png';
import imgJaguarBackground from 'figma:asset/6dcd5579316917c8ab83bfbdef34305e9b2e1804.png';
import imgJeepRenegade from 'figma:asset/614db8ed33a799a93b9930d986569b292b69390e.png';
import imgRenaultLogo from 'figma:asset/95f592034f1e70ef86e94a3739c7b1acd90ebb1e.png';
import imgSuzukiLogo from 'figma:asset/a688c4597426a746010a99cdf23d7afd23e4f0c5.png';
import imgToyotaLogo from 'figma:asset/e311ddfc1b6486221d0dc3059c08333a0ca333cd.png';
import imgDaciaLogo from 'figma:asset/1f3ee4fdd7f2ede28f0dd314064aa221c1d0c189.png';
import imgPeugeotLogo from 'figma:asset/62139ee6cf43eae2bc6f6b7b8651f080b26d4654.png';
import imgVolkswagenLogo from 'figma:asset/6bb608b38e57a847662340329496b7312f5becfe.png';
import imgJeepLogo from 'figma:asset/863c667ff28511cbccb0265e6f4e19157f533b2b.png';
import imgKiaLogo from 'figma:asset/0012ff0f6befee5bc38722076a6217fa7463f15b.png';
import imgHeroBackground from 'figma:asset/bcca7cf6fb96a923d59887cdcb9096d8492dda57.png';
import ClipPathGroup from '../../imports/ClipPathGroup';

export function HomePage() {
  const { language } = useLanguage();
  const { cars } = useCars();
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<any>(null);

  // Folosim primele 6 mașini FEATURED din CarsContext (sincronizat cu admin)
  const featuredCars = cars.filter(car => car.featured).slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background Image - FULLY RESPONSIVE */}
      <section className="relative overflow-hidden bg-white min-h-[365px] sm:min-h-[385px] md:min-h-[425px] lg:min-h-[465px]">
        {/* Background Image - Full Section without rotation */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src={imgHeroBackground}
            alt="Mountain road"
            className="w-full h-full object-cover"
            style={{
              objectPosition: '70% 75%',
            }}
          />
          {/* Dark Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
        </div>

        {/* Main Container - Responsive */}
        <div className="max-w-[1440px] relative mx-auto z-10 h-full">
          <div className="flex flex-col items-center justify-center h-full">
            <div className="flex flex-col items-center justify-center py-[20px] sm:py-[25px] md:py-[30px] lg:py-[35px] px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px] relative w-full">
              {/* Content - Responsive Layout */}
              <div className="flex flex-col lg:flex-row items-start justify-between relative w-full gap-6 sm:gap-8 lg:gap-4 xl:gap-0">
                
                {/* LEFT COLUMN - Responsive */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="flex flex-col gap-[16px] sm:gap-[18px] md:gap-[20px] lg:gap-[24px] items-start w-full lg:max-w-[500px] xl:max-w-[600px] order-1"
                >
                  {/* Title Section */}
                  <div className="w-full space-y-3 sm:space-y-4 md:space-y-5">
                    {/* Main Heading - Responsive Natural Wrapping */}
                    <h1 className="font-bold leading-[1.15] text-white text-[24px] sm:text-[32px] md:text-[42px] lg:text-[54px] xl:text-[62px] drop-shadow-lg">
                      {language === 'ro' && 'Rezervare rapidă, livrare și suport 24/7'}
                      {language === 'ru' && 'Быстрое бронирование, доставка и поддержка 24/7'}
                      {language === 'en' && 'Fast booking, delivery and 24/7 support'}
                    </h1>

                    {/* Description - Simplified */}
                    <p className="font-normal leading-[1.5] text-white/95 text-[14px] sm:text-[15px] md:text-[16px] lg:text-[17px] max-w-[500px] lg:max-w-full drop-shadow">
                      {language === 'ro' && 'Servicii profesionale de închirieri auto pentru nevoi personale sau afaceri. Optăm pentru confort, siguranță și experiență fără griji la volan.'}
                      {language === 'ru' && 'Профессиональные услуги аренды автомобилей для личных нужд или бизнеса. Выбираем комфорт, безопасность и беззаботное вождение.'}
                      {language === 'en' && 'Professional car rental services for personal or business needs. We choose comfort, safety and a stress-free driving experience.'}
                    </p>

                    {/* CTA Button - Responsive */}
                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                      <Link to="/cars">
                        <Button className="bg-[#FE5001] hover:bg-[#E54801] h-[44px] sm:h-[46px] md:h-[48px] w-full sm:w-auto sm:min-w-[150px] px-[28px] sm:px-[32px] text-[15px] sm:text-[15px] md:text-[16px] font-semibold">
                          {language === 'ro' && 'Alege mașina'}
                          {language === 'ru' && 'Выбрать авто'}
                          {language === 'en' && 'Choose a car'}
                        </Button>
                      </Link>
                      <CallNowButton />
                    </div>

                    {/* Stats - Client Avatars + Text */}
                    <div className="flex flex-col items-start justify-center w-full space-y-2 mt-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex items-start -space-x-6 sm:-space-x-7">
                          {[
                            imgAMan, 
                            imgAWoman, 
                            imgAMan1,
                            'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlcnNvbiUyMGhlYWRzaG90fGVufDF8fHx8MTc2NzA4OTU3OXww&ixlib=rb-4.1.0&q=80&w=1080',
                            'https://images.unsplash.com/photo-1623594675959-02360202d4d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NzA1NzYxMHww&ixlib=rb-4.1.0&q=80&w=1080',
                            'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjcxMTE4MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
                            'https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfHx8fDE3NjcxNDE1NjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
                            'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwaGVhZHNob3R8ZW58MXx8fHwxNjczNTQzMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
                            'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjczNTI0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
                            'https://images.unsplash.com/photo-1753161025156-7d41a911ca17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjczNTQzMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
                          ].map((img, i) => (
                            <div key={i} className="relative rounded-full size-[36px] sm:size-[40px] md:size-[44px] lg:size-[48px] border-2 border-white shadow-lg">
                              <img alt="Client" className="size-full object-cover rounded-full" src={img} />
                            </div>
                          ))}
                        </div>
                        <p className="font-semibold text-white text-[16px] sm:text-[17px] md:text-[18px] lg:text-[19px] drop-shadow">
                          {language === 'ro' ? '1000+ Clienți' : language === 'ru' ? '1000+ Клиентов' : '1000+ People'}
                        </p>
                      </div>
                      <p className="font-normal leading-[1.4] text-white/95 text-[12px] sm:text-[13px] drop-shadow">
                        {language === 'ro' && 'au ales să închirieze automobile de la Rent AutoPark'}
                        {language === 'ru' && 'выбрали арендовать автомобили в Rent AutoPark'}
                        {language === 'en' && 'chose to rent cars from Rent AutoPark'}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* RIGHT SIDE - Badges + Stats */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="relative w-full lg:w-[500px] xl:w-[670px] flex items-center justify-center lg:justify-end order-2 mt-6 lg:mt-0"
                >
                  <div className="flex flex-col items-center justify-center gap-6 w-full mt-8 md:mt-12 lg:mt-20">
                    {/* Badges Container - Horizontal Layout, Centered Vertically */}
                    <div className="flex flex-row items-center justify-center gap-[14px] sm:gap-[18px] lg:gap-[24px]">
                      
                      {/* Glassmorphism Card - Badge 1: Automobile Disponibile */}
                      <div className="flex flex-col items-center justify-center w-[115px] sm:w-[125px] md:w-[135px] lg:w-[145px]">
                        <div
                          className="backdrop-blur-[15px] flex flex-col gap-[4px] sm:gap-[5px] items-center justify-center py-[16px] sm:py-[18px] md:py-[20px] px-[16px] sm:px-[18px] md:px-[20px] relative rounded-[16px] md:rounded-[18px] shadow-[0px_12px_35px_0px_rgba(0,0,0,0.3)] w-full h-[115px] sm:h-[125px] md:h-[135px] lg:h-[145px]"
                          style={{ backgroundImage: 'linear-gradient(100.458deg, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.6) 100%)' }}
                        >
                          <p className="font-bold text-[#111] text-[32px] sm:text-[36px] md:text-[40px] lg:text-[44px] text-center leading-[1.1] drop-shadow-sm">
                            21
                          </p>
                          <p className="font-semibold text-[#555] text-[10px] sm:text-[11px] md:text-[12px] text-center leading-[1.3] drop-shadow-sm px-1">
                            {language === 'ro' ? 'Automobile disponibile' : language === 'ru' ? 'Автомобилей доступно' : 'Cars available'}
                          </p>
                          <div className="absolute inset-0 rounded-[16px] md:rounded-[18px]">
                            <div className="absolute border-[3px] border-solid border-white/80 inset-0 pointer-events-none rounded-[16px] md:rounded-[18px]" />
                          </div>
                        </div>
                      </div>

                      {/* Glassmorphism Card - Badge 2: Preț Minim */}
                      <div className="flex flex-col items-center justify-center w-[145px] sm:w-[160px] md:w-[175px] lg:w-[185px]">
                        <div
                          className="backdrop-blur-[15px] flex flex-col gap-[2px] sm:gap-[3px] items-center justify-center py-[16px] sm:py-[18px] md:py-[20px] px-[12px] sm:px-[14px] md:px-[16px] relative rounded-[16px] md:rounded-[18px] shadow-[0px_12px_35px_0px_rgba(0,0,0,0.3)] w-full h-[115px] sm:h-[125px] md:h-[135px] lg:h-[145px]"
                          style={{ backgroundImage: 'linear-gradient(100.458deg, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.6) 100%)' }}
                        >
                          <p className="font-semibold text-[#555] text-[9px] sm:text-[10px] md:text-[11px] text-center leading-[1.2] drop-shadow-sm">
                            {language === 'ro' ? 'de la' : language === 'ru' ? 'от' : 'from'}
                          </p>
                          <p className="font-bold text-[#111] text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] text-center leading-[1.1] drop-shadow-sm">
                            {language === 'ro' ? '28€/zi' : language === 'ru' ? '28€/день' : '28€/day'}
                          </p>
                          <p className="font-semibold text-[#555] text-[9px] sm:text-[10px] md:text-[11px] text-center leading-[1.3] drop-shadow-sm whitespace-nowrap">
                            {language === 'ro' ? 'Mai multe zile, preț mai mic' : language === 'ru' ? 'Больше дней, ниже цена' : 'More days, lower price'}
                          </p>
                          <div className="absolute inset-0 rounded-[16px] md:rounded-[18px]">
                            <div className="absolute border-[3px] border-solid border-white/80 inset-0 pointer-events-none rounded-[16px] md:rounded-[18px]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Partnership Logos - FULLY RESPONSIVE */}
      <section className="pt-0 pb-4 sm:pt-0 sm:pb-5 md:pt-0 md:pb-6 lg:pt-0 lg:pb-8 bg-white relative">
        <div className="w-full overflow-hidden">
          <div
            className="relative shadow-[2px_2px_8px_0px_rgba(0,0,0,0.03)]"
            style={{ backgroundImage: 'linear-gradient(96deg, rgba(255, 255, 255, 0) 13.29%, rgba(255, 255, 255, 0.6) 75%)' }}
          >
            <div className="flex items-center p-[10px] sm:p-[12px] md:p-[15px] overflow-hidden relative">
              <motion.div
                className="flex gap-12 items-center"
                animate={{
                  x: [0, -1644],
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 20,
                    ease: "linear",
                  },
                }}
              >
                {/* Logo set repeated 6 times for infinite scroll */}
                {[...Array(6)].flatMap((_, setIndex) => 
                  [
                    { src: imgRenaultLogo, alt: 'Renault', type: 'image' },
                    { src: imgSuzukiLogo, alt: 'Suzuki', type: 'image' },
                    { src: imgToyotaLogo, alt: 'Toyota', type: 'image' },
                    { src: imgDaciaLogo, alt: 'Dacia', type: 'image' },
                    { src: imgPeugeotLogo, alt: 'Peugeot', type: 'image' },
                    { src: imgVolkswagenLogo, alt: 'Volkswagen', type: 'image' },
                    { component: ClipPathGroup, alt: 'Jaguar', type: 'component' },
                    { src: imgJeepLogo, alt: 'Jeep', type: 'image' },
                    { src: imgKiaLogo, alt: 'Kia', type: 'image' },
                  ].map((logo, index) => (
                    <div key={`logo-${setIndex}-${index}`} className="flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity flex-shrink-0" style={{ width: '140px', height: '80px' }}>
                      {logo.type === 'image' ? (
                        <img 
                          src={logo.src as string} 
                          alt={logo.alt} 
                          className="max-w-[100px] max-h-[60px] object-contain"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-[80px] h-[80px]">
                            <ClipPathGroup />
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Impressive Fleet - FULLY RESPONSIVE */}
      <section className="py-8 sm:py-10 md:py-12 lg:py-14 bg-white">
        <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 sm:mb-12 md:mb-16"
          >
            <h2 className="font-bold leading-[1.2] text-[#222] text-[22px] sm:text-[28px] md:text-[32px] lg:text-[36px] text-center">
              {language === 'ro' ? 'Alege opțiunea potrivită' : language === 'ru' ? 'Выберите подходящий вариант' : 'Choose the right option'}
            </h2>
          </motion.div>

          {/* Cars Grid */}
          {/* Responsive Grid: 1 col mobile, 2 tablet, 3 desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px] sm:gap-[24px] md:gap-[28px] lg:gap-[30px]">
            {featuredCars.map((car) => (
              <CarCard
                key={car.id}
                id={car.id}
                slug={car.slug}
                name={car.name}
                image={car.imageUrls?.[0] || ''}
                images={car.imageUrls || []}
                price={car.pricePerDay}
                transmission={car.transmission}
                fuel={car.fuel}
                seats={car.seats}
                featured={car.featured}
              />
            ))}
          </div>

          {/* View All Cars Button - Responsive */}
          <div className="text-center mt-8 sm:mt-10 md:mt-12">
            <Link to="/cars">
              <Button className="bg-black hover:bg-gray-800 text-white h-[44px] sm:h-[48px] md:h-[50px] px-8 sm:px-10 md:px-12 text-[14px] sm:text-[15px] md:text-[16px] font-semibold">
                {language === 'ro' ? 'Vezi Toate Mașinile' : language === 'ru' ? 'Посмотреть Все Автомобили' : 'View All Cars'}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4.5 Rental Conditions Section */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
          <RentalConditions />
        </div>
      </section>

      {/* 5. Testimonials - CAROUSEL WITH DOTS - NO IMAGES */}
      <section className="relative py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden min-h-[500px] sm:min-h-[550px] md:min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img src={imgJaguarBackground} alt="Background" className="w-full h-full object-cover" style={{ objectPosition: 'center 80%' }} />
        </div>
        {/* Dark overlay pentru contrast mai bun */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Orange gradient overlay */}
        <div
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage:
              "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 1365 992\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"none\"><rect x=\"0\" y=\"0\" height=\"100%\" width=\"100%\" fill=\"url(%23grad)\" opacity=\"1\"/><defs><radialGradient id=\"grad\" gradientUnits=\"userSpaceOnUse\" cx=\"0\" cy=\"0\" r=\"10\" gradientTransform=\"matrix(68.25 0 0 49.6 682.5 496)\"><stop stop-color=\"rgba(255,107,0,0.52)\" offset=\"0\"/><stop stop-color=\"rgba(255,107,0,0)\" offset=\"1\"/></radialGradient></defs></svg>')",
          }}
        />
        <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[60px] lg:px-[90px] xl:px-[117px] relative z-10 w-full">
          <Slider
            ref={sliderRef}
            dots={false}
            infinite={true}
            speed={500}
            slidesToShow={1}
            slidesToScroll={1}
            autoplay={true}
            autoplaySpeed={5000}
            arrows={false}
            beforeChange={(oldIndex, newIndex) => setCurrentSlide(newIndex)}
            className="testimonials-slider"
          >
            {/* Testimonial 1 - Elena */}
            <div className="px-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="text-center"
              >
                <p className="font-medium text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-white max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
                  {language === 'ro' && '"Experiența mea cu Rent AutoPark a fost incredibilă. Mașina perfectă și serviciul impecabil au făcut călătoria mea de neuitat."'}
                  {language === 'ru' && '"Мой опыт с Rent AutoPark был невероятным. Идеальный автомобиль и безупречный сервис сделали мою поездку незабываемой."'}
                  {language === 'en' && '"My Rent AutoPark experience was nothing short of incredible. The pristine car and impeccable service made my trip unforgettable."'}
                </p>
                <p className="font-bold text-[14px] sm:text-[16px] md:text-[18px] leading-[1.3] text-white/90">
                  {language === 'ro' ? 'R. Elena' : language === 'ru' ? 'Р. Елена' : 'R. Elena'}
                </p>
              </motion.div>
            </div>

            {/* Testimonial 2 - Andrei */}
            <div className="px-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="text-center"
              >
                <p className="font-medium text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-white max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
                  {language === 'ro' && '"Profesionalism la cel mai înalt nivel. Am închiriat o mașină pentru o săptămână și totul a fost perfect organizat. Recomand cu încredere!"'}
                  {language === 'ru' && '"Профессионализм на высшем уровне. Арендовал машину на неделю, и всё было идеально организовано. Рекомендую с уверенностью!"'}
                  {language === 'en' && '"Professionalism at the highest level. I rented a car for a week and everything was perfectly organized. I highly recommend!"'}
                </p>
                <p className="font-bold text-[14px] sm:text-[16px] md:text-[18px] leading-[1.3] text-white/90">
                  {language === 'ro' ? 'P. Andrei' : language === 'ru' ? 'П. Андрей' : 'P. Andrei'}
                </p>
              </motion.div>
            </div>

            {/* Testimonial 3 - Maria */}
            <div className="px-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="text-center"
              >
                <p className="font-medium text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-white max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
                  {language === 'ro' && '"Cel mai bun serviciu de închiriere din Moldova! Mașini noi, prețuri corecte și personal foarte amabil. Voi reveni sigur."'}
                  {language === 'ru' && '"Лучший сервис аренды в Молдове! Новые машины, честные цены и очень вежливый персонал. Обязательно вернусь."'}
                  {language === 'en' && '"The best rental service in Moldova! New cars, fair prices and very friendly staff. I will definitely come back."'}
                </p>
                <p className="font-bold text-[14px] sm:text-[16px] md:text-[18px] leading-[1.3] text-white/90">
                  {language === 'ro' ? 'C. Maria' : language === 'ru' ? 'К. Мария' : 'C. Maria'}
                </p>
              </motion.div>
            </div>

            {/* Testimonial 4 - Ion */}
            <div className="px-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="text-center"
              >
                <p className="font-medium text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-white max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
                  {language === 'ro' && '"Rapid, convenabil și fără complicații. Am primit mașina exact la timp și în stare impecabilă. Un serviciu excelent!"'}
                  {language === 'ru' && '"Быстро, удобно и без осложнений. Получил машину точно вовремя и в безупречном состоянии. Отличный сервис!"'}
                  {language === 'en' && '"Fast, convenient and hassle-free. I received the car exactly on time and in impeccable condition. Excellent service!"'}
                </p>
                <p className="font-bold text-[14px] sm:text-[16px] md:text-[18px] leading-[1.3] text-white/90">
                  {language === 'ro' ? 'M. Ion' : language === 'ru' ? 'М. Ион' : 'M. Ion'}
                </p>
              </motion.div>
            </div>

            {/* Testimonial 5 - Daniela */}
            <div className="px-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="text-center"
              >
                <p className="font-medium text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-white max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
                  {language === 'ro' && '"Am călătorit cu familia prin țară și Rent AutoPark ne-a oferit exact ce aveam nevoie. Confort, siguranță și prețuri accesibile."'}
                  {language === 'ru' && '"Путешествовал с семьёй по стране, и Rent AutoPark предоставил именно то, что нам нужно. Комфорт, безопасность и доступные цены."'}
                  {language === 'en' && '"I traveled with my family across the country and Rent AutoPark provided exactly what we needed. Comfort, safety and affordable prices."'}
                </p>
                <p className="font-bold text-[14px] sm:text-[16px] md:text-[18px] leading-[1.3] text-white/90">
                  {language === 'ro' ? 'S. Daniela' : language === 'ru' ? 'С. Даниэла' : 'S. Daniela'}
                </p>
              </motion.div>
            </div>

            {/* Testimonial 6 - Vasile */}
            <div className="px-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="text-center"
              >
                <p className="font-medium text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-white max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
                  {language === 'ro' && '"Serviciu impecabil! Am închiriat un SUV pentru o excursie montană și totul a fost perfect. Mașina curată, documentele în ordine, personal de nota 10."'}
                  {language === 'ru' && '"Безупречный сервис! Арендовал внедорожник для горной экскурсии, и всё было идеально. Чистая машина, документы в порядке, персонал на высоте."'}
                  {language === 'en' && '"Impeccable service! I rented an SUV for a mountain trip and everything was perfect. Clean car, documents in order, top-notch staff."'}
                </p>
                <p className="font-bold text-[14px] sm:text-[16px] md:text-[18px] leading-[1.3] text-white/90">
                  {language === 'ro' ? 'T. Vasile' : language === 'ru' ? 'Т. Василе' : 'T. Vasile'}
                </p>
              </motion.div>
            </div>

            {/* Testimonial 7 - Alexandru */}
            <div className="px-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="text-center"
              >
                <p className="font-medium text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-white max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
                  {language === 'ro' && '"Colaborăm constant pentru delegațiile noastre de afaceri. Rent AutoPark oferă mașini premium și un serviciu de înaltă calitate. Foarte mulțumiți!"'}
                  {language === 'ru' && '"Постоянно сотрудничаем для наших деловых командировок. Rent AutoPark предлагает премиум автомобили и высококачественный сервис. Очень довольны!"'}
                  {language === 'en' && '"We constantly collaborate for our business trips. Rent AutoPark offers premium cars and high-quality service. Very satisfied!"'}
                </p>
                <p className="font-bold text-[14px] sm:text-[16px] md:text-[18px] leading-[1.3] text-white/90">
                  {language === 'ro' ? 'G. Alexandru' : language === 'ru' ? 'Г. Александру' : 'G. Alexandru'}
                </p>
              </motion.div>
            </div>

            {/* Testimonial 8 - Sergiu */}
            <div className="px-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="text-center"
              >
                <p className="font-medium text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-white max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
                  {language === 'ro' && '"Prima oară când închiriez o mașină în Moldova și experiența a fost extraordinară. Procesul simplu, rapid și transparent. Recomand tuturor!"'}
                  {language === 'ru' && '"Впервые арендую машину в Молдове, и опыт был потрясающим. Простой, быстрый и прозрачный процесс. Рекомендую сем!"'}
                  {language === 'en' && '"First time renting a car in Moldova and the experience was extraordinary. Simple, fast and transparent process. I recommend to everyone!"'}
                </p>
                <p className="font-bold text-[14px] sm:text-[16px] md:text-[18px] leading-[1.3] text-white/90">
                  {language === 'ro' ? 'D. Sergiu' : language === 'ru' ? 'Д. Сергиу' : 'D. Sergiu'}
                </p>
              </motion.div>
            </div>

            {/* Testimonial 9 - Victor */}
            <div className="px-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="text-center"
              >
                <p className="font-medium text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.4] text-white max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
                  {language === 'ro' && '"Am avut nevoie urgentă de o mașină și echipa Rent AutoPark a răspuns instant. În 30 de minute eram deja pe drum. Eficiență maximă și atitudine profesională!"'}
                  {language === 'ru' && '"Мне срочно понадобилась машина, и команда Rent AutoPark ответила мгновенно. Через 30 минут я уже был в пути. Максимальная эффективность и профессиональный подход!"'}
                  {language === 'en' && '"I urgently needed a car and the Rent AutoPark team responded instantly. In 30 minutes I was already on the road. Maximum efficiency and professional attitude!"'}
                </p>
                <p className="font-bold text-[14px] sm:text-[16px] md:text-[18px] leading-[1.3] text-white/90">
                  {language === 'ro' ? 'B. Victor' : language === 'ru' ? 'Б. Виктор' : 'B. Victor'}
                </p>
              </motion.div>
            </div>
          </Slider>
          
          {/* Custom Dots - Visible and Clickable */}
          <div className="flex justify-center items-center gap-3 mt-8 sm:mt-10 md:mt-12 relative z-20">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  sliderRef.current?.slickGoTo(index);
                }}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === index
                    ? 'w-10 h-3 bg-[#FE5001]'
                    : 'w-3 h-3 bg-white/50 hover:bg-white/70'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. How It Works - DRIVOXE FIGMA EXACT */}
      <HowItWorksSection />

      {/* 6.5. Additional Services Section */}
      <AdditionalServices />

      {/* 7.5 FAQ Section - TABBED WITH ACCORDION */}
      <FAQSection />

      {/* Contact Form & Map Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  {language === 'ro' && 'Trimite-ne un mesaj'}
                  {language === 'ru' && 'Отправьте нам сообщение'}
                  {language === 'en' && 'Send us a message'}
                </h2>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'ro' && 'Nume complet'}
                        {language === 'ru' && 'Полное имя'}
                        {language === 'en' && 'Full Name'}
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                        placeholder={
                          language === 'ro'
                            ? 'Ion Popescu'
                            : language === 'ru'
                            ? 'Иван Попов'
                            : 'John Doe'
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'ro' && 'Telefon'}
                        {language === 'ru' && 'Телефон'}
                        {language === 'en' && 'Phone'}
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                        placeholder="+373 68001155"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'ro' && 'Mesaj'}
                      {language === 'ru' && 'Сообщение'}
                      {language === 'en' && 'Message'}
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent resize-none"
                      placeholder={
                        language === 'ro'
                          ? 'Cum te putem ajuta?'
                          : language === 'ru'
                          ? 'Как мы можем вам помочь?'
                          : 'How can we help you?'
                      }
                    />
                  </div>

                  <Button type="submit" className="w-full bg-[#FE5001] hover:bg-[#E54801] text-white py-6 gap-2">
                    {language === 'ro' && 'Trimite mesaj'}
                    {language === 'ru' && 'Отправить сообщение'}
                    {language === 'en' && 'Send Message'}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <div className="bg-white rounded-2xl h-full overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d87388.3241920343!2d28.784565399999997!3d47.010453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97c3628b769a1%3A0xb106659da8f41093!2zQ2hpxZ9pbsSDbywgTW9sZG92YQ!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}