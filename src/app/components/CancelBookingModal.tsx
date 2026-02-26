import { motion, AnimatePresence } from 'motion/react';
import { X, AlertTriangle, Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';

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

interface CancelBookingModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function CancelBookingModal({ booking, isOpen, onClose, onConfirm }: CancelBookingModalProps) {
  const { language } = useLanguage();

  const translations = {
    ro: {
      title: 'Anulare Rezervare',
      warning: 'Ești sigur?',
      cancelInfo: 'Această acțiune nu poate fi anulată. Pentru anularea rezervării se percepe o taxă de 15% din valoarea totală.',
      bookingDetails: 'Detalii Rezervare',
      pickupDate: 'Data Ridicare',
      returnDate: 'Data Returnare',
      location: 'Locație',
      originalPrice: 'Preț Rezervare',
      fee: 'Taxă Anulare (15%)',
      refund: 'Sumă Rambursată',
      cancel: 'Nu, Păstrează',
      confirm: 'Da, Anulează Rezervarea',
      refundInfo: 'Suma rambursată va fi procesată în 5-7 zile lucrătoare.',
    },
    ru: {
      title: 'Отмена Бронирования',
      warning: 'Вы уверены?',
      cancelInfo: 'Это действие не может быть отменено. За отмену бронирования взимается плата в размере 15% от общей стоимости.',
      bookingDetails: 'Детали Бронирования',
      pickupDate: 'Дата Получения',
      returnDate: 'Дата Возврата',
      location: 'Место',
      originalPrice: 'Цена Бронирования',
      fee: 'Плата за Отмену (15%)',
      refund: 'Сумма Возврата',
      cancel: 'Нет, Сохранить',
      confirm: 'Да, Отменить Бронирование',
      refundInfo: 'Сумма возврата будет обработана в течение 5-7 рабочих дней.',
    },
    en: {
      title: 'Cancel Booking',
      warning: 'Are you sure?',
      cancelInfo: 'This action cannot be undone. A 15% cancellation fee applies to the total booking value.',
      bookingDetails: 'Booking Details',
      pickupDate: 'Pickup Date',
      returnDate: 'Return Date',
      location: 'Location',
      originalPrice: 'Booking Price',
      fee: 'Cancellation Fee (15%)',
      refund: 'Refund Amount',
      cancel: 'No, Keep It',
      confirm: 'Yes, Cancel Booking',
      refundInfo: 'Refund will be processed within 5-7 business days.',
    },
  };

  const trans = translations[language];

  if (!booking) return null;

  const cancellationFee = Math.round(booking.totalPrice * 0.15);
  const refundAmount = booking.totalPrice - cancellationFee;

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
    onConfirm();
    onClose();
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
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto pointer-events-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6" />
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
              <div className="p-6 space-y-6">
                {/* Warning */}
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                  <div className="flex gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-red-500 mb-1">{trans.warning}</h3>
                      <p className="text-sm text-foreground">{trans.cancelInfo}</p>
                    </div>
                  </div>
                </div>

                {/* Car Info */}
                <div className="flex items-center gap-4 p-4 bg-secondary rounded-xl">
                  <img
                    src={booking.car.image}
                    alt={booking.car.name}
                    className="w-24 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-bold text-lg">{booking.car.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {booking.car.transmission} • {booking.car.fuel} • {booking.car.seats} {language === 'ro' ? 'locuri' : language === 'ru' ? 'мест' : 'seats'}
                    </p>
                  </div>
                </div>

                {/* Booking Details */}
                <div>
                  <h3 className="font-semibold mb-3 text-muted-foreground">{trans.bookingDetails}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <Calendar className="w-4 h-4 text-red-500 mt-0.5" />
                      <div>
                        <div className="font-medium">{formatDate(booking.startDate)}</div>
                        <div className="text-muted-foreground">→ {formatDate(booking.endDate)}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-red-500 mt-0.5" />
                      <div className="font-medium">{booking.pickupLocation}</div>
                    </div>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="bg-secondary rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{trans.originalPrice}</span>
                    <span className="font-semibold">€{booking.totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{trans.fee}</span>
                    <span className="font-semibold text-red-500">-€{cancellationFee}</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between">
                    <span className="font-bold">{trans.refund}</span>
                    <span className="font-bold text-green-600 text-lg">€{refundAmount}</span>
                  </div>
                </div>

                {/* Refund Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-blue-900">{trans.refundInfo}</p>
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
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white"
                >
                  {trans.confirm}
                </Button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
