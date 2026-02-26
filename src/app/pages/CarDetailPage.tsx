import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Users,
  Settings2,
  Zap,
  Fuel,
  Droplet,
  Leaf,
  Luggage,
  RectangleVertical,
  Shield,
  MapPin,
  Calendar,
  Share2,
  Heart,
  ChevronDown,
  Palette,
  Clock,
  Plus,
  Check,
  X,
  Gauge,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useCars } from '../contexts/CarsContext';
import { getKmLimitPerDay, getTotalKmLimit } from '../utils/kmLimits';
import { Button } from '../components/ui/button';
import { CarCard } from '../components/CarCard';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { DatePicker } from '../components/DatePicker';
import { GuestBookingDialog, GuestBookingData } from '../components/GuestBookingDialog';
import { RentalConditions } from '../components/RentalConditions';

export function CarDetailPage() {
  const { slug } = useParams(); // Changed from 'id' to 'slug'
  const { t, language } = useLanguage();
  const { isAuthenticated } = useAuth();
  const { isFavorite: checkIsFavorite, toggleFavorite } = useFavorites();
  const { cars, getCarBySlug } = useCars(); // Changed from getCarById to getCarBySlug
  const navigate = useNavigate();
  const car = getCarBySlug(slug || ''); // Get car by slug instead of ID
  const [mainImage, setMainImage] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [pickupLocation, setPickupLocation] = useState('office');
  const [returnLocation, setReturnLocation] = useState('office');
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnTime, setReturnTime] = useState('10:00');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [returnDeliveryAddress, setReturnDeliveryAddress] = useState('');
  
  // Guest Booking Dialog
  const [isGuestDialogOpen, setIsGuestDialogOpen] = useState(false);
  const [isConfirmationDialogOpen, setIsConfirmationDialogOpen] = useState(false);
  
  // Extras
  const [childSeat, setChildSeat] = useState(false);
  const [additionalDriver, setAdditionalDriver] = useState(false);
  const [extraInsurance, setExtraInsurance] = useState(false);
  const [wifiHotspot, setWifiHotspot] = useState(false);

  // Set dynamic page title
  useEffect(() => {
    if (car) {
      const title = `${car.name} ${car.year} | Rent AutoPark`;
      document.title = title;
    }
    // Reset title on unmount
    return () => {
      document.title = 'Rent AutoPark - Închiriere Auto în Moldova';
    };
  }, [car]);

  // Handle keyboard navigation in gallery
  React.useEffect(() => {
    if (!isGalleryOpen || !car) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && mainImage > 0) {
        setMainImage(mainImage - 1);
      } else if (e.key === 'ArrowRight' && mainImage < (car.imageUrls || []).length - 1) {
        setMainImage(mainImage + 1);
      } else if (e.key === 'Escape') {
        setIsGalleryOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGalleryOpen, mainImage, car]);

  // Handle booking button click
  const handleBookNowClick = () => {
    if (!isAuthenticated) {
      setIsGuestDialogOpen(true);
    } else {
      setIsConfirmationDialogOpen(true);
    }
  };

  // Handle guest booking completion
  const handleGuestBookingContinue = (data: GuestBookingData) => {
    console.log('Guest Booking Data:', data);
    setIsGuestDialogOpen(false);
    setIsConfirmationDialogOpen(true);
    // Aici poți salva datele în context sau trimite la backend
  };

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {language === 'ro' && 'Mașina nu a fost găsită'}
            {language === 'ru' && 'Автомобиль не найден'}
            {language === 'en' && 'Car not found'}
          </h1>
          <Link to="/cars">
            <Button className="bg-[#FE5001] hover:bg-[#E54801]">{t('back')}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const calculateDays = () => {
    if (!pickupDate || !returnDate) return 3; // Default to minimum 3 days
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return days >= 3 ? days : 3; // Enforce minimum 3 days
  };

  // Calculate minimum return date (pickup date + 3 days)
  const getMinReturnDate = () => {
    if (!pickupDate) return new Date().toISOString().split('T')[0];
    const pickup = new Date(pickupDate);
    pickup.setDate(pickup.getDate() + 3); // Add 3 days
    return pickup.toISOString().split('T')[0];
  };

  // Check if the selected period is valid (minimum 3 days)
  const isValidPeriod = () => {
    if (!pickupDate || !returnDate) return false;
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return days >= 3;
  };

  // Get price per day based on number of days
  const getPricePerDay = (days: number) => {
    if (!car || !car.priceTiers || car.priceTiers.length === 0) {
      return car?.pricePerDay || 0;
    }
    if (days >= 35 && days <= 60) return car.priceTiers[4]?.price || car.pricePerDay; // 35-60 days
    if (days >= 21 && days <= 30) return car.priceTiers[3]?.price || car.pricePerDay; // 21-30 days
    if (days >= 11 && days <= 20) return car.priceTiers[2]?.price || car.pricePerDay; // 11-20 days
    if (days >= 6 && days <= 10) return car.priceTiers[1]?.price || car.pricePerDay; // 6-10 days
    return car.priceTiers[0]?.price || car.pricePerDay; // 3-5 days
  };

  // Check if user is at tier boundary and calculate savings suggestion
  const getSavingsSuggestion = () => {
    const days = calculateDays();
    
    // Define tier boundaries
    const tierBoundaries = [
      { maxDays: 5, currentPrice: 33, nextDays: 6, nextPrice: 30 },
      { maxDays: 10, currentPrice: 30, nextDays: 11, nextPrice: 28 },
      { maxDays: 20, currentPrice: 28, nextDays: 21, nextPrice: 25 },
      { maxDays: 30, currentPrice: 25, nextDays: 35, nextPrice: 23 },
    ];

    // Find if current days match a boundary
    const boundary = tierBoundaries.find(b => days === b.maxDays);
    if (!boundary) return null;

    const extraDays = boundary.nextDays - days;
    const currentTotal = days * boundary.currentPrice;
    const newTotal = boundary.nextDays * boundary.nextPrice;
    const extraCost = newTotal - currentTotal;
    
    // Calculate total savings: what they would pay at old price vs new price for extended period
    const wouldPayAtOldPrice = boundary.nextDays * boundary.currentPrice;
    const willPayAtNewPrice = boundary.nextDays * boundary.nextPrice;
    const totalSavings = wouldPayAtOldPrice - willPayAtNewPrice;

    return {
      extraDays,
      nextDays: boundary.nextDays,
      nextPrice: boundary.nextPrice,
      currentPrice: boundary.currentPrice,
      extraCost,
      totalSavings,
      wouldPayAtOldPrice,
      willPayAtNewPrice,
    };
  };

  const savingsSuggestion = getSavingsSuggestion();

  // Extras pricing per day
  const extrasPricing = {
    childSeat: 45,
    additionalDriver: 10,
    extraInsurance: 15,
    wifiHotspot: 3,
  };

  const days = calculateDays();
  const extrasTotal = 
    (childSeat ? extrasPricing.childSeat : 0) +
    (additionalDriver ? extrasPricing.additionalDriver * days : 0) +
    (extraInsurance ? extrasPricing.extraInsurance * days : 0) +
    (wifiHotspot ? extrasPricing.wifiHotspot * days : 0);

  const totalPrice = (getPricePerDay(days) * days) + extrasTotal;
  
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    // Parse directly from YYYY-MM-DD format to avoid timezone issues
    const [year, month, day] = dateString.split('-');
    const months = {
      ro: ['Ian', 'Feb', 'Mar', 'Apr', 'Mai', 'Iun', 'Iul', 'Aug', 'Sep', 'Oct', 'Noi', 'Dec'],
      ru: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
      en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    };
    const monthName = months[language][parseInt(month) - 1];
    return `${parseInt(day)} ${monthName} ${year}`;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#FE5001]">
              {t('home')}
            </Link>
            <span>/</span>
            <Link to="/cars" className="hover:text-[#FE5001]">
              {t('cars')}
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">{car.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column - Images */}
          <div className="lg:col-span-2">
            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-0"
            >
              {/* Gallery Layout - Thumbnails Left, Main Image Right */}
              <div className="flex gap-2 items-stretch">
                {/* Thumbnails - Vertical with scroll */}
                <div className="relative w-24 self-stretch">
                  <div 
                    id="thumbnail-scroll-container"
                    className="flex flex-col gap-3 w-24 h-full pr-2 pl-1 py-1"
                  >
                    {(car.imageUrls || []).slice(0, 5).map((image, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          // If it's the 5th image and there are more images, open gallery
                          if (index === 4 && (car.imageUrls || []).length > 5) {
                            setIsGalleryOpen(true);
                          } else {
                            setMainImage(index);
                          }
                        }}
                        className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                          mainImage === index
                            ? 'border-[#FE5001] scale-105'
                            : 'border-transparent hover:border-gray-300'
                        }`}
                      >
                        <ImageWithFallback src={image} alt={`${car.name} ${index + 1}`} className="w-full h-full object-cover" />
                        
                        {/* Overlay on 5th image if there are more images */}
                        {index === 4 && (car.imageUrls || []).length > 5 && (
                          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                            <span className="text-white font-bold text-xl">+{(car.imageUrls || []).length - 5}</span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Image */}
                <div className="relative flex-1 aspect-video rounded-2xl overflow-hidden bg-gray-100">
                  <button
                    onClick={() => setIsGalleryOpen(true)}
                    className="w-full h-full cursor-zoom-in"
                  >
                    <ImageWithFallback
                      src={(car.imageUrls || [])[mainImage]}
                      alt={car.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button
                      onClick={() => {
                        if (id) {
                          toggleFavorite(id);
                        }
                      }}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg"
                    >
                      <Heart
                        className={`w-6 h-6 transition-all ${
                          id && checkIsFavorite(id) ? 'fill-[#FE5001] text-[#FE5001]' : 'text-gray-600'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Title & Specs */}
          <div className="lg:col-span-1">
            {/* Car Title */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-foreground">{car.name}</h2>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                {car.transmission === 'manual' ? (
                  <Settings2 className="w-5 h-5 text-[#FE5001]" />
                ) : (
                  <Zap className="w-5 h-5 text-[#FE5001]" />
                )}
                <div>
                  <div className="text-xs text-gray-500">{t('transmission')}</div>
                  <div className="text-sm font-medium">{t(car.transmission)}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                {car.fuel === 'petrol' ? (
                  <Fuel className="w-5 h-5 text-[#FE5001]" />
                ) : car.fuel === 'diesel' ? (
                  <Droplet className="w-5 h-5 text-[#FE5001]" />
                ) : (
                  <Leaf className="w-5 h-5 text-[#FE5001]" />
                )}
                <div>
                  <div className="text-xs text-gray-500">{t('fuel')}</div>
                  <div className="text-sm font-medium">{t(car.fuel)}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Users className="w-5 h-5 text-[#FE5001]" />
                <div>
                  <div className="text-xs text-gray-500">{t('seats')}</div>
                  <div className="text-sm font-medium">{car.seats}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Luggage className="w-5 h-5 text-[#FE5001]" />
                <div>
                  <div className="text-xs text-gray-500">{t('luggage')}</div>
                  <div className="text-sm font-medium">{car.luggage}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-5 h-5 text-[#FE5001]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <rect x="6" y="6" width="12" height="6" rx="1" />
                    <line x1="16" y1="15" x2="18" y2="15" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500">{t('doors')}</div>
                  <div className="text-sm font-medium">{car.doors}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Palette className="w-5 h-5 text-[#FE5001]" />
                <div>
                  <div className="text-xs text-gray-500">
                    {language === 'ro' && 'Culoare'}
                    {language === 'ru' && 'Цвет'}
                    {language === 'en' && 'Color'}
                  </div>
                  <div className="text-sm font-medium">{car.color}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Card - Full Width Spanning All 3 Columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3 -mt-4"
          >
            <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-5 shadow-xl mb-8">
              {/* Header - Booking Title */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-3 pb-2.5 border-b border-gray-200">
                <h3 className="text-xl font-bold text-foreground">
                  {language === 'ro' && 'Rezervă acum'}
                  {language === 'ru' && 'Забронировать'}
                  {language === 'en' && 'Book Now'}
                </h3>
                <div className="flex flex-col gap-2 lg:text-right">
                  <div className="text-xs text-gray-500">
                    {language === 'ro' && 'Prețuri pe zile (perioada minimă de chirie - 3 zile)'}
                    {language === 'ru' && 'Цены по дням (минимальный срок аренды - 3 дня)'}
                    {language === 'en' && 'Pricing by days (minimum rental period - 3 days)'}
                  </div>
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {(car.priceTiers || []).map((tier, index) => (
                      <div key={index} className="flex items-baseline gap-1 text-xs bg-gray-50 px-2 py-1 rounded-md">
                        <span className="text-gray-600">
                          {tier.days}
                          {language === 'ro' && ' zile'}
                          {language === 'ru' && ' дн'}
                          {language === 'en' && ' days'}
                        </span>
                        <span className="font-bold text-[#FE5001]">€{tier.price}</span>
                        <span className="text-gray-500">
                          {language === 'ro' && '/zi'}
                          {language === 'ru' && '/день'}
                          {language === 'en' && '/day'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Pricing - Below Title */}
              <div className="lg:hidden mb-3">
                <div className="text-xs text-gray-500 mb-2">
                  {language === 'ro' && 'Prețuri pe zile'}
                  {language === 'ru' && 'Цены по дням'}
                  {language === 'en' && 'Pricing by days'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(car.priceTiers || []).map((tier, index) => (
                    <div key={index} className="flex items-baseline gap-1 text-xs bg-gray-50 px-2 py-1 rounded-md">
                      <span className="text-gray-600">
                        {tier.days}
                        {language === 'ro' && ' zile'}
                        {language === 'ru' && ' дн'}
                        {language === 'en' && ' days'}
                      </span>
                      <span className="font-bold text-[#FE5001]">€{tier.price}</span>
                      <span className="text-gray-500">
                        {language === 'ro' && '/zi'}
                        {language === 'ru' && '/день'}
                        {language === 'en' && '/day'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 1: Ridicare + Returnare (2 columns on desktop) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                {/* Section 1: RIDICARE */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-[#FE5001] text-white rounded-full flex items-center justify-center font-bold text-xs">
                      1
                    </div>
                    <h4 className="text-sm font-bold text-foreground">
                      {language === 'ro' && 'Ridicare'}
                      {language === 'ru' && 'Получение'}
                      {language === 'en' && 'Pick-up'}
                    </h4>
                  </div>
                  
                  <div className="space-y-2 pl-6">
                    {/* Row 1: Pickup Location + Pickup Date */}
                    <div className="grid grid-cols-2 gap-2">
                      {/* Pickup Location */}
                      <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        <MapPin className="w-3 h-3 inline mr-1" />
                        {t('pickupLocation')}
                      </label>
                      <div className="relative">
                        <select
                          value={pickupLocation}
                          onChange={(e) => setPickupLocation(e.target.value)}
                          className="w-full pl-3 pr-8 py-[9px] text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] appearance-none bg-white cursor-pointer font-medium transition-all"
                        >
                          <option value="office">{t('rentAutoParkOffice')}</option>
                          <option value="chisinau_airport">{t('airportChisinau')}</option>
                          <option value="delivery">
                            {language === 'ro' && 'Livrare la adresă (indică)'}
                            {language === 'ru' && 'Доставка по адресу (укажите)'}
                            {language === 'en' && 'Delivery to address (specify)'}
                          </option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                      </div>

                      {/* Pickup Date */}
                      <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        {t('pickupDate')}
                      </label>
                      <DatePicker
                        value={pickupDate}
                        onChange={setPickupDate}
                        minDate={new Date().toISOString().split('T')[0]}
                        language={language}
                      />
                      </div>
                    </div>

                    {/* Row 2: Delivery Address (conditional) + Pickup Time */}
                    <div className="grid grid-cols-2 gap-2">
                      {/* Delivery Address (conditional) */}
                      {pickupLocation === 'delivery' ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            {language === 'ro' && 'Adresa de livrare'}
                            {language === 'ru' && 'Адрес доставки'}
                            {language === 'en' && 'Delivery address'}
                          </label>
                          <input
                            type="text"
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                            placeholder={
                              language === 'ro' ? 'ex. Str. Nicolae Testemițanu 29/5' :
                              language === 'ru' ? 'напр. ул. Николае Тестемицану 29/5' :
                              'e.g. Str. Nicolae Testemițanu 29/5'
                            }
                            className="w-full px-3 py-[9px] text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] transition-all"
                          />
                        </motion.div>
                      ) : (
                        <div></div>
                      )}

                      {/* Pickup Time */}
                      <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {language === 'ro' && 'Ora'}
                        {language === 'ru' && 'Время'}
                        {language === 'en' && 'Time'}
                      </label>
                      <div className="relative">
                        <select
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className="w-full pl-3 pr-8 py-[9px] text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] appearance-none bg-white cursor-pointer font-medium transition-all"
                        >
                          {Array.from({ length: 24 }, (_, i) => {
                            const hour = i.toString().padStart(2, '0');
                            return (
                              <option key={hour} value={`${hour}:00`}>{`${hour}:00`}</option>
                            );
                          })}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: RETURNARE */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-[#FE5001] text-white rounded-full flex items-center justify-center font-bold text-xs">
                      2
                    </div>
                    <h4 className="text-sm font-bold text-foreground">
                      {language === 'ro' && 'Returnare'}
                      {language === 'ru' && 'Возврат'}
                      {language === 'en' && 'Return'}
                    </h4>
                  </div>
                  
                  <div className="space-y-2 pl-6">
                    {/* Row 1: Return Location + Return Date */}
                    <div className="grid grid-cols-2 gap-2">
                      {/* Return Location */}
                      <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        <MapPin className="w-3 h-3 inline mr-1" />
                        {language === 'ro' && 'Locație returnare'}
                        {language === 'ru' && 'Место возврата'}
                        {language === 'en' && 'Return Location'}
                      </label>
                      <div className="relative">
                        <select
                          value={returnLocation}
                          onChange={(e) => setReturnLocation(e.target.value)}
                          className="w-full pl-3 pr-8 py-[9px] text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] appearance-none bg-white cursor-pointer font-medium transition-all"
                        >
                          <option value="office">{t('rentAutoParkOffice')}</option>
                          <option value="chisinau_airport">{t('airportChisinau')}</option>
                          <option value="delivery">
                            {language === 'ro' && 'Returnare la adresă (indică)'}
                            {language === 'ru' && 'Возврат по адресу (укажите)'}
                            {language === 'en' && 'Return to address (specify)'}
                          </option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                      </div>

                      {/* Return Date */}
                      <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        {t('returnDate')}
                      </label>
                      <DatePicker
                        value={returnDate}
                        onChange={setReturnDate}
                        minDate={getMinReturnDate()}
                        language={language}
                      />
                      </div>
                    </div>

                    {/* Row 2: Return Delivery Address (conditional) + Return Time */}
                    <div className="grid grid-cols-2 gap-2">
                      {/* Return Delivery Address (conditional) */}
                      {returnLocation === 'delivery' ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            {language === 'ro' && 'Adresa de returnare'}
                            {language === 'ru' && 'Адрес возврата'}
                            {language === 'en' && 'Return address'}
                          </label>
                          <input
                            type="text"
                            value={returnDeliveryAddress}
                            onChange={(e) => setReturnDeliveryAddress(e.target.value)}
                            placeholder={
                              language === 'ro' ? 'ex. Str. Nicolae Testemițanu 29/5' :
                              language === 'ru' ? 'напр. ул. Николае Тестемицану 29/5' :
                              'e.g. Str. Nicolae Testemițanu 29/5'
                            }
                            className="w-full px-3 py-[9px] text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] transition-all"
                          />
                        </motion.div>
                      ) : (
                        <div></div>
                      )}

                      {/* Return Time */}
                      <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {language === 'ro' && 'Ora'}
                        {language === 'ru' && 'Время'}
                        {language === 'en' && 'Time'}
                      </label>
                      <div className="relative">
                        <select
                          value={returnTime}
                          onChange={(e) => setReturnTime(e.target.value)}
                          className="w-full pl-3 pr-8 py-[9px] text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] appearance-none bg-white cursor-pointer font-medium transition-all"
                        >
                          {Array.from({ length: 24 }, (_, i) => {
                            const hour = i.toString().padStart(2, '0');
                            return (
                              <option key={hour} value={`${hour}:00`}>{`${hour}:00`}</option>
                            );
                          })}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2: Extras (Full Width) */}
              <div className="mb-4">
                {/* Section 3: EXTRAS */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-[#FE5001] text-white rounded-full flex items-center justify-center font-bold text-xs">
                      3
                    </div>
                    <h4 className="text-sm font-bold text-foreground">
                      {language === 'ro' && 'Alte opțiuni'}
                      {language === 'ru' && 'Другие опции'}
                      {language === 'en' && 'Other Options'}
                    </h4>
                    <span className="text-xs text-gray-500">
                      ({language === 'ro' && 'opțional' || language === 'ru' && 'необязательно' || 'optional'})
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pl-6">
                    {/* Child Seat */}
                    <label className="flex items-center justify-between p-2.5 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FE5001] transition-all group">
                      <div className="flex items-center gap-2">
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                          childSeat ? 'bg-[#FE5001] border-[#FE5001]' : 'border-gray-300 group-hover:border-[#FE5001]'
                        }`}>
                          {childSeat && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <div className="text-xs font-medium text-foreground">
                          {language === 'ro' && 'Scaun copil'}
                          {language === 'ru' && 'Детское кресло'}
                          {language === 'en' && 'Child Seat'}
                        </div>
                      </div>
                      <div className="text-xs font-bold text-[#FE5001]">+€45</div>
                      <input
                        type="checkbox"
                        checked={childSeat}
                        onChange={(e) => setChildSeat(e.target.checked)}
                        className="sr-only"
                      />
                    </label>

                    {/* Additional Driver */}
                    <label className="flex items-center justify-between p-2.5 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FE5001] transition-all group">
                      <div className="flex items-center gap-2">
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                          additionalDriver ? 'bg-[#FE5001] border-[#FE5001]' : 'border-gray-300 group-hover:border-[#FE5001]'
                        }`}>
                          {additionalDriver && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <div className="text-xs font-medium text-foreground">
                          {language === 'ro' && 'Șofer suplimentar'}
                          {language === 'ru' && 'Дополнительный водитель'}
                          {language === 'en' && 'Additional Driver'}
                        </div>
                      </div>
                      <div className="text-xs font-bold text-[#FE5001]">+€10/zi</div>
                      <input
                        type="checkbox"
                        checked={additionalDriver}
                        onChange={(e) => setAdditionalDriver(e.target.checked)}
                        className="sr-only"
                      />
                    </label>

                    {/* Extra Insurance */}
                    <label className="flex items-center justify-between p-2.5 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FE5001] transition-all group">
                      <div className="flex items-center gap-2">
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                          extraInsurance ? 'bg-[#FE5001] border-[#FE5001]' : 'border-gray-300 group-hover:border-[#FE5001]'
                        }`}>
                          {extraInsurance && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <div className="text-xs font-medium text-foreground">
                          {language === 'ro' && 'Asigurare suplimentară'}
                          {language === 'ru' && 'Дополнительное страхование'}
                          {language === 'en' && 'Extra Insurance'}
                        </div>
                      </div>
                      <div className="text-xs font-bold text-[#FE5001]">+€15/zi</div>
                      <input
                        type="checkbox"
                        checked={extraInsurance}
                        onChange={(e) => setExtraInsurance(e.target.checked)}
                        className="sr-only"
                      />
                    </label>

                    {/* WiFi Hotspot */}
                    <label className="flex items-center justify-between p-2.5 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FE5001] transition-all group">
                      <div className="flex items-center gap-2">
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                          wifiHotspot ? 'bg-[#FE5001] border-[#FE5001]' : 'border-gray-300 group-hover:border-[#FE5001]'
                        }`}>
                          {wifiHotspot && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <div className="text-xs font-medium text-foreground">
                          {language === 'ro' && 'Hotspot WiFi'}
                          {language === 'ru' && 'WiFi Хотспот'}
                          {language === 'en' && 'WiFi Hotspot'}
                        </div>
                      </div>
                      <div className="text-xs font-bold text-[#FE5001]">+€3/zi</div>
                      <input
                        type="checkbox"
                        checked={wifiHotspot}
                        onChange={(e) => setWifiHotspot(e.target.checked)}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Row 3: Summary (Full Width) */}
              <div className="grid grid-cols-1">
                {/* Summary & Button */}
                <div>
                  <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-4 border-2 border-gray-200">
                    {/* Rezumat Heading inside grey box */}
                    <h4 className="text-sm font-bold text-foreground mb-3">
                      {language === 'ro' && 'Rezumat'}
                      {language === 'ru' && 'Итого'}
                      {language === 'en' && 'Summary'}
                    </h4>

                    {/* Booking Summary Narrative */}
                    <div className="space-y-3 mb-4">
                      {/* Descriptive Rental Summary */}
                      <div className="pb-3 border-b border-gray-300">
                        <div className="text-sm leading-relaxed text-gray-700">
                          {language === 'ro' && (
                            <>
                              Vei închiria pentru o perioadă de <span className="font-bold text-foreground">{calculateDays()} {calculateDays() === 1 ? 'zi' : 'zile'}</span> un <span className="font-bold text-foreground">{car.brand} {car.model}</span>
                              {pickupDate && pickupTime && (
                                <>
                                  , începând din data de <span className="font-bold text-[#FE5001]">{formatDate(pickupDate)}</span> la ora <span className="font-bold text-[#FE5001]">{pickupTime}</span>
                                </>
                              )}
                              , {pickupLocation === 'delivery' ? (
                                <>cu livrare la adresa {deliveryAddress ? <span className="font-bold text-foreground">{deliveryAddress}</span> : 'specificată de tine'}</>
                              ) : (
                                <>cu ridicare de la {pickupLocation === 'office' ? <span className="font-bold text-foreground">Oficiul Rent AutoPark</span> : pickupLocation === 'chisinau_airport' ? <span className="font-bold text-foreground">Aeroportul Chișinău</span> : <span className="font-bold text-foreground">Aeroportul Iași</span>}</>
                              )}
                              {returnDate && returnTime && (
                                <>
                                  , și va fi {returnLocation === 'delivery' ? 'ridicat de la' : 'returnat la'} {returnLocation === 'delivery' ? (
                                    <>adresa {returnDeliveryAddress ? <span className="font-bold text-foreground">{returnDeliveryAddress}</span> : 'specificată de tine'}</>
                                  ) : (
                                    <>{returnLocation === 'office' ? <span className="font-bold text-foreground">Oficiul Rent AutoPark</span> : returnLocation === 'chisinau_airport' ? <span className="font-bold text-foreground">Aeroportul Chișinău</span> : <span className="font-bold text-foreground">Aeroportul Iași</span>}</>
                                  )} pe data de <span className="font-bold text-[#FE5001]">{formatDate(returnDate)}</span> la ora <span className="font-bold text-[#FE5001]">{returnTime}</span>
                                </>
                              )}.
                            </>
                          )}
                          {language === 'ru' && (
                            <>
                              Вы арендуете на период <span className="font-bold text-foreground">{calculateDays()} {calculateDays() === 1 ? 'день' : calculateDays() < 5 ? 'дня' : 'дней'}</span> автомобиль <span className="font-bold text-foreground">{car.brand} {car.model}</span>
                              {pickupDate && pickupTime && (
                                <>
                                  , начиная с <span className="font-bold text-[#FE5001]">{formatDate(pickupDate)}</span> в <span className="font-bold text-[#FE5001]">{pickupTime}</span>
                                </>
                              )}
                              , {pickupLocation === 'delivery' ? (
                                <>с доставкой по адресу {deliveryAddress ? <span className="font-bold text-foreground">{deliveryAddress}</span> : 'указанному вами'}</>
                              ) : (
                                <>с получением из {pickupLocation === 'office' ? <span className="font-bold text-foreground">Офиса Rent AutoPark</span> : pickupLocation === 'chisinau_airport' ? <span className="font-bold text-foreground">Аэропорта Кишинёв</span> : <span className="font-bold text-foreground">Аэропорта Яссы</span>}</>
                              )}
                              {returnDate && returnTime && (
                                <>
                                  , и будет {returnLocation === 'delivery' ? 'забран с' : 'возвращён в'} {returnLocation === 'delivery' ? (
                                    <>адреса {returnDeliveryAddress ? <span className="font-bold text-foreground">{returnDeliveryAddress}</span> : 'указанного вами'}</>
                                  ) : (
                                    <>{returnLocation === 'office' ? <span className="font-bold text-foreground">Офис Rent AutoPark</span> : returnLocation === 'chisinau_airport' ? <span className="font-bold text-foreground">Аэропорт Кишинёв</span> : <span className="font-bold text-foreground">Аэропорт Яссы</span>}</>
                                  )} <span className="font-bold text-[#FE5001]">{formatDate(returnDate)}</span> в <span className="font-bold text-[#FE5001]">{returnTime}</span>
                                </>
                              )}.
                            </>
                          )}
                          {language === 'en' && (
                            <>
                              You will rent for a period of <span className="font-bold text-foreground">{calculateDays()} {calculateDays() === 1 ? 'day' : 'days'}</span> a <span className="font-bold text-foreground">{car.brand} {car.model}</span>
                              {pickupDate && pickupTime && (
                                <>
                                  , starting from <span className="font-bold text-[#FE5001]">{formatDate(pickupDate)}</span> at <span className="font-bold text-[#FE5001]">{pickupTime}</span>
                                </>
                              )}
                              , {pickupLocation === 'delivery' ? (
                                <>with delivery to address {deliveryAddress ? <span className="font-bold text-foreground">{deliveryAddress}</span> : 'specified by you'}</>
                              ) : (
                                <>with pick-up from {pickupLocation === 'office' ? <span className="font-bold text-foreground">Rent AutoPark Office</span> : pickupLocation === 'chisinau_airport' ? <span className="font-bold text-foreground">Chisinau Airport</span> : <span className="font-bold text-foreground">Iasi Airport</span>}</>
                              )}
                              {returnDate && returnTime && (
                                <>
                                  , and will be {returnLocation === 'delivery' ? 'picked up from' : 'returned at'} {returnLocation === 'delivery' ? (
                                    <>address {returnDeliveryAddress ? <span className="font-bold text-foreground">{returnDeliveryAddress}</span> : 'specified by you'}</>
                                  ) : (
                                    <>{returnLocation === 'office' ? <span className="font-bold text-foreground">Rent AutoPark Office</span> : returnLocation === 'chisinau_airport' ? <span className="font-bold text-foreground">Chisinau Airport</span> : <span className="font-bold text-foreground">Iasi Airport</span>}</>
                                  )} on <span className="font-bold text-[#FE5001]">{formatDate(returnDate)}</span> at <span className="font-bold text-[#FE5001]">{returnTime}</span>
                                </>
                              )}.
                            </>
                          )}
                        </div>
                      </div>

                      {/* Kilometrage Limit Info */}
                      {calculateDays() > 0 && (
                        <div className="pb-3 border-b border-gray-300">
                          <div className="flex items-start gap-2 bg-orange-50 p-3 rounded-lg border border-orange-200">
                            <Gauge className="w-5 h-5 text-[#FE5001] flex-shrink-0 mt-0.5" />
                            <div className="text-sm text-gray-700 flex-1">
                              {language === 'ro' && (
                                <>
                                  <span className="font-bold text-foreground">Limită kilometraj: </span>
                                  {getKmLimitPerDay(calculateDays())} km/zi 
                                  <span className="text-gray-600"> (total {getTotalKmLimit(calculateDays()).toLocaleString()} km pentru {calculateDays()} {calculateDays() === 1 ? 'zi' : 'zile'})</span>
                                  {calculateDays() > 15 && (
                                    <div className="text-xs text-orange-700 mt-1">
                                      💡 Pentru închirieri lungi (peste 15 zile) limita este redusă la 150 km/zi datorită tarifului redus.
                                    </div>
                                  )}
                                </>
                              )}
                              {language === 'ru' && (
                                <>
                                  <span className="font-bold text-foreground">Лимит километража: </span>
                                  {getKmLimitPerDay(calculateDays())} км/день 
                                  <span className="text-gray-600"> (всего {getTotalKmLimit(calculateDays()).toLocaleString()} км за {calculateDays()} {calculateDays() === 1 ? 'день' : calculateDays() < 5 ? 'дня' : 'дней'})</span>
                                  {calculateDays() > 15 && (
                                    <div className="text-xs text-orange-700 mt-1">
                                      💡 Для долгосрочной аренды (более 15 дней) лимит снижен до 150 км/день из-за сниженного тарифа.
                                    </div>
                                  )}
                                </>
                              )}
                              {language === 'en' && (
                                <>
                                  <span className="font-bold text-foreground">Mileage limit: </span>
                                  {getKmLimitPerDay(calculateDays())} km/day 
                                  <span className="text-gray-600"> (total {getTotalKmLimit(calculateDays()).toLocaleString()} km for {calculateDays()} {calculateDays() === 1 ? 'day' : 'days'})</span>
                                  {calculateDays() > 15 && (
                                    <div className="text-xs text-orange-700 mt-1">
                                      💡 For long-term rentals (over 15 days) the limit is reduced to 150 km/day due to the reduced rate.
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Savings Suggestion */}
                      {savingsSuggestion && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mb-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-500 rounded-lg"
                        >
                          <div className="flex items-start gap-2">
                            <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-lg">💰</span>
                            </div>
                            <div className="text-gray-800 flex-1">
                              <div className="font-bold text-green-700 mb-1">
                                {language === 'ro' && 'Economisește mai mult!'}
                                {language === 'ru' && 'Сэкономьте больше!'}
                                {language === 'en' && 'Save More!'}
                              </div>
                              <div className="text-gray-700 leading-relaxed text-sm">
                                {language === 'ro' && (
                                  <>
                                    Extinde rezervarea la <span className="font-bold text-green-700">{savingsSuggestion.nextDays} zile</span> și economisești <span className="font-bold text-green-700">€{savingsSuggestion.totalSavings}</span>! Totalul: <span className="font-bold text-green-700">€{savingsSuggestion.willPayAtNewPrice}</span> în loc de <span className="line-through text-gray-500">€{savingsSuggestion.wouldPayAtOldPrice}</span>.
                                  </>
                                )}
                                {language === 'ru' && (
                                  <>
                                    Продлите бронирование до <span className="font-bold text-green-700">{savingsSuggestion.nextDays} {savingsSuggestion.nextDays === 1 ? 'дня' : savingsSuggestion.nextDays < 5 ? 'дней' : 'дней'}</span> и сэкономите <span className="font-bold text-green-700">€{savingsSuggestion.totalSavings}</span>! Итого: <span className="font-bold text-green-700">€{savingsSuggestion.willPayAtNewPrice}</span> вместо <span className="line-through text-gray-500">€{savingsSuggestion.wouldPayAtOldPrice}</span>.
                                  </>
                                )}
                                {language === 'en' && (
                                  <>
                                    Extend your booking to <span className="font-bold text-green-700">{savingsSuggestion.nextDays} days</span> and save <span className="font-bold text-green-700">€{savingsSuggestion.totalSavings}</span>! Total: <span className="font-bold text-green-700">€{savingsSuggestion.willPayAtNewPrice}</span> instead of <span className="line-through text-gray-500">€{savingsSuggestion.wouldPayAtOldPrice}</span>.
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* Pricing Breakdown */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-gray-600">
                            {language === 'ro' && 'Preț de bază'}
                            {language === 'ru' && 'Базовая цена'}
                            {language === 'en' && 'Base price'}
                          </span>
                          <span className="font-medium text-gray-800">
                            €{getPricePerDay(calculateDays())} × {calculateDays()} {language === 'ro' ? 'zile' : language === 'ru' ? 'дн.' : 'days'}
                          </span>
                        </div>

                        {/* Selected Extras */}
                        {(childSeat || additionalDriver || extraInsurance) && (
                          <div className="text-xs text-gray-600 pt-1 border-t border-gray-200 mt-2 pt-2">
                            {childSeat && (
                              <div className="flex justify-between items-center mb-1">
                                <span>
                                  {language === 'ro' && 'Scaun copil'}
                                  {language === 'ru' && 'Детское кресло'}
                                  {language === 'en' && 'Child Seat'}
                                </span>
                                <span className="font-medium text-gray-800">€{extrasPricing.childSeat}</span>
                              </div>
                            )}
                            {additionalDriver && (
                              <div className="flex justify-between items-center mb-1">
                                <span>
                                  {language === 'ro' && 'Șofer suplimentar'}
                                  {language === 'ru' && 'Дополнитель��ый водитель'}
                                  {language === 'en' && 'Additional Driver'}
                                </span>
                                <span className="font-medium text-gray-800">€{extrasPricing.additionalDriver} × {calculateDays()} {language === 'ro' ? 'zile' : language === 'ru' ? 'дн.' : 'days'}</span>
                              </div>
                            )}
                            {extraInsurance && (
                              <div className="flex justify-between items-center mb-1">
                                <span>
                                  {language === 'ro' && 'Asigurare suplimentară'}
                                  {language === 'ru' && 'Дополнительное страхование'}
                                  {language === 'en' && 'Extra Insurance'}
                                </span>
                                <span className="font-medium text-gray-800">€{extrasPricing.extraInsurance} × {calculateDays()} {language === 'ro' ? 'zile' : language === 'ru' ? 'дн.' : 'days'}</span>
                              </div>
                            )}
                            {wifiHotspot && (
                              <div className="flex justify-between items-center mb-1">
                                <span>
                                  {language === 'ro' && 'Hotspot WiFi'}
                                  {language === 'ru' && 'WiFi Хотспот'}
                                  {language === 'en' && 'WiFi Hotspot'}
                                </span>
                                <span className="font-medium text-gray-800">€{extrasPricing.wifiHotspot} × {calculateDays()} {language === 'ro' ? 'zile' : language === 'ru' ? 'дн.' : 'days'}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Total */}
                      <div className="border-t border-gray-300 pt-3 mt-2">
                        <div className="flex justify-between items-baseline">
                          <span className="text-sm font-bold text-gray-800">
                            {language === 'ro' && 'Total de plată:'}
                            {language === 'ru' && 'Итого к оплате:'}
                            {language === 'en' && 'Total Payment:'}
                          </span>
                          <span className="text-2xl font-bold text-[#FE5001]">€{totalPrice}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Book Now Button */}
                    <Button 
                      onClick={handleBookNowClick}
                      className="w-full bg-[#FE5001] hover:bg-[#E54801] text-white py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
                    >
                      {t('bookNow')}
                    </Button>

                    {/* Guest Booking Dialog */}
                    <GuestBookingDialog
                      open={isGuestDialogOpen}
                      onOpenChange={setIsGuestDialogOpen}
                      onContinue={handleGuestBookingContinue}
                    />

                    {/* Confirmation Dialog (for authenticated users and after guest booking) */}
                    <Dialog open={isConfirmationDialogOpen} onOpenChange={setIsConfirmationDialogOpen}>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>
                            {language === 'ro' && 'Rezervare confirmată!'}
                            {language === 'ru' && 'Бронирование подтверждено!'}
                            {language === 'en' && 'Booking Confirmed!'}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="py-6 text-center">
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Shield className="w-8 h-8 text-green-600" />
                          </div>
                          <p className="text-gray-600 mb-6">
                            {language === 'ro' && 'Rezervarea ta pentru '}
                            {language === 'ru' && 'Ваше бронирование на '}
                            {language === 'en' && 'Your booking for '}
                            <strong>{car.name}</strong>
                            {language === 'ro' && ' a fost confirmată!'}
                            {language === 'ru' && ' подтверждено!'}
                            {language === 'en' && ' has been confirmed!'}
                          </p>
                          <Link to="/dashboard">
                            <Button className="bg-[#FE5001] hover:bg-[#E54801]">
                              {language === 'ro' && 'Vezi rezervările'}
                              {language === 'ru' && 'Смотреть бронирования'}
                              {language === 'en' && 'View Bookings'}
                            </Button>
                          </Link>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <div className="flex items-center gap-2 text-xs text-gray-600 pt-3 mt-3 border-t border-gray-300">
                      <Shield className="w-4 h-4 text-[#FE5001]" />
                      <span>
                        {language === 'ro' && (
                          <>
                            Anulare gratuită cu 72h înainte • Suport 24/7 • Mașini asigurate • Consultă{' '}
                            <Link to="/terms" className="text-[#FE5001] hover:text-[#E54801] font-semibold">
                              Termenii și Condițiile
                            </Link>
                          </>
                        )}
                        {language === 'ru' && (
                          <>
                            Бесплатная отмена за 72ч • Поддержка 24/7 • Застрахованные авто • Ознакомьтесь с{' '}
                            <Link to="/terms" className="text-[#FE5001] hover:text-[#E54801] font-semibold">
                              Условиями и Положениями
                            </Link>
                          </>
                        )}
                        {language === 'en' && (
                          <>
                            Free cancellation 72h ahead • 24/7 Support • Insured cars • Check{' '}
                            <Link to="/terms" className="text-[#FE5001] hover:text-[#E54801] font-semibold">
                              Terms & Conditions
                            </Link>
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Left Column - Description & Features */}
          <div className="lg:col-span-3">
            {/* Rental Conditions */}
            <div className="mb-8">
              <RentalConditions compact />
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                {language === 'ro' && 'Descriere'}
                {language === 'ru' && 'Описание'}
                {language === 'en' && 'Description'}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {language === 'ro' && car.descriptionRo}
                {language === 'ru' && car.descriptionRu}
                {language === 'en' && car.descriptionEn}
              </p>
            </div>

            {/* Other Cars Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {language === 'ro' && 'Alte automobile'}
                {language === 'ru' && 'Другие автомобили'}
                {language === 'en' && 'Other Cars'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cars
                  .filter((c) => c.id !== car.id && c.price >= car.price)
                  .sort((a, b) => a.price - b.price)
                  .slice(0, 4)
                  .map((otherCar) => (
                    <Link
                      key={otherCar.id}
                      to={`/cars/${otherCar.slug}`}
                      className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                    >
                      <ImageWithFallback
                        src={otherCar.image}
                        alt={otherCar.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      {/* Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      
                      {/* Text Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <h3 className="font-bold text-lg mb-1 drop-shadow-lg">
                          {otherCar.name}
                        </h3>
                        <div className="flex items-baseline gap-1">
                          <span className="text-sm opacity-90">
                            {language === 'ro' && 'de la'}
                            {language === 'ru' && 'от'}
                            {language === 'en' && 'from'}
                          </span>
                          <span className="text-xl font-bold text-[#FE5001] drop-shadow-lg">
                            €{otherCar.pricePerDay}
                          </span>
                          <span className="text-sm opacity-90">
                            {language === 'ro' && '/zi'}
                            {language === 'ru' && '/день'}
                            {language === 'en' && '/day'}
                          </span>
                        </div>
                      </div>

                      {/* Hover Effect */}
                      <div className="absolute inset-0 border-2 border-[#FE5001] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Gallery Modal */}
      {isGalleryOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          onClick={() => setIsGalleryOpen(false)}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsGalleryOpen(false)}
            className="absolute top-6 right-6 z-50 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Image Counter */}
          <div className="absolute top-6 left-6 z-50 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium">
            {mainImage + 1} / {car.imageUrls.length}
          </div>

          {/* Main Image Container */}
          <div className="relative w-full h-full flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
            <motion.div
              key={mainImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-7xl max-h-full"
            >
              <ImageWithFallback
                src={car.imageUrls?.[mainImage] || car.imageUrls?.[0] || ''}
                alt={`${car.name} ${mainImage + 1}`}
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
            </motion.div>

            {/* Previous Button */}
            {mainImage > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMainImage(mainImage - 1);
                }}
                className="absolute left-6 w-14 h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm"
              >
                <ChevronLeft className="w-8 h-8 text-white" />
              </button>
            )}

            {/* Next Button */}
            {mainImage < car.imageUrls.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMainImage(mainImage + 1);
                }}
                className="absolute right-6 w-14 h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm"
              >
                <ChevronRight className="w-8 h-8 text-white" />
              </button>
            )}
          </div>

          {/* Thumbnail Strip */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 px-6 py-2 overflow-x-auto">
            {(car.imageUrls || []).map((image, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setMainImage(index);
                }}
                className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                  mainImage === index
                    ? 'border-[#FE5001] scale-110'
                    : 'border-white/30 hover:border-white/60'
                }`}
              >
                <ImageWithFallback
                  src={image}
                  alt={`${car.name} thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}