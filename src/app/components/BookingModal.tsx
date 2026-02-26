import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, Clock, ChevronDown, Check, ShieldCheck, Gauge } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useAccountBalance } from '../contexts/AccountBalanceContext';
import { useBooking } from '../contexts/BookingContext';
import { useCars } from '../contexts/CarsContext';
import { Button } from './ui/button';
import { DatePicker } from './DatePicker';
import { getKmLimitPerDay, getTotalKmLimit } from '../utils/kmLimits';

export function BookingModal() {
  const { language, t } = useLanguage();
  const { user } = useAuth();
  const { balance, deductFromBalance } = useAccountBalance();
  const { getCarBookedDates, isCarAvailable } = useCars();
  const {
    currentBooking,
    setCurrentBooking,
    isBookingModalOpen,
    closeBookingModal,
    openAccountModal,
    openPaymentModal,
  } = useBooking();

  // Removed step system - showing everything at once
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    birthDate: '',
    pickupLocation: 'office',
    deliveryAddress: '',
    returnLocation: 'office',
    returnDeliveryAddress: '',
    pickupDate: '',
    returnDate: '',
    pickupTime: '10:00',
    returnTime: '10:00',
    childSeat: false,
    additionalDriver: false,
    extraInsurance: false,
    wifiHotspot: false,
    createAccount: false,
    password: '',
    confirmPassword: '',
  });

  // Pre-fill cu datele utilizatorului dacă este logat
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      }));
    }
  }, [user]);

  // Reset formData când modal se deschide
  useEffect(() => {
    if (isBookingModalOpen) {
      // Reset form data to initial values
      setFormData({
        fullName: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        birthDate: '',
        pickupLocation: 'office',
        deliveryAddress: '',
        returnLocation: 'office',
        returnDeliveryAddress: '',
        pickupDate: '',
        returnDate: '',
        pickupTime: '10:00',
        returnTime: '10:00',
        childSeat: false,
        additionalDriver: false,
        extraInsurance: false,
        wifiHotspot: false,
        createAccount: false,
        password: '',
        confirmPassword: '',
      });
    }
  }, [isBookingModalOpen, user]);

  const calculateDays = () => {
    if (!formData.pickupDate || !formData.returnDate) return 0;
    const pickup = new Date(formData.pickupDate);
    const returnD = new Date(formData.returnDate);
    const diff = returnD.getTime() - pickup.getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  };

  // Extras pricing
  const extrasPricing = {
    childSeat: 45,
    additionalDriver: 10,
    extraInsurance: 15,
    wifiHotspot: 3,
  };

  const calculateExtrasTotal = (days: number) => {
    let total = 0;
    if (formData.childSeat) total += extrasPricing.childSeat;
    if (formData.additionalDriver) total += extrasPricing.additionalDriver * days;
    if (formData.extraInsurance) total += extrasPricing.extraInsurance * days;
    if (formData.wifiHotspot) total += extrasPricing.wifiHotspot * days;
    return total;
  };

  const calculateTotalPrice = () => {
    if (!currentBooking) return 0;
    const days = calculateDays();
    const carTotal = currentBooking.carPrice * days;
    const extrasTotal = calculateExtrasTotal(days);
    return carTotal + extrasTotal;
  };

  // Get price per day based on number of days (pricing tiers)
  const getPricePerDay = (days: number) => {
    if (!currentBooking) return 0;
    const basePrice = currentBooking.carPrice;
    
    if (days >= 35 && days <= 60) return Math.round(basePrice * 0.7); // 70% of base price
    if (days >= 21 && days <= 30) return Math.round(basePrice * 0.75); // 75% of base price
    if (days >= 11 && days <= 20) return Math.round(basePrice * 0.85); // 85% of base price
    if (days >= 6 && days <= 10) return Math.round(basePrice * 0.9); // 90% of base price
    return basePrice; // 3-5 days: full price
  };

  // Check if user is at tier boundary and calculate savings suggestion
  const getSavingsSuggestion = () => {
    const days = calculateDays();
    if (!currentBooking) return null;
    const basePrice = currentBooking.carPrice;
    
    // Define tier boundaries
    const tierBoundaries = [
      { maxDays: 5, currentPrice: basePrice, nextDays: 6, nextPrice: Math.round(basePrice * 0.9) },
      { maxDays: 10, currentPrice: Math.round(basePrice * 0.9), nextDays: 11, nextPrice: Math.round(basePrice * 0.85) },
      { maxDays: 20, currentPrice: Math.round(basePrice * 0.85), nextDays: 21, nextPrice: Math.round(basePrice * 0.75) },
      { maxDays: 30, currentPrice: Math.round(basePrice * 0.75), nextDays: 35, nextPrice: Math.round(basePrice * 0.7) },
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

  const getLocationLabel = (location: string) => {
    switch (location) {
      case 'office':
        return t('rentAutoParkOffice');
      case 'chisinau_airport':
        return t('airportChisinau');
      case 'delivery':
        return t('deliveryToAddress');
      default:
        return '';
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    // Parse directly from YYYY-MM-DD format to avoid timezone issues
    const [year, month, day] = dateString.split('-');
    return `${day}.${month}.${year}`;
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validare: verifică dacă datele sunt completate
    if (!formData.pickupDate || !formData.returnDate) {
      alert(language === 'ro' ? 'Te rog completează datele de ridicare și returnare!' : language === 'ru' ? 'Пожалуйста, заполните даты получения и возврата!' : 'Please fill in pickup and return dates!');
      return;
    }

    // Actualizează booking-ul cu datele formularului
    if (currentBooking) {
      const pickupLocationText =
        formData.pickupLocation === 'delivery'
          ? `${t('deliveryToAddress')}: ${formData.deliveryAddress}`
          : getLocationLabel(formData.pickupLocation);

      const returnLocationText =
        formData.returnLocation === 'delivery'
          ? `${t('deliveryToAddress')}: ${formData.returnDeliveryAddress}`
          : getLocationLabel(formData.returnLocation);

      setCurrentBooking({
        ...currentBooking,
        fullName: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        pickupLocation: pickupLocationText,
        returnLocation: returnLocationText,
        pickupDate: formData.pickupDate,
        returnDate: formData.returnDate,
        totalDays: calculateDays(),
        totalPrice: calculateTotalPrice(),
      });
    }

    closeBookingModal();

    // Dacă utilizatorul NU este logat, deschide modal de creare cont
    if (!user) {
      openAccountModal();
    } else {
      // Dacă este logat, mergi direct la plată
      openPaymentModal();
    }
  };

  if (!isBookingModalOpen || !currentBooking) return null;

  const totalDays = calculateDays();
  const totalPrice = calculateTotalPrice();

  // Find the current car to get booked periods
  const currentCar = cars.find(car => car.name === currentBooking.carName);
  const bookedPeriods = currentCar?.bookedPeriods || [];

  // Mock pricing tiers pentru demo
  const pricingTiers = [
    { days: '3-5', price: currentBooking.carPrice },
    { days: '6-10', price: Math.round(currentBooking.carPrice * 0.9) },
    { days: '11-20', price: Math.round(currentBooking.carPrice * 0.85) },
    { days: '21-30', price: Math.round(currentBooking.carPrice * 0.75) },
    { days: '35-60', price: Math.round(currentBooking.carPrice * 0.7) },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeBookingModal}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={closeBookingModal}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          {/* Form */}
          <form onSubmit={handleStep1Submit} className="p-6 space-y-4">
            {/* Header cu Title + Pricing Tiers */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <h2 className="text-[20px] sm:text-[22px] font-bold text-[#222]">
                  {language === 'ro' && 'Rezervă acum'}
                  {language === 'ru' && 'Забронировать'}
                  {language === 'en' && 'Book Now'}
                </h2>
              </div>
              
              <div className="flex flex-col gap-2">
                  <div className="text-xs text-gray-500">
                    {language === 'ro' && 'Prețuri pe zile (perioada minimă de chirie - 3 zile)'}
                    {language === 'ru' && 'Цены по дням (минимальный срок аренды - 3 дня)'}
                    {language === 'en' && 'Pricing by days (minimum rental period - 3 days)'}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pricingTiers.map((tier, index) => (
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

              {/* Booking Details */}

            {/* Booking Details */}
                {/* Grid 2 coloane pentru desktop, stack pentru mobile */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Section 1: RIDICARE */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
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
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {/* Pickup Location */}
                        <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          <MapPin className="w-3 h-3 inline mr-1" />
                          {t('pickupLocation')}
                        </label>
                        <div className="relative">
                          <select
                            value={formData.pickupLocation}
                            onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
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
                            value={formData.pickupDate}
                            onChange={(date) => setFormData({ ...formData, pickupDate: date })}
                            minDate={new Date().toISOString().split('T')[0]}
                            language={language}
                            compact={true}
                            bookedPeriods={bookedPeriods}
                          />
                        </div>
                      </div>

                      {/* Row 2: Delivery Address (conditional) + Pickup Time */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {/* Delivery Address (conditional) */}
                        {formData.pickupLocation === 'delivery' ? (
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
                              value={formData.deliveryAddress}
                              onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                              placeholder={t('deliveryAddressPlaceholder')}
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
                            value={formData.pickupTime}
                            onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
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
                    <div className="flex items-center gap-2 mb-3">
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
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
                            value={formData.returnLocation}
                            onChange={(e) => setFormData({ ...formData, returnLocation: e.target.value })}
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
                            value={formData.returnDate}
                            onChange={(date) => setFormData({ ...formData, returnDate: date })}
                            minDate={formData.pickupDate || new Date().toISOString().split('T')[0]}
                            language={language}
                            compact={true}
                          />
                        </div>
                      </div>

                      {/* Row 2: Return Delivery Address (conditional) + Return Time */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {/* Return Delivery Address (conditional) */}
                        {formData.returnLocation === 'delivery' ? (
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
                              value={formData.returnDeliveryAddress}
                              onChange={(e) => setFormData({ ...formData, returnDeliveryAddress: e.target.value })}
                              placeholder={t('deliveryAddressPlaceholder')}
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
                            value={formData.returnTime}
                            onChange={(e) => setFormData({ ...formData, returnTime: e.target.value })}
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

                {/* Section 3: EXTRAS (Full Width) */}
                <div className="mt-6">
                  <div className="flex items-center gap-2 mb-3">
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
                            formData.childSeat ? 'bg-[#FE5001] border-[#FE5001]' : 'border-gray-300 group-hover:border-[#FE5001]'
                          }`}>
                            {formData.childSeat && <Check className="w-3 h-3 text-white" />}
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
                          checked={formData.childSeat}
                          onChange={(e) => setFormData({ ...formData, childSeat: e.target.checked })}
                          className="sr-only"
                        />
                      </label>

                      {/* Additional Driver */}
                      <label className="flex items-center justify-between p-2.5 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FE5001] transition-all group">
                        <div className="flex items-center gap-2">
                          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                            formData.additionalDriver ? 'bg-[#FE5001] border-[#FE5001]' : 'border-gray-300 group-hover:border-[#FE5001]'
                          }`}>
                            {formData.additionalDriver && <Check className="w-3 h-3 text-white" />}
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
                          checked={formData.additionalDriver}
                          onChange={(e) => setFormData({ ...formData, additionalDriver: e.target.checked })}
                          className="sr-only"
                        />
                      </label>

                      {/* Extra Insurance */}
                      <label className="flex items-center justify-between p-2.5 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FE5001] transition-all group">
                        <div className="flex items-center gap-2">
                          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                            formData.extraInsurance ? 'bg-[#FE5001] border-[#FE5001]' : 'border-gray-300 group-hover:border-[#FE5001]'
                          }`}>
                            {formData.extraInsurance && <Check className="w-3 h-3 text-white" />}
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
                          checked={formData.extraInsurance}
                          onChange={(e) => setFormData({ ...formData, extraInsurance: e.target.checked })}
                          className="sr-only"
                        />
                      </label>

                      {/* WiFi Hotspot */}
                      <label className="flex items-center justify-between p-2.5 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FE5001] transition-all group">
                        <div className="flex items-center gap-2">
                          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                            formData.wifiHotspot ? 'bg-[#FE5001] border-[#FE5001]' : 'border-gray-300 group-hover:border-[#FE5001]'
                          }`}>
                            {formData.wifiHotspot && <Check className="w-3 h-3 text-white" />}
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
                          checked={formData.wifiHotspot}
                          onChange={(e) => setFormData({ ...formData, wifiHotspot: e.target.checked })}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

            {/* Upsell Trigger - Savings Suggestion */}
            {savingsSuggestion && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-4 shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-green-900 mb-1">
                      {language === 'ro' && '💡 Economisește închiriind mai multe zile!'}
                      {language === 'ru' && '💡 Сэкономьте, арендуя больше дней!'}
                      {language === 'en' && '💡 Save by renting more days!'}
                    </h4>
                    <p className="text-sm text-green-800 leading-relaxed">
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
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Rezumat */}
            <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-4 border-2 border-gray-200">
              <h4 className="text-sm font-bold text-foreground mb-3">
                {language === 'ro' && 'Rezumat'}
                {language === 'ru' && 'Итого'}
                {language === 'en' && 'Summary'}
              </h4>

              {/* Descriptive Summary */}
              <div className="pb-3 border-b border-gray-300 mb-3">
                <div className="text-sm leading-relaxed text-gray-700">
                  {language === 'ro' && (
                    <>
                      Vei închiria pentru o perioadă de <span className="font-bold text-foreground">{totalDays} {totalDays === 1 ? 'zi' : 'zile'}</span> un <span className="font-bold text-foreground">{currentBooking.carName}</span>
                      {formData.pickupDate && formData.pickupTime && (
                        <>
                          , cu ridicare de la <span className="font-bold text-foreground">{getLocationLabel(formData.pickupLocation)}</span>.
                        </>
                      )}
                    </>
                  )}
                  {language === 'ru' && (
                    <>
                      Вы арендуете на период <span className="font-bold text-foreground">{totalDays} {totalDays === 1 ? 'день' : totalDays < 5 ? 'дня' : 'дней'}</span> автомобиль <span className="font-bold text-foreground">{currentBooking.carName}</span>
                      {formData.pickupDate && formData.pickupTime && (
                        <>
                          , с получением из <span className="font-bold text-foreground">{getLocationLabel(formData.pickupLocation)}</span>.
                        </>
                      )}
                    </>
                  )}
                  {language === 'en' && (
                    <>
                      You will rent for a period of <span className="font-bold text-foreground">{totalDays} {totalDays === 1 ? 'day' : 'days'}</span> a <span className="font-bold text-foreground">{currentBooking.carName}</span>
                      {formData.pickupDate && formData.pickupTime && (
                        <>
                          , with pick-up from <span className="font-bold text-foreground">{getLocationLabel(formData.pickupLocation)}</span>.
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Kilometrage Limit Info */}
              {totalDays > 0 && (
                <div className="pb-3 border-b border-gray-300 mb-3">
                  <div className="flex items-start gap-2 bg-orange-50 p-3 rounded-lg border border-orange-200">
                    <Gauge className="w-5 h-5 text-[#FE5001] flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-gray-700 flex-1">
                      {language === 'ro' && (
                        <>
                          <span className="font-bold text-foreground">Limită kilometraj: </span>
                          {getKmLimitPerDay(totalDays)} km/zi 
                          <span className="text-gray-600"> (total {getTotalKmLimit(totalDays).toLocaleString()} km pentru {totalDays} {totalDays === 1 ? 'zi' : 'zile'})</span>
                          {totalDays > 15 && (
                            <div className="text-xs text-orange-700 mt-1">
                              💡 Pentru închirieri lungi (peste 15 zile) limita este redusă la 150 km/zi datorită tarifului redus.
                            </div>
                          )}
                        </>
                      )}
                      {language === 'ru' && (
                        <>
                          <span className="font-bold text-foreground">Лимит километража: </span>
                          {getKmLimitPerDay(totalDays)} км/день 
                          <span className="text-gray-600"> (всего {getTotalKmLimit(totalDays).toLocaleString()} км за {totalDays} {totalDays === 1 ? 'день' : totalDays < 5 ? 'дня' : 'дней'})</span>
                          {totalDays > 15 && (
                            <div className="text-xs text-orange-700 mt-1">
                              💡 Для долгосрочной аренды (более 15 дней) лимит снижен до 150 км/день из-за сниженного тарифа.
                            </div>
                          )}
                        </>
                      )}
                      {language === 'en' && (
                        <>
                          <span className="font-bold text-foreground">Mileage limit: </span>
                          {getKmLimitPerDay(totalDays)} km/day 
                          <span className="text-gray-600"> (total {getTotalKmLimit(totalDays).toLocaleString()} km for {totalDays} {totalDays === 1 ? 'day' : 'days'})</span>
                          {totalDays > 15 && (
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

              {/* Price Breakdown */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>
                    {language === 'ro' && 'Preț de bază'}
                    {language === 'ru' && 'Базовая цена'}
                    {language === 'en' && 'Base price'}
                  </span>
                  <span>€{currentBooking.carPrice} × {totalDays} {language === 'ro' ? 'zile' : language === 'ru' ? 'дней' : 'days'}</span>
                </div>

                {/* Extras breakdown */}
                {formData.childSeat && (
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>
                      {language === 'ro' && 'Scaun copil'}
                      {language === 'ru' && 'Детское кресло'}
                      {language === 'en' && 'Child Seat'}
                    </span>
                    <span>€{extrasPricing.childSeat}</span>
                  </div>
                )}
                {formData.additionalDriver && (
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>
                      {language === 'ro' && 'Șofer suplimentar'}
                      {language === 'ru' && 'Дополнительный водитель'}
                      {language === 'en' && 'Additional Driver'}
                    </span>
                    <span>€{extrasPricing.additionalDriver} × {totalDays} {language === 'ro' ? 'zile' : language === 'ru' ? 'дней' : 'days'}</span>
                  </div>
                )}
                {formData.extraInsurance && (
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>
                      {language === 'ro' && 'Asigurare suplimentară'}
                      {language === 'ru' && 'Дополнительное страхование'}
                      {language === 'en' && 'Extra Insurance'}
                    </span>
                    <span>€{extrasPricing.extraInsurance} × {totalDays} {language === 'ro' ? 'zile' : language === 'ru' ? 'дней' : 'days'}</span>
                  </div>
                )}
                {formData.wifiHotspot && (
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>
                      {language === 'ro' && 'Hotspot WiFi'}
                      {language === 'ru' && 'WiFi Хотспот'}
                      {language === 'en' && 'WiFi Hotspot'}
                    </span>
                    <span>€{extrasPricing.wifiHotspot} × {totalDays} {language === 'ro' ? 'zile' : language === 'ru' ? 'дней' : 'days'}</span>
                  </div>
                )}

                {/* Total */}
                <div className="pt-2 border-t border-gray-300 flex justify-between items-center">
                  <span className="font-bold text-base text-foreground">
                    {language === 'ro' && 'Total de plată:'}
                    {language === 'ru' && 'Итого к оплате:'}
                    {language === 'en' && 'Total to pay:'}
                  </span>
                  <span className="text-3xl font-bold text-[#FE5001]">€{totalPrice}</span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-[#FE5001] hover:bg-[#E54801] text-white py-6 text-lg rounded-xl"
              disabled={!totalDays || totalDays <= 0}
            >
              {language === 'ro' && 'Rezervă acum'}
              {language === 'ru' && 'Забронировать'}
              {language === 'en' && 'Book Now'}
            </Button>

            {/* Footer Text */}
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {language === 'ro' && 'Anulare gratuită cu 72h înainte • Suport 24/7 • Mașini asigurate • Consultă '}
                {language === 'ru' && 'Бесплатная отмена за 72ч • Поддержка 24/7 • Застрахованные авто • Консультируйте '}
                {language === 'en' && 'Free cancellation 72h before • 24/7 Support • Insured cars • Consult '}
                <span className="text-[#FE5001] font-semibold cursor-pointer hover:underline">
                  {language === 'ro' && 'Termenii și Condițiile'}
                  {language === 'ru' && 'Условия'}
                  {language === 'en' && 'Terms & Conditions'}
                </span>
              </span>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}