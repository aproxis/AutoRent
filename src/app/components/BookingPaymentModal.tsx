import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useCars } from '../contexts/CarsContext';
import { useBooking } from '../contexts/BookingContext';
import { useNavigate } from 'react-router';
import { Button } from './ui/button';
import { useState } from 'react';
import { toast } from 'sonner';

export function BookingPaymentModal() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const { addBooking } = useCars();
  const { currentBooking, isPaymentModalOpen, closePaymentModal, setCurrentBooking } = useBooking();
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const translations = {
    ro: {
      title: 'Confirmare Rezervare',
      subtitle: 'Confirmă rezervarea pentru a finaliza',
      summary: 'Rezumat Rezervare',
      car: 'Mașină',
      period: 'Perioada',
      days: 'zile',
      location: 'Locație preluare',
      total: 'Total de plată',
      deposit: 'Depozit',
      confirm: 'Confirmă Rezervare',
      processing: 'Se procesează...',
      success: 'Rezervare Trimisă!',
      successMessage: 'Rezervarea ta a fost trimisă cu succes și așteaptă aprobare.',
      goToDashboard: 'Vezi în Dashboard',
      cancel: 'Anulează',
    },
    ru: {
      title: 'Подтверждение Бронирования',
      subtitle: 'Подтвердите бронирование для завершения',
      summary: 'Итоги Бронирования',
      car: 'Автомобиль',
      period: 'Период',
      days: 'дней',
      location: 'Место получения',
      total: 'Итого к оплате',
      deposit: 'Депозит',
      confirm: 'Подтвердить Бронирование',
      processing: 'Обработка...',
      success: 'Бронирование Отправлено!',
      successMessage: 'Ваше бронирование успешно отправлено и ожидает одобрения.',
      goToDashboard: 'Смотреть в Панели',
      cancel: 'Отмена',
    },
    en: {
      title: 'Booking Confirmation',
      subtitle: 'Confirm your booking to complete',
      summary: 'Booking Summary',
      car: 'Car',
      period: 'Period',
      days: 'days',
      location: 'Pickup location',
      total: 'Total to pay',
      deposit: 'Deposit',
      confirm: 'Confirm Booking',
      processing: 'Processing...',
      success: 'Booking Submitted!',
      successMessage: 'Your booking has been successfully submitted and is awaiting approval.',
      goToDashboard: 'View in Dashboard',
      cancel: 'Cancel',
    },
  };

  const trans = translations[language];

  const handleConfirmBooking = async () => {
    if (!currentBooking || !user) return;

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      // Create booking in CarsContext
      addBooking({
        carId: currentBooking.carId,
        carName: currentBooking.carName,
        carImage: currentBooking.carImage,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        userPhone: user.phone,
        pickupLocation: currentBooking.pickupLocation,
        pickupDate: currentBooking.pickupDate,
        returnDate: currentBooking.returnDate,
        totalDays: currentBooking.totalDays,
        pricePerDay: currentBooking.carPrice,
        totalPrice: currentBooking.totalPrice,
        deposit: 500, // Default deposit
        status: 'pending', // Așteaptă aprobare de la admin
      });

      setPaymentSuccess(true);
      
      // Show success toast
      toast.success('Rezervare creată cu succes! Așteaptă aprobare.');

      // Wait a bit then redirect to dashboard
      setTimeout(() => {
        setCurrentBooking(null);
        closePaymentModal();
        setPaymentSuccess(false);
        setIsProcessing(false);
        navigate('/dashboard');
      }, 2000);

    } catch (error) {
      toast.error('Eroare la crearea rezervării');
      setIsProcessing(false);
    }
  };

  if (!isPaymentModalOpen || !currentBooking) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => !isProcessing && closePaymentModal()}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        >
          {!paymentSuccess ? (
            <>
              {/* Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-bold text-gray-900">{trans.title}</h2>
                  {!isProcessing && (
                    <button
                      onClick={closePaymentModal}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
                <p className="text-sm text-gray-600">{trans.subtitle}</p>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="font-semibold text-lg mb-3">{trans.summary}</h3>

                {/* Car Info */}
                <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-xl">
                  <img
                    src={currentBooking.carImage}
                    alt={currentBooking.carName}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <p className="text-sm text-gray-600">{trans.car}</p>
                    <p className="font-semibold">{currentBooking.carName}</p>
                  </div>
                </div>

                {/* Booking Details */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">{trans.period}</span>
                    <span className="font-medium">
                      {currentBooking.totalDays} {trans.days}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">{trans.location}</span>
                    <span className="font-medium">{currentBooking.pickupLocation}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Data preluare</span>
                    <span className="font-medium">{currentBooking.pickupDate}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Data returnare</span>
                    <span className="font-medium">{currentBooking.returnDate}</span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Preț/zi × {currentBooking.totalDays}</span>
                    <span>€{currentBooking.carPrice} × {currentBooking.totalDays}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{trans.deposit}</span>
                    <span>€500</span>
                  </div>

                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                    <span>{trans.total}</span>
                    <span className="text-[#FE5001]">€{currentBooking.totalPrice + 500}</span>
                  </div>
                </div>

                {/* Notice */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    📋 Rezervarea va fi trimisă către administrator pentru aprobare. Veți primi confirmare prin email.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 border-t border-gray-100 flex gap-3">
                <Button
                  onClick={closePaymentModal}
                  disabled={isProcessing}
                  variant="outline"
                  className="flex-1"
                >
                  {trans.cancel}
                </Button>
                
                <Button
                  onClick={handleConfirmBooking}
                  disabled={isProcessing}
                  className="flex-1 bg-[#FE5001] hover:bg-[#E54801]"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      {trans.processing}
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4 mr-2" />
                      {trans.confirm}
                    </>
                  )}
                </Button>
              </div>
            </>
          ) : (
            // Success State
            <div className="p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </motion.div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{trans.success}</h2>
              <p className="text-gray-600 mb-6">{trans.successMessage}</p>
              
              <Button
                onClick={() => {
                  closePaymentModal();
                  navigate('/dashboard');
                }}
                className="bg-[#FE5001] hover:bg-[#E54801] w-full"
              >
                {trans.goToDashboard}
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
