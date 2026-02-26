import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, AlertCircle, Edit3, Clock, ChevronDown, Car } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAccountBalance } from '../contexts/AccountBalanceContext';
import { useCars } from '../contexts/CarsContext';
import { Button } from './ui/button';
import { DatePicker } from './DatePicker';
import { useState, useEffect } from 'react';
import { PaymentModal } from './PaymentModal';

interface Booking {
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

interface EditBookingModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (updatedBooking: any) => void;
}

export function EditBookingModal({ booking, isOpen, onClose, onConfirm }: EditBookingModalProps) {
  const { language } = useLanguage();
  const { balance, addToBalance, deductFromBalance } = useAccountBalance();
  const { cars: carsFromContext } = useCars();
  
  // Map cars to include image and price from new format
  const cars = carsFromContext.map(car => ({
    id: car.id,
    name: car.name,
    image: car.imageUrls?.[0] || '',
    transmission: car.transmission,
    fuel: car.fuel,
    seats: car.seats,
    price: car.pricePerDay,
  }));

  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [returnTime, setReturnTime] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [returnLocation, setReturnLocation] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [returnAddress, setReturnAddress] = useState('');
  const [selectedCarId, setSelectedCarId] = useState('');
  const [showCarSelector, setShowCarSelector] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Populate fields when booking changes
  useEffect(() => {
    if (booking) {
      const formatToDateOnly = (isoString: string) => {
        const date = new Date(isoString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };

      const formatToTimeOnly = (isoString: string) => {
        const date = new Date(isoString);
        const hours = String(date.getHours()).padStart(2, '0');
        return `${hours}:00`;
      };

      setPickupDate(formatToDateOnly(booking.startDate));
      setPickupTime(formatToTimeOnly(booking.startDate));
      setReturnDate(formatToDateOnly(booking.endDate));
      setReturnTime(formatToTimeOnly(booking.endDate));
      setPickupLocation(booking.pickupLocation);
      setReturnLocation(booking.dropoffLocation);
      setSelectedCarId(booking.car.id);
    }
  }, [booking]);

  const translations = {
    ro: {
      title: 'Modifică Rezervarea',
      changeFee: 'Taxă de Modificare',
      changeInfo: 'Pentru modificarea rezervării se percepe o taxă de 10% din valoarea totală.',
      currentBooking: 'Rezervare Curentă',
      newDetails: 'Detalii Noi',
      pickupDate: 'Data Ridicare',
      returnDate: 'Data Returnare',
      location: 'Locație',
      originalPrice: 'Preț Original',
      fee: 'Taxă Modificare (10%)',
      newTotal: 'Total de Plată',
      cancel: 'Anulează',
      confirm: 'Confirmă Modificarea',
      selectDates: 'Selectează datele și locația pentru noua rezervare',
      changeCar: 'Schimbă Automobilul',
      selectCar: 'Selectează un alt automobil disponibil',
      currentCar: 'Automobil Curent',
      perDay: '/zi',
      days: 'zile',
      newCarPrice: 'Preț Nou Automobil',
      pricePerDayLabel: 'Preț/zi',
    },
    ru: {
      title: 'Изменить Бронирование',
      changeFee: 'Плата за Изменение',
      changeInfo: 'За изменение бронирования взимается плата в размере 10% от общей стоимости.',
      currentBooking: 'Текущее Бронирование',
      newDetails: 'Новые Данные',
      pickupDate: 'Дата Получения',
      returnDate: 'Дата Возврата',
      location: 'Место',
      originalPrice: 'Первоначальная Цена',
      fee: 'Плата за Изменение (10%)',
      newTotal: 'Итого к Оплате',
      cancel: 'Отмена',
      confirm: 'Подтвердить Изменение',
      selectDates: 'Выберите даты и место для нового бронирования',
      changeCar: 'Сменить Автомобиль',
      selectCar: 'Выберите другой доступный автомобиль',
      currentCar: 'Текущий Автомобиль',
      perDay: '/день',
      days: 'дней',
      newCarPrice: 'Новая Цена Автомобиля',
      pricePerDayLabel: 'Цена/день',
    },
    en: {
      title: 'Edit Booking',
      changeFee: 'Change Fee',
      changeInfo: 'A 10% change fee applies to the total booking value.',
      currentBooking: 'Current Booking',
      newDetails: 'New Details',
      pickupDate: 'Pickup Date',
      returnDate: 'Return Date',
      location: 'Location',
      originalPrice: 'Original Price',
      fee: 'Change Fee (10%)',
      newTotal: 'Total to Pay',
      cancel: 'Cancel',
      confirm: 'Confirm Changes',
      selectDates: 'Select dates and location for the new booking',
      changeCar: 'Change Car',
      selectCar: 'Select another available car',
      currentCar: 'Current Car',
      perDay: '/day',
      days: 'days',
      newCarPrice: 'New Car Price',
      pricePerDayLabel: 'Price/day',
    },
  };

  const trans = translations[language];

  if (!booking) return null;

  // Find selected car
  const selectedCar = cars.find(car => car.id === selectedCarId) || booking.car;

  // Calculate days between dates
  const calculateDays = () => {
    if (!pickupDate || !returnDate) return booking.daysCount;
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1;
  };

  const newDaysCount = calculateDays();
  const newBasePrice = selectedCar.price * newDaysCount;
  const changeFee = Math.round(booking.totalPrice * 0.1);
  const newTotal = newBasePrice + changeFee;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ro' ? 'ro-RO' : language === 'ru' ? 'ru-RU' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleConfirm = () => {
    // Calculate the price difference (without change fee for credit calculation)
    const oldBasePrice = booking.totalPrice;
    const priceDifference = newTotal - oldBasePrice;
    
    if (priceDifference > 0) {
      // Price increased - deduct from account balance first, then pay the rest
      const amountToDeduct = Math.min(balance, priceDifference);
      if (amountToDeduct > 0) {
        deductFromBalance(amountToDeduct);
      }
      
      const remainingAmount = priceDifference - amountToDeduct;
      
      if (remainingAmount > 0) {
        // Still need to pay - show payment modal
        setShowPaymentModal(true);
      } else {
        // Fully covered by account balance
        onConfirm({
          ...booking,
          car: {
            id: selectedCar.id,
            name: selectedCar.name,
            image: selectedCar.images[0],
            transmission: selectedCar.transmission,
            fuel: selectedCar.fuel,
            seats: selectedCar.seats,
          },
          startDate: `${pickupDate}T${pickupTime}:00`,
          endDate: `${returnDate}T${returnTime}:00`,
          pickupLocation: pickupLocation || booking.pickupLocation,
          dropoffLocation: returnLocation || booking.dropoffLocation,
          totalPrice: newTotal,
          daysCount: newDaysCount,
          pricePerDay: selectedCar.price,
          changeFee,
        });
        onClose();
      }
    } else if (priceDifference < 0) {
      // Price decreased - add difference to account balance
      const refundAmount = Math.abs(priceDifference);
      addToBalance(refundAmount);
      
      onConfirm({
        ...booking,
        car: {
          id: selectedCar.id,
          name: selectedCar.name,
          image: selectedCar.images[0],
          transmission: selectedCar.transmission,
          fuel: selectedCar.fuel,
          seats: selectedCar.seats,
        },
        startDate: `${pickupDate}T${pickupTime}:00`,
        endDate: `${returnDate}T${returnTime}:00`,
        pickupLocation: pickupLocation || booking.pickupLocation,
        dropoffLocation: returnLocation || booking.dropoffLocation,
        totalPrice: newTotal,
        daysCount: newDaysCount,
        pricePerDay: selectedCar.price,
        changeFee,
      });
      onClose();
    } else {
      // Price stayed the same
      onConfirm({
        ...booking,
        car: {
          id: selectedCar.id,
          name: selectedCar.name,
          image: selectedCar.images[0],
          transmission: selectedCar.transmission,
          fuel: selectedCar.fuel,
          seats: selectedCar.seats,
        },
        startDate: `${pickupDate}T${pickupTime}:00`,
        endDate: `${returnDate}T${returnTime}:00`,
        pickupLocation: pickupLocation || booking.pickupLocation,
        dropoffLocation: returnLocation || booking.dropoffLocation,
        totalPrice: newTotal,
        daysCount: newDaysCount,
        pricePerDay: selectedCar.price,
        changeFee,
      });
      onClose();
    }
  };

  const handlePaymentSuccess = () => {
    // Payment successful - confirm the booking changes
    onConfirm({
      ...booking,
      car: {
        id: selectedCar.id,
        name: selectedCar.name,
        image: selectedCar.images[0],
        transmission: selectedCar.transmission,
        fuel: selectedCar.fuel,
        seats: selectedCar.seats,
      },
      startDate: `${pickupDate}T${pickupTime}:00`,
      endDate: `${returnDate}T${returnTime}:00`,
      pickupLocation: pickupLocation || booking.pickupLocation,
      dropoffLocation: returnLocation || booking.dropoffLocation,
      totalPrice: newTotal,
      daysCount: newDaysCount,
      pricePerDay: selectedCar.price,
      changeFee,
    });
    setShowPaymentModal(false);
    onClose();
  };

  const getPaymentReason = () => {
    if (language === 'ro') return 'Diferență preț pentru modificare rezervare';
    if (language === 'ru') return 'Разница в цене за изменение бронирования';
    return 'Price difference for booking modification';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto pointer-events-auto"
            >
              {/* Header */}
              <div className="sticky top-0 z-10 bg-gradient-to-r from-[#FE5001] to-orange-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <Edit3 className="w-6 h-6" />
                  <h2 className="text-xl font-bold">{trans.title}</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-5">
                {/* Warning */}
                <div className="bg-orange-50 border-l-4 border-[#FE5001] p-3 rounded-lg">
                  <div className="flex gap-2">
                    <AlertCircle className="w-4 h-4 text-[#FE5001] flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-[#FE5001] text-sm mb-0.5">{trans.changeFee}</h3>
                      <p className="text-xs text-foreground">{trans.changeInfo}</p>
                    </div>
                  </div>
                </div>

                {/* Two Column Layout: Car Info + Current Booking */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Car Info */}
                  <div className="relative p-3 bg-secondary rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-24 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden">
                        <img
                          src={selectedCar.image}
                          alt={selectedCar.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-base mb-1">{selectedCar.name}</h3>
                        <p className="text-xs text-muted-foreground">
                          {selectedCar.transmission} • {selectedCar.fuel} • {selectedCar.seats} {language === 'ro' ? 'locuri' : language === 'ru' ? 'мест' : 'seats'}
                        </p>
                      </div>
                    </div>
                    
                    {/* Change Car Button */}
                    <Button
                      onClick={() => setShowCarSelector(!showCarSelector)}
                      variant="outline"
                      size="sm"
                      className="absolute top-2 right-2 h-7 px-2 text-xs"
                    >
                      <Edit3 className="w-3 h-3 mr-1" />
                      {language === 'ro' && 'Modifică'}
                      {language === 'ru' && 'Изменить'}
                      {language === 'en' && 'Change'}
                    </Button>

                    {/* Car Selector Dropdown */}
                    {showCarSelector && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-border space-y-2 max-h-48 overflow-y-auto"
                      >
                        {cars.map((car) => (
                          <div
                            key={car.id}
                            onClick={() => {
                              setSelectedCarId(car.id);
                              setShowCarSelector(false);
                            }}
                            className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
                              selectedCarId === car.id
                                ? 'bg-orange-100 border-2 border-[#FE5001]'
                                : 'bg-white border-2 border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <img
                              src={car.image}
                              alt={car.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-xs truncate">{car.name}</h4>
                              <p className="text-[10px] text-muted-foreground">
                                {car.transmission} • {car.fuel}
                              </p>
                            </div>
                            <span className="text-[#FE5001] font-bold text-xs whitespace-nowrap">€{car.price}/zi</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  {/* Current Booking Details */}
                  <div className="p-3 bg-secondary rounded-xl">
                    <h3 className="font-semibold mb-2 text-muted-foreground text-xs uppercase tracking-wide">{trans.currentBooking}</h3>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-start gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#FE5001] mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-medium">{formatDate(booking.startDate)}</div>
                          <div className="text-muted-foreground">→ {formatDate(booking.endDate)}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#FE5001] mt-0.5 flex-shrink-0" />
                        <div className="font-medium">{booking.pickupLocation}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* New Details Form */}
                <div>
                  <h3 className="font-semibold mb-2 text-sm">{trans.newDetails}</h3>
                  <p className="text-xs text-muted-foreground mb-4">{trans.selectDates}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Pickup Section */}
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-5 h-5 bg-[#FE5001] text-white rounded-full flex items-center justify-center font-bold text-xs">
                          1
                        </div>
                        <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">
                          {language === 'ro' && 'Ridicare'}
                          {language === 'ru' && 'Получение'}
                          {language === 'en' && 'Pick-up'}
                        </h4>
                      </div>

                      <div className="space-y-3">
                        {/* Pickup Location */}
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            <MapPin className="w-3 h-3 inline mr-1" />
                            {language === 'ro' && 'Locație'}
                            {language === 'ru' && 'Место'}
                            {language === 'en' && 'Location'}
                          </label>
                          <div className="relative">
                            <select
                              value={pickupLocation}
                              onChange={(e) => setPickupLocation(e.target.value)}
                              className="w-full pl-3 pr-8 py-2.5 text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] appearance-none bg-white cursor-pointer font-medium transition-all"
                            >
                              <option value="Aeroportul Internațional Chișinău">
                                {language === 'ro' && 'Aeroportul Internațional Chișinău'}
                                {language === 'ru' && 'Международный аэропорт Кишинэу'}
                                {language === 'en' && 'Chișinău International Airport'}
                              </option>
                              <option value="Chișinău Centru">
                                {language === 'ro' && 'Chișinău Centru'}
                                {language === 'ru' && 'Кишинёв Центр'}
                                {language === 'en' && 'Chișinău Center'}
                              </option>
                              <option value="Oficiul Rent AutoPark">
                                {language === 'ro' && 'Oficiul Rent AutoPark'}
                                {language === 'ru' && 'Офис Rent AutoPark'}
                                {language === 'en' && 'Rent AutoPark Office'}
                              </option>
                              <option value="delivery">
                                {language === 'ro' && 'Livrare la adresă (indică)'}
                                {language === 'ru' && 'Доставка по адресу (укажите)'}
                                {language === 'en' && 'Delivery to address (specify)'}
                              </option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* Delivery Address (conditional) */}
                        {pickupLocation === 'delivery' && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                              {language === 'ro' && 'Adresa de livrare'}
                              {language === 'ru' && 'Адрес доставки'}
                              {language === 'en' && 'Delivery address'}
                            </label>
                            <input
                              type="text"
                              value={deliveryAddress}
                              onChange={(e) => setDeliveryAddress(e.target.value)}
                              placeholder={
                                language === 'ro' ? 'Str. Exemple nr. 123, Chișinău' :
                                language === 'ru' ? 'Ул. Пример 123, Кишинёв' :
                                'Example St. 123, Chișinău'
                              }
                              className="w-full px-3 py-2.5 text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] transition-all"
                            />
                          </motion.div>
                        )}

                        {/* Pickup Date & Time */}
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                              <Calendar className="w-3 h-3 inline mr-1" />
                              {language === 'ro' && 'Data'}
                              {language === 'ru' && 'Дата'}
                              {language === 'en' && 'Date'}
                            </label>
                            <DatePicker
                              value={pickupDate}
                              onChange={(date) => setPickupDate(date)}
                              minDate={new Date().toISOString().split('T')[0]}
                              language={language}
                              compact={true}
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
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

                    {/* Return Section */}
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-5 h-5 bg-[#FE5001] text-white rounded-full flex items-center justify-center font-bold text-xs">
                          2
                        </div>
                        <h4 className="text-xs font-bold text-foreground uppercase tracking-wide">
                          {language === 'ro' && 'Returnare'}
                          {language === 'ru' && 'Возврат'}
                          {language === 'en' && 'Return'}
                        </h4>
                      </div>

                      <div className="space-y-3">
                        {/* Return Location */}
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            <MapPin className="w-3 h-3 inline mr-1" />
                            {language === 'ro' && 'Locație'}
                            {language === 'ru' && 'Место'}
                            {language === 'en' && 'Location'}
                          </label>
                          <div className="relative">
                            <select
                              value={returnLocation}
                              onChange={(e) => setReturnLocation(e.target.value)}
                              className="w-full pl-3 pr-8 py-2.5 text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] appearance-none bg-white cursor-pointer font-medium transition-all"
                            >
                              <option value="Aeroportul Internațional Chișinău">
                                {language === 'ro' && 'Aeroportul Internațional Chișinău'}
                                {language === 'ru' && 'Международный аэропорт Кишинэу'}
                                {language === 'en' && 'Chișinău International Airport'}
                              </option>
                              <option value="Chișinău Centru">
                                {language === 'ro' && 'Chișinău Centru'}
                                {language === 'ru' && 'Кишинёв Центр'}
                                {language === 'en' && 'Chișinău Center'}
                              </option>
                              <option value="Oficiul Rent AutoPark">
                                {language === 'ro' && 'Oficiul Rent AutoPark'}
                                {language === 'ru' && 'Офис Rent AutoPark'}
                                {language === 'en' && 'Rent AutoPark Office'}
                              </option>
                              <option value="return">
                                {language === 'ro' && 'Returnare la adresă (indică)'}
                                {language === 'ru' && 'Возврат по адресу (укажите)'}
                                {language === 'en' && 'Return to address (specify)'}
                              </option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* Return Address (conditional) */}
                        {returnLocation === 'return' && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                              {language === 'ro' && 'Adresa de returnare'}
                              {language === 'ru' && 'Адрес возврата'}
                              {language === 'en' && 'Return address'}
                            </label>
                            <input
                              type="text"
                              value={returnAddress}
                              onChange={(e) => setReturnAddress(e.target.value)}
                              placeholder={
                                language === 'ro' ? 'Str. Exemple nr. 123, Chișinău' :
                                language === 'ru' ? 'Ул. Пример 123, Кишинёв' :
                                'Example St. 123, Chișinău'
                              }
                              className="w-full px-3 py-2.5 text-xs border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-[#FE5001] transition-all"
                            />
                          </motion.div>
                        )}

                        {/* Return Date & Time */}
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
                              <Calendar className="w-3 h-3 inline mr-1" />
                              {language === 'ro' && 'Data'}
                              {language === 'ru' && 'Дата'}
                              {language === 'en' && 'Date'}
                            </label>
                            <DatePicker
                              value={returnDate}
                              onChange={(date) => setReturnDate(date)}
                              minDate={pickupDate || new Date().toISOString().split('T')[0]}
                              language={language}
                              compact={true}
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1.5">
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
                </div>

                {/* Price Breakdown */}
                <div className="bg-gradient-to-br from-gray-50 to-orange-50 rounded-xl p-4 space-y-2 border border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{trans.originalPrice}</span>
                    <span className="font-semibold">€{booking.totalPrice}</span>
                  </div>
                  <div className="border-t border-gray-300 pt-2 pb-1">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>{selectedCar.name} ({trans.pricePerDayLabel}: €{selectedCar.price})</span>
                      <span>×{newDaysCount} {trans.days}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{trans.newCarPrice}</span>
                      <span className="font-semibold">€{newBasePrice}</span>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{trans.fee}</span>
                    <span className="font-semibold text-[#FE5001]">€{changeFee}</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between items-center">
                    <span className="font-bold">{trans.newTotal}</span>
                    <span className="font-bold text-[#FE5001] text-xl">€{newTotal}</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-white border-t border-border px-6 py-4 flex gap-3 rounded-b-2xl">
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="flex-1"
                >
                  {trans.cancel}
                </Button>
                <Button
                  onClick={handleConfirm}
                  className="flex-1 bg-[#FE5001] hover:bg-[#E54801]"
                >
                  {trans.confirm}
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Payment Modal */}
          <PaymentModal
            isOpen={showPaymentModal}
            onClose={() => setShowPaymentModal(false)}
            onSuccess={handlePaymentSuccess}
            amount={Math.max(0, (newTotal - booking.totalPrice) - balance)}
            reason={getPaymentReason()}
          />
        </>
      )}
    </AnimatePresence>
  );
}