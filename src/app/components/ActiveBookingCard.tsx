import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Trophy, Award, Settings, Fuel, Users, Gauge, Edit3, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAccountBalance } from '../contexts/AccountBalanceContext';
import { Button } from './ui/button';
import { getKmLimitPerDay, getTotalKmLimit } from '../utils/kmLimits';

// Import brand logos
import imgRenaultLogo from 'figma:asset/95f592034f1e70ef86e94a3739c7b1acd90ebb1e.png';
import imgSuzukiLogo from 'figma:asset/a688c4597426a746010a99cdf23d7afd23e4f0c5.png';
import imgToyotaLogo from 'figma:asset/e311ddfc1b6486221d0dc3059c08333a0ca333cd.png';
import imgDaciaLogo from 'figma:asset/1f3ee4fdd7f2ede28f0dd314064aa221c1d0c189.png';
import imgPeugeotLogo from 'figma:asset/62139ee6cf43eae2bc6f6b7b8651f080b26d4654.png';
import imgVolkswagenLogo from 'figma:asset/6bb608b38e57a847662340329496b7312f5becfe.png';
import imgJeepLogo from 'figma:asset/863c667ff28511cbccb0265e6f4e19157f533b2b.png';
import imgKiaLogo from 'figma:asset/0012ff0f6befee5bc38722076a6217fa7463f15b.png';

interface ActiveBooking {
  id: string;
  car: {
    id: string;
    name: string;
    image: string;
    transmission: string;
    fuel: string;
    seats: number;
  };
  startDate: string;
  endDate: string;
  pickupLocation: string;
  dropoffLocation: string;
  totalPrice: number;
  daysCount: number;
  pricePerDay: number;
  bookingDate: string;
}

interface UserStats {
  totalKm: number;
  totalBookings: number;
  loyaltyPoints: number;
  favoriteCar?: string;
  accountBalance?: number;
}

interface ActiveBookingCardProps {
  booking: ActiveBooking;
  userStats?: UserStats;
  onEdit: (booking: ActiveBooking) => void;
  onCancel: (booking: ActiveBooking) => void;
}

export function ActiveBookingCard({ booking, userStats, onEdit, onCancel }: ActiveBookingCardProps) {
  const { language } = useLanguage();
  const { balance } = useAccountBalance();

  // Default user stats if not provided
  const stats = userStats || {
    totalKm: 0,
    totalBookings: 0,
    loyaltyPoints: 0,
    favoriteCar: 'N/A',
    accountBalance: 0.00,
  };

  // Function to get brand logo based on car name
  const getBrandLogo = (carName: string): string | null => {
    const name = carName.toLowerCase();
    if (name.includes('peugeot')) return imgPeugeotLogo;
    if (name.includes('renault')) return imgRenaultLogo;
    if (name.includes('suzuki')) return imgSuzukiLogo;
    if (name.includes('toyota')) return imgToyotaLogo;
    if (name.includes('dacia')) return imgDaciaLogo;
    if (name.includes('volkswagen') || name.includes('vw')) return imgVolkswagenLogo;
    if (name.includes('jeep')) return imgJeepLogo;
    if (name.includes('kia')) return imgKiaLogo;
    return null;
  };

  const translations = {
    ro: {
      pickup: 'Ridicare',
      dropoff: 'Returnare',
      days: 'zile',
      day: 'zi',
      total: 'Total',
      edit: 'Modificare',
      cancel: 'Anulare',
      pricePerDay: 'pe zi',
      myStats: 'Statisticile Mele',
      kmDriven: 'Km Parcurși',
      loyaltyPoints: 'Puncte Loialitate',
      totalRentals: 'Rezervări Totale',
      favoriteCar: 'Mașină Favorită',
      timeUntilPickup: 'Până la ridicare',
      timeUntilReturn: 'Până la returnare',
      daysLabel: 'zile',
      hoursLabel: 'ore',
      minutesLabel: 'minute',
      kmLimit: 'Limită km',
    },
    ru: {
      pickup: 'Получение',
      dropoff: 'Возврат',
      days: 'дней',
      day: 'день',
      total: 'Итого',
      edit: 'Изменить',
      cancel: 'Отменить',
      pricePerDay: 'в день',
      myStats: 'Моя Статистика',
      kmDriven: 'Пройдено Км',
      loyaltyPoints: 'Баллы Лояльности',
      totalRentals: 'Всего Аренд',
      favoriteCar: 'Любимый Авто',
      timeUntilPickup: 'до получения',
      timeUntilReturn: 'до возврата',
      daysLabel: 'дней',
      hoursLabel: 'часов',
      minutesLabel: 'минут',
      kmLimit: 'Лимит км',
    },
    en: {
      pickup: 'Pickup',
      dropoff: 'Drop-off',
      days: 'days',
      day: 'day',
      total: 'Total',
      edit: 'Modify',
      cancel: 'Cancel',
      pricePerDay: 'per day',
      myStats: 'My Stats',
      kmDriven: 'Km Driven',
      loyaltyPoints: 'Loyalty Points',
      totalRentals: 'Total Rentals',
      favoriteCar: 'Favorite Car',
      timeUntilPickup: 'until pickup',
      timeUntilReturn: 'until return',
      daysLabel: 'days',
      hoursLabel: 'hours',
      minutesLabel: 'minutes',
      kmLimit: 'Km Limit',
    },
  };

  const trans = translations[language];

  // Countdown logic
  const [timeRemaining, setTimeRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isPickedUp, setIsPickedUp] = useState(false);

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date();
      const startDate = new Date(booking.startDate);
      const endDate = new Date(booking.endDate);

      // Check if car has been picked up (current time is past start date)
      if (now >= startDate) {
        setIsPickedUp(true);
        // Calculate time until return
        const diff = endDate.getTime() - now.getTime();
        
        if (diff <= 0) {
          setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setTimeRemaining({ days, hours, minutes, seconds });
      } else {
        setIsPickedUp(false);
        // Calculate time until pickup
        const diff = startDate.getTime() - now.getTime();
        
        if (diff <= 0) {
          setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setTimeRemaining({ days, hours, minutes, seconds });
      }
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(interval);
  }, [booking.startDate, booking.endDate]);

  const formatDate = (dateString: string) => {
    // Parse ISO datetime string to avoid timezone issues
    const date = new Date(dateString);
    // For datetime with time component, use local time methods
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day}.${month}, ${hours}:${minutes}`;
  };

  return (
    <div className="grid lg:grid-cols-[380px_1fr] gap-3 max-w-[1200px]">
      {/* LEFT: User Dashboard Stats - Automotive Style */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-[#0A0E1A] rounded-3xl p-6 text-white shadow-2xl border border-white/5 relative overflow-hidden"
      >
        {/* Decorative glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#FE5001]/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-[100px]"></div>
        
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-10 h-10 bg-gradient-to-br from-[#FE5001] to-[#FF6B1A] rounded-lg flex items-center justify-center shadow-lg shadow-[#FE5001]/20">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold tracking-wide">{trans.myStats}</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 relative z-10">
          {/* Km Driven - Large Gauge */}
          <div 
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-4 backdrop-blur-sm"
          >
            <div className="flex items-center justify-center mb-2">
              <div className="relative">
                {/* Outer glow ring */}
                <div className="absolute inset-0 rounded-full blur-md bg-gradient-to-br from-[#FE5001]/20 to-cyan-500/20"></div>
                
                {/* Main circular gauge */}
                <div className="relative w-28 h-28">
                  <svg className="w-28 h-28 transform -rotate-90">
                    {/* Background track */}
                    <circle
                      cx="56"
                      cy="56"
                      r="50"
                      stroke="rgba(255, 255, 255, 0.05)"
                      strokeWidth="6"
                      fill="none"
                    />
                    {/* Gradient Progress */}
                    <circle
                      cx="56"
                      cy="56"
                      r="50"
                      stroke="url(#kmGradient)"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 50}`}
                      strokeDashoffset={`${2 * Math.PI * 50 * (1 - Math.min(stats.totalKm / 10000, 1))}`}
                      strokeLinecap="round"
                      className="transition-all duration-1000 drop-shadow-[0_0_8px_rgba(254,80,1,0.6)]"
                    />
                    <defs>
                      <linearGradient id="kmGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06B6D4" />
                        <stop offset="50%" stopColor="#FE5001" />
                        <stop offset="100%" stopColor="#FF6B1A" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Center content with dot pattern */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center relative">
                      <div className="relative">
                        <div className="text-xs text-cyan-400 mb-1 font-medium tracking-wider">KM</div>
                        <div className="text-2xl font-bold tracking-tight" style={{
                          textShadow: '0 0 20px rgba(254,80,1,0.5)'
                        }}>
                          {stats.totalKm.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xs text-white/60 text-center font-medium">{trans.kmDriven}</div>
          </div>

          {/* Loyalty Points - Medium Gauge */}
          <div 
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-4 backdrop-blur-sm"
          >
            <div className="flex items-center justify-center mb-2">
              <div className="relative w-28 h-28">
                <svg className="w-28 h-28 transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="rgba(254, 80, 1, 0.1)"
                    strokeWidth="6"
                    fill="none"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="url(#loyaltyGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 50}`}
                    strokeDashoffset={`${2 * Math.PI * 50 * (1 - (stats.loyaltyPoints % 100) / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000 drop-shadow-[0_0_6px_rgba(254,80,1,0.5)]"
                  />
                  <defs>
                    <linearGradient id="loyaltyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FE5001" />
                      <stop offset="100%" stopColor="#FF6B1A" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Award className="w-5 h-5 text-[#FE5001] mx-auto mb-1" />
                    <div className="text-2xl font-bold" style={{
                      textShadow: '0 0 15px rgba(254,80,1,0.4)'
                    }}>
                      {stats.loyaltyPoints}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xs text-white/60 text-center font-medium">{trans.loyaltyPoints}</div>
          </div>

          {/* Total Bookings - Medium Gauge */}
          <div 
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-4 backdrop-blur-sm"
          >
            <div className="flex items-center justify-center mb-2">
              <div className="relative w-28 h-28">
                <svg className="w-28 h-28 transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="rgba(96, 165, 250, 0.1)"
                    strokeWidth="6"
                    fill="none"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="#06B6D4"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 50}`}
                    strokeDashoffset={`${2 * Math.PI * 50 * (1 - Math.min(stats.totalBookings / 50, 1))}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000 drop-shadow-[0_0_6px_rgba(6,182,212,0.5)]"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Calendar className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                    <div className="text-2xl font-bold" style={{
                      textShadow: '0 0 15px rgba(6,182,212,0.4)'
                    }}>
                      {stats.totalBookings}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xs text-white/60 text-center font-medium">{trans.totalRentals}</div>
          </div>

          {/* Account Balance - Medium Gauge */}
          <div 
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-4 backdrop-blur-sm"
          >
            <div className="flex items-center justify-center mb-2">
              <div className="relative w-28 h-28">
                <svg className="w-28 h-28 transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="rgba(16, 185, 129, 0.1)"
                    strokeWidth="6"
                    fill="none"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="url(#balanceGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 50}`}
                    strokeDashoffset={`${2 * Math.PI * 50 * (1 - Math.min(balance / 1000, 1))}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000 drop-shadow-[0_0_6px_rgba(16,185,129,0.5)]"
                  />
                  <defs>
                    <linearGradient id="balanceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-500 mb-1" style={{
                      textShadow: '0 0 15px rgba(16,185,129,0.5)'
                    }}>
                      €
                    </div>
                    <div className="text-2xl font-bold" style={{
                      textShadow: '0 0 15px rgba(16,185,129,0.4)'
                    }}>
                      {balance.toFixed(0)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xs text-white/60 text-center font-medium">
              {language === 'ro' && 'Credit Disponibil'}
              {language === 'ru' && 'Доступный Кредит'}
              {language === 'en' && 'Available Credit'}
            </div>
          </div>
        </div>
      </motion.div>

      {/* RIGHT: Active Booking */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-[#0A0E1A] to-[#0F1419] rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative"
      >
        {/* Decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE5001]/5 rounded-full blur-[120px]"></div>
        
        <div className="p-3 sm:p-5 flex flex-col h-full relative z-10">
          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 flex-1">
            {/* LEFT: Car Image */}
            <div className="w-full lg:w-[420px] h-[240px] sm:h-[280px] lg:h-auto flex-shrink-0 lg:self-stretch">
              <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black rounded-xl lg:rounded-2xl overflow-hidden border border-white/5 shadow-xl relative">
                <img
                  src={booking.car.image}
                  alt={booking.car.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* RIGHT: Info */}
            <div className="flex-1 flex flex-col">
              {/* Active Badge - Above Title */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-500 text-white px-3 py-1.5 rounded-lg mb-3 shadow-lg shadow-green-500/20 w-fit">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-xs font-bold uppercase tracking-wide">
                  {language === 'ro' ? 'Rezervare Activă' : language === 'ru' ? 'Активная Бронь' : 'Active Booking'}
                </span>
              </div>
              
              {/* Car Name & Specs */}
              <div className="mb-4">
                <h3 className="text-xl sm:text-2xl font-bold mb-3 text-white" style={{
                  textShadow: '0 0 20px rgba(254,80,1,0.2)'
                }}>{booking.car.name}</h3>
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-lg px-3 py-2 text-xs border border-white/10">
                    <Settings className="w-4 h-4 text-[#FE5001]" />
                    <span className="font-semibold text-white">{booking.car.transmission}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-lg px-3 py-2 text-xs border border-white/10">
                    <Fuel className="w-4 h-4 text-cyan-400" />
                    <span className="font-semibold text-white">{booking.car.fuel}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-lg px-3 py-2 text-xs border border-white/10">
                    <Users className="w-4 h-4 text-cyan-400" />
                    <span className="font-semibold text-white">{booking.car.seats}</span>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="mb-4">
                <div className="flex flex-col gap-3 sm:gap-4">
                  {/* Pickup */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                      <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">{trans.pickup}</div>
                      <div className="text-sm sm:text-base font-bold text-white">{formatDate(booking.startDate)}</div>
                    </div>
                    <span className="text-xs font-medium text-white/50 line-clamp-2 block">{booking.pickupLocation}</span>
                  </div>

                  {/* Dropoff */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                      <div className="text-xs font-bold text-red-400 uppercase tracking-wider">{trans.dropoff}</div>
                      <div className="text-sm sm:text-base font-bold text-white">{formatDate(booking.endDate)}</div>
                    </div>
                    <span className="text-xs font-medium text-white/50 line-clamp-2 block">{booking.dropoffLocation}</span>
                  </div>
                </div>
              </div>

              {/* Price Section */}
              <div className="bg-gradient-to-r from-[#FE5001] to-[#FF6B1A] rounded-xl lg:rounded-2xl p-3 sm:p-4 shadow-2xl shadow-[#FE5001]/20 border border-[#FF6B1A]/30">
                {/* Countdown Timer - Simple */}
                <div className="mb-2 sm:mb-3 text-white/90 text-xs sm:text-sm">
                  <span className="font-medium">
                    {isPickedUp ? trans.timeUntilReturn : trans.timeUntilPickup}: {timeRemaining.days}d {timeRemaining.hours}h {timeRemaining.minutes}m
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-3">
                  <div className="flex items-baseline gap-2 sm:gap-3">
                    <div className="text-xs text-white/80 uppercase tracking-wider font-bold">{trans.total}</div>
                    <div className="text-xl sm:text-2xl font-bold text-white">€{booking.totalPrice}</div>
                  </div>
                  <div className="text-xs text-white/70">
                    €{booking.pricePerDay} × {booking.daysCount} {booking.daysCount === 1 ? trans.day : trans.days}
                  </div>
                </div>

                {/* Kilometrage Limit Info */}
                <div className="mb-3 pb-3 border-t border-white/20 pt-3">
                  <div className="flex items-center gap-2 text-white/90">
                    <Gauge className="w-4 h-4 flex-shrink-0" />
                    <div className="text-xs">
                      <span className="font-semibold">{trans.kmLimit || 'Limită km'}:</span> {getKmLimitPerDay(booking.daysCount)} km/zi
                      <span className="text-white/60"> ({getTotalKmLimit(booking.daysCount).toLocaleString()} km total)</span>
                    </div>
                  </div>
                  {booking.daysCount > 15 && (
                    <div className="text-[10px] text-white/50 mt-1 ml-6">
                      {language === 'ro' && '💡 Limită redusă pentru închiriere lungă'}
                      {language === 'ru' && '💡 Сниженный лимит для долгосрочной аренды'}
                      {language === 'en' && '💡 Reduced limit for long-term rental'}
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Button
                    onClick={() => onEdit(booking)}
                    className="bg-white text-[#FE5001] hover:bg-[#FE5001] hover:text-white hover:ring-2 hover:ring-white h-10 sm:h-11 px-4 sm:px-6 font-bold shadow-lg flex-1 rounded-xl transition-all text-sm sm:text-base"
                  >
                    <Edit3 className="w-4 h-4 mr-1.5" />
                    {trans.edit}
                  </Button>
                  <Button
                    onClick={() => onCancel(booking)}
                    className="bg-red-500 text-white hover:bg-red-600 hover:text-white hover:ring-2 hover:ring-red-600 h-10 sm:h-11 px-4 sm:px-6 font-bold shadow-lg flex-1 rounded-xl transition-all text-sm sm:text-base"
                  >
                    <X className="w-4 h-4 mr-1.5" />
                    {trans.cancel}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}