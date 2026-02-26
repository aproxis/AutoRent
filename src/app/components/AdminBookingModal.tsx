import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Mail, Phone, Car as CarIcon, Calendar, Clock, MapPin, ChevronDown, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCars } from '../contexts/CarsContext';
import { DatePicker } from './DatePicker';
import { toast } from 'sonner';
import { format, differenceInDays, addDays } from 'date-fns';

interface AdminBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (booking: any) => void;
  customers: any[];
}

export function AdminBookingModal({ isOpen, onClose, onSave, customers }: AdminBookingModalProps) {
  const { language } = useLanguage();
  const { cars, isCarAvailable, getCarBookedDates } = useCars();

  const [customerType, setCustomerType] = useState<'existing' | 'new'>('existing');
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [selectedCarId, setSelectedCarId] = useState('');
  const [status, setStatus] = useState<'confirmed' | 'active' | 'completed' | 'cancelled'>('confirmed');
  
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const [bookingDetails, setBookingDetails] = useState({
    pickupDate: '',
    returnDate: '',
    pickupTime: '10:00',
    returnTime: '10:00',
    pickupLocation: 'office',
    deliveryAddress: '',
    returnLocation: 'office',
    returnDeliveryAddress: '',
  });

  const t = {
    ro: {
      addBooking: 'Adaugă Rezervare',
      customerInfo: 'Informații Client',
      customerType: 'Tip Client',
      existingCustomer: 'Client Existent',
      newCustomer: 'Client Nou',
      selectCustomer: 'Selectează Client',
      customerName: 'Nume Client',
      email: 'Email',
      phone: 'Telefon',
      carSelection: 'Selecție Mașină',
      selectCar: 'Selectează Mașină',
      bookingPeriod: 'Perioadă Închiriere',
      pickupDate: 'Data Preluare',
      returnDate: 'Data Returnare',
      pickupTime: 'Ora Preluare',
      returnTime: 'Ora Returnare',
      pickupLocation: 'Locație Preluare',
      returnLocation: 'Locație Returnare',
      office: 'Birou',
      delivery: 'Livrare',
      deliveryAddress: 'Adresă Livrare',
      bookingStatus: 'Status Rezervare',
      confirmed: 'Confirmată',
      active: 'Activă',
      completed: 'Completată',
      cancelled: 'Anulată',
      totalDays: 'Total Zile',
      estimatedPrice: 'Preț Estimat',
      cancel: 'Anulează',
      save: 'Salvează Rezervare',
      validation: {
        selectCustomer: 'Selectează un client',
        customerName: 'Numele este obligatoriu',
        email: 'Email-ul este obligatoriu',
        emailInvalid: 'Email-ul nu este valid',
        phone: 'Telefonul este obligatoriu',
        selectCar: 'Selectează o mașină',
        pickupDate: 'Selectează data de preluare',
        returnDate: 'Selectează data de returnare',
        carNotAvailable: 'Mașina nu este disponibilă în perioada selectată',
      },
      carNotAvailable: 'Indisponibil',
      pricePerDay: 'EUR/zi',
    },
    ru: {
      addBooking: 'Добавить Бронирование',
      customerInfo: 'Информация о Клиенте',
      customerType: 'Тип Клиента',
      existingCustomer: 'Существующий Клиент',
      newCustomer: 'Новый Клиент',
      selectCustomer: 'Выберите Клиента',
      customerName: 'Имя Клиента',
      email: 'Email',
      phone: 'Телефон',
      carSelection: 'Выбор Автомобиля',
      selectCar: 'Выберите Автомобиль',
      bookingPeriod: 'Период Аренды',
      pickupDate: 'Дата Получения',
      returnDate: 'Дата Возврата',
      pickupTime: 'Время Получения',
      returnTime: 'Время Возврата',
      pickupLocation: 'Место Получения',
      returnLocation: 'Место Возврата',
      office: 'Офис',
      delivery: 'Доставка',
      deliveryAddress: 'Адрес Доставки',
      bookingStatus: 'Статус Бронирования',
      confirmed: 'Подтверждено',
      active: 'Активно',
      completed: 'Завершено',
      cancelled: 'Отменено',
      totalDays: 'Всего Дней',
      estimatedPrice: 'Примерная Цена',
      cancel: 'Отмена',
      save: 'Сохранить Бронирование',
      validation: {
        selectCustomer: 'Выберите клиента',
        customerName: 'Имя обязательно',
        email: 'Email обязателен',
        emailInvalid: 'Email некорректен',
        phone: 'Телефон обязателен',
        selectCar: 'Выберите автомобиль',
        pickupDate: 'Выберите дату получения',
        returnDate: 'Выберите дату возврата',
        carNotAvailable: 'Автомобиль недоступен в выбранный период',
      },
      carNotAvailable: 'Недоступен',
      pricePerDay: 'EUR/день',
    },
    en: {
      addBooking: 'Add Booking',
      customerInfo: 'Customer Information',
      customerType: 'Customer Type',
      existingCustomer: 'Existing Customer',
      newCustomer: 'New Customer',
      selectCustomer: 'Select Customer',
      customerName: 'Customer Name',
      email: 'Email',
      phone: 'Phone',
      carSelection: 'Car Selection',
      selectCar: 'Select Car',
      bookingPeriod: 'Rental Period',
      pickupDate: 'Pickup Date',
      returnDate: 'Return Date',
      pickupTime: 'Pickup Time',
      returnTime: 'Return Time',
      pickupLocation: 'Pickup Location',
      returnLocation: 'Return Location',
      office: 'Office',
      delivery: 'Delivery',
      deliveryAddress: 'Delivery Address',
      bookingStatus: 'Booking Status',
      confirmed: 'Confirmed',
      active: 'Active',
      completed: 'Completed',
      cancelled: 'Cancelled',
      totalDays: 'Total Days',
      estimatedPrice: 'Estimated Price',
      cancel: 'Cancel',
      save: 'Save Booking',
      validation: {
        selectCustomer: 'Select a customer',
        customerName: 'Name is required',
        email: 'Email is required',
        emailInvalid: 'Email is invalid',
        phone: 'Phone is required',
        selectCar: 'Select a car',
        pickupDate: 'Select pickup date',
        returnDate: 'Select return date',
        carNotAvailable: 'Car is not available in the selected period',
      },
      carNotAvailable: 'Unavailable',
      pricePerDay: 'EUR/day',
    },
  };

  const trans = t[language];

  const selectedCar = cars.find(c => c.id === selectedCarId);
  
  // Calculate rental days and price
  const rentalDays = bookingDetails.pickupDate && bookingDetails.returnDate
    ? differenceInDays(new Date(bookingDetails.returnDate), new Date(bookingDetails.pickupDate)) + 1
    : 0;

  // Calculate price per day based on rental duration (pricing tiers)
  const getPricePerDay = (car: any, days: number) => {
    if (!car) return 0;
    if (days <= 5) return car.pricePerDay;
    if (days <= 10) return car.priceTier6to10;
    if (days <= 15) return car.priceTier11to15;
    if (days <= 30) return car.priceTier16to30;
    return car.priceTier31plus;
  };

  const pricePerDay = selectedCar && rentalDays > 0 ? getPricePerDay(selectedCar, rentalDays) : 0;
  const estimatedPrice = pricePerDay * rentalDays;

  // Check availability
  const isAvailable = selectedCarId && bookingDetails.pickupDate && bookingDetails.returnDate
    ? isCarAvailable(selectedCarId, bookingDetails.pickupDate, bookingDetails.returnDate)
    : true;

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSave = () => {
    // Validation for customer
    if (customerType === 'existing') {
      if (!selectedCustomerId) {
        toast.error(trans.validation.selectCustomer);
        return;
      }
    } else {
      if (!newCustomer.name.trim()) {
        toast.error(trans.validation.customerName);
        return;
      }
      if (!newCustomer.email.trim()) {
        toast.error(trans.validation.email);
        return;
      }
      if (!validateEmail(newCustomer.email)) {
        toast.error(trans.validation.emailInvalid);
        return;
      }
      if (!newCustomer.phone.trim()) {
        toast.error(trans.validation.phone);
        return;
      }
    }

    // Validation for car and dates
    if (!selectedCarId) {
      toast.error(trans.validation.selectCar);
      return;
    }
    if (!bookingDetails.pickupDate) {
      toast.error(trans.validation.pickupDate);
      return;
    }
    if (!bookingDetails.returnDate) {
      toast.error(trans.validation.returnDate);
      return;
    }
    if (!isAvailable) {
      toast.error(trans.validation.carNotAvailable);
      return;
    }

    // Create booking
    const customer = customerType === 'existing' 
      ? customers.find(c => c.id === selectedCustomerId)
      : {
          id: `guest-${Date.now()}`,
          name: newCustomer.name,
          email: newCustomer.email,
          phone: newCustomer.phone,
          isGuest: true,
        };

    const booking = {
      id: `booking-${Date.now()}`,
      carId: selectedCarId,
      carName: selectedCar?.name,
      customerId: customer?.id,
      customerName: customer?.name,
      customerEmail: customer?.email,
      customerPhone: customer?.phone,
      pickupDate: bookingDetails.pickupDate,
      returnDate: bookingDetails.returnDate,
      pickupTime: bookingDetails.pickupTime,
      returnTime: bookingDetails.returnTime,
      pickupLocation: bookingDetails.pickupLocation,
      deliveryAddress: bookingDetails.deliveryAddress,
      returnLocation: bookingDetails.returnLocation,
      returnDeliveryAddress: bookingDetails.returnDeliveryAddress,
      status,
      totalDays: rentalDays,
      totalPrice: estimatedPrice,
      createdAt: new Date().toISOString(),
      createdBy: 'admin',
      isGuest: customerType === 'new',
    };

    onSave(booking);
    
    // Reset form
    setCustomerType('existing');
    setSelectedCustomerId('');
    setSelectedCarId('');
    setStatus('confirmed');
    setNewCustomer({ name: '', email: '', phone: '' });
    setBookingDetails({
      pickupDate: '',
      returnDate: '',
      pickupTime: '10:00',
      returnTime: '10:00',
      pickupLocation: 'office',
      deliveryAddress: '',
      returnLocation: 'office',
      returnDeliveryAddress: '',
    });
    
    onClose();
  };

  // Reset when modal opens
  useEffect(() => {
    if (isOpen) {
      setCustomerType('existing');
      setSelectedCustomerId('');
      setSelectedCarId('');
      setStatus('confirmed');
      setNewCustomer({ name: '', email: '', phone: '' });
      setBookingDetails({
        pickupDate: '',
        returnDate: '',
        pickupTime: '10:00',
        returnTime: '10:00',
        pickupLocation: 'office',
        deliveryAddress: '',
        returnLocation: 'office',
        returnDeliveryAddress: '',
      });
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 sticky top-0 bg-white border-b z-10">
              <h2 className="text-2xl font-bold text-gray-900">{trans.addBooking}</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Customer Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.customerInfo}</h3>
                
                {/* Customer Type Toggle */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button
                    onClick={() => setCustomerType('existing')}
                    className={`px-4 py-3 rounded-xl border-2 transition-all ${
                      customerType === 'existing'
                        ? 'border-[#FE5001] bg-orange-50 text-[#FE5001]'
                        : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    {trans.existingCustomer}
                  </button>
                  <button
                    onClick={() => setCustomerType('new')}
                    className={`px-4 py-3 rounded-xl border-2 transition-all ${
                      customerType === 'new'
                        ? 'border-[#FE5001] bg-orange-50 text-[#FE5001]'
                        : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    {trans.newCustomer}
                  </button>
                </div>

                {/* Existing Customer Select */}
                {customerType === 'existing' && (
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                    <select
                      value={selectedCustomerId}
                      onChange={(e) => setSelectedCustomerId(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="">{trans.selectCustomer}</option>
                      {customers?.map((customer) => (
                        <option key={customer.id} value={customer.id}>
                          {customer.name} - {customer.email}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* New Customer Form */}
                {customerType === 'new' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {trans.customerName} *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          value={newCustomer.name}
                          onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                          placeholder="ex: Ion Popescu"
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {trans.email} *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="ion.popescu@email.com"
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {trans.phone} *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="tel"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+373 69 123 456"
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Car Selection */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.carSelection}</h3>
                <div className="relative">
                  <CarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                  <select
                    value={selectedCarId}
                    onChange={(e) => setSelectedCarId(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                  >
                    <option value="">{trans.selectCar}</option>
                    {cars?.map((car) => (
                      <option key={car.id} value={car.id}>
                        {car.name} - {car.pricePerDay} {trans.pricePerDay}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Booking Period */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.bookingPeriod}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {/* Pickup Date & Time */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {trans.pickupDate} *
                    </label>
                    <DatePicker
                      value={bookingDetails.pickupDate}
                      onChange={(date) => setBookingDetails({ ...bookingDetails, pickupDate: date })}
                      minDate={new Date().toISOString().split('T')[0]}
                      language={language}
                      bookedPeriods={selectedCarId ? getCarBookedDates(selectedCarId) : []}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {trans.returnDate} *
                    </label>
                    <DatePicker
                      value={bookingDetails.returnDate}
                      onChange={(date) => setBookingDetails({ ...bookingDetails, returnDate: date })}
                      minDate={bookingDetails.pickupDate || new Date().toISOString().split('T')[0]}
                      language={language}
                      bookedPeriods={selectedCarId ? getCarBookedDates(selectedCarId) : []}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {trans.pickupTime}
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="time"
                        value={bookingDetails.pickupTime}
                        onChange={(e) => setBookingDetails({ ...bookingDetails, pickupTime: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {trans.returnTime}
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="time"
                        value={bookingDetails.returnTime}
                        onChange={(e) => setBookingDetails({ ...bookingDetails, returnTime: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Locations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {trans.pickupLocation}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                    <select
                      value={bookingDetails.pickupLocation}
                      onChange={(e) => setBookingDetails({ ...bookingDetails, pickupLocation: e.target.value })}
                      className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="office">{trans.office}</option>
                      <option value="delivery">{trans.delivery}</option>
                    </select>
                  </div>
                  {bookingDetails.pickupLocation === 'delivery' && (
                    <input
                      type="text"
                      value={bookingDetails.deliveryAddress}
                      onChange={(e) => setBookingDetails({ ...bookingDetails, deliveryAddress: e.target.value })}
                      placeholder={trans.deliveryAddress}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] mt-2"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {trans.returnLocation}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                    <select
                      value={bookingDetails.returnLocation}
                      onChange={(e) => setBookingDetails({ ...bookingDetails, returnLocation: e.target.value })}
                      className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="office">{trans.office}</option>
                      <option value="delivery">{trans.delivery}</option>
                    </select>
                  </div>
                  {bookingDetails.returnLocation === 'delivery' && (
                    <input
                      type="text"
                      value={bookingDetails.returnDeliveryAddress}
                      onChange={(e) => setBookingDetails({ ...bookingDetails, returnDeliveryAddress: e.target.value })}
                      placeholder={trans.deliveryAddress}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] mt-2"
                    />
                  )}
                </div>
              </div>

              {/* Booking Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {trans.bookingStatus}
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {(['confirmed', 'active', 'completed', 'cancelled'] as const).map((statusOption) => (
                    <button
                      key={statusOption}
                      onClick={() => setStatus(statusOption)}
                      className={`px-4 py-2.5 rounded-lg border-2 transition-all ${
                        status === statusOption
                          ? 'border-[#FE5001] bg-orange-50 text-[#FE5001]'
                          : 'border-gray-200 bg-white text-gray-600'
                      }`}
                    >
                      {trans[statusOption]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary */}
              {rentalDays > 0 && selectedCar && (
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-[#FE5001]">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900">{trans.totalDays}</h3>
                    <span className="text-2xl font-bold text-[#FE5001]">{rentalDays}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-900">{trans.estimatedPrice}</h3>
                    <span className="text-3xl font-bold text-[#FE5001]">€{estimatedPrice}</span>
                  </div>
                  
                  {!isAvailable && (
                    <div className="mt-4 flex items-center gap-2 text-red-600 bg-red-50 px-4 py-2 rounded-lg">
                      <AlertCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">{trans.validation.carNotAvailable}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-3 pt-6 border-t">
                <button
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  {trans.cancel}
                </button>
                <button
                  onClick={handleSave}
                  disabled={!isAvailable && rentalDays > 0}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#FE5001] to-[#E54801] text-white rounded-xl hover:shadow-lg transition-shadow font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {trans.save}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}