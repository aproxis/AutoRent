import { motion } from 'motion/react';
import { Calendar, MapPin, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface BookingHistory {
  id: string;
  car: {
    name: string;
    image: string;
  };
  startDate: string;
  endDate: string;
  pickupLocation: string;
  totalPrice: number;
  daysCount: number;
  status: 'completed' | 'cancelled';
}

interface BookingHistoryCardProps {
  booking: BookingHistory;
}

export function BookingHistoryCard({ booking }: BookingHistoryCardProps) {
  const { language } = useLanguage();

  const translations = {
    ro: {
      completed: 'Finalizat',
      cancelled: 'Anulat',
      days: 'zile',
      day: 'zi',
    },
    ru: {
      completed: 'Завершено',
      cancelled: 'Отменено',
      days: 'дней',
      day: 'день',
    },
    en: {
      completed: 'Completed',
      cancelled: 'Cancelled',
      days: 'days',
      day: 'day',
    },
  };

  const trans = translations[language];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ro' ? 'ro-RO' : language === 'ru' ? 'ru-RU' : 'en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-50/50 rounded-lg border border-gray-200 overflow-hidden hover:shadow-sm transition-shadow"
    >
      <div className="flex gap-3 p-3">
        {/* Car Image */}
        <div className="w-24 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
          <img
            src={booking.car.image}
            alt={booking.car.name}
            className="w-full h-full object-cover opacity-70 saturate-50"
          />
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          {/* Car Name & Status */}
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h4 className="font-bold text-base line-clamp-1 text-gray-700">{booking.car.name}</h4>
            <div className="flex items-center gap-1 text-gray-600 text-xs font-semibold bg-gray-200 px-2 py-0.5 rounded-full flex-shrink-0">
              <CheckCircle className="w-3 h-3" />
              {trans.completed}
            </div>
          </div>

          {/* Dates */}
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1.5">
            <Calendar className="w-3 h-3" />
            <span>
              {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
            </span>
            <span className="text-xs">
              ({booking.daysCount} {booking.daysCount === 1 ? trans.day : trans.days})
            </span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1.5">
            <MapPin className="w-3 h-3" />
            <span className="line-clamp-1">{booking.pickupLocation}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}