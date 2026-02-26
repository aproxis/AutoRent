import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useAccountBalance } from '../contexts/AccountBalanceContext';
import { useCars } from '../contexts/CarsContext';
import { ActiveBookingCard } from '../components/ActiveBookingCard';
import { BookingHistoryCard } from '../components/BookingHistoryCard';
import { EditBookingModal } from '../components/EditBookingModal';
import { CancelBookingModal } from '../components/CancelBookingModal';
import { Calendar } from 'lucide-react';
import { useState, useMemo } from 'react';

export function UserDashboard() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const { balance } = useAccountBalance();
  const { bookings, getBookingsByUserId, cars, getCarById } = useCars();
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);

  // Get user's bookings from CarsContext and enrich with car data
  const myBookings = useMemo(() => {
    if (!user) return [];
    return getBookingsByUserId(user.id).map(booking => {
      const car = getCarById(booking.carId);
      return {
        ...booking,
        car: car ? {
          id: car.id,
          name: car.name,
          image: car.imageUrls?.[0] || booking.carImage,
          transmission: car.transmission,
          fuel: car.fuel,
          seats: car.seats,
        } : {
          id: booking.carId,
          name: booking.carName,
          image: booking.carImage,
          transmission: 'manual',
          fuel: 'petrol',
          seats: 5,
        }
      };
    });
  }, [user, bookings, cars]);

  // Filter bookings by status
  const activeBookings = myBookings.filter(b => 
    b.status === 'active' || b.status === 'confirmed'
  );
  const completedBookings = myBookings.filter(b => b.status === 'completed');
  const pendingBookings = myBookings.filter(b => b.status === 'pending');
  const cancelledBookings = myBookings.filter(b => b.status === 'cancelled');

  // Use first active/confirmed booking as the main active booking
  const activeBooking = activeBookings[0] || null;

  // Calculate user stats from real bookings
  const mockUserStats = {
    totalKm: completedBookings.reduce((sum, b) => sum + (b.totalDays * 150), 0), // Estimate 150km/day
    totalBookings: myBookings.length,
    loyaltyPoints: completedBookings.length * 50, // 50 points per completed booking
    favoriteCar: completedBookings.length > 0 ? completedBookings[0].carName : 'N/A',
    accountBalance: balance,
  };

  const hasActiveBooking = activeBooking !== null;
  const hasHistory = completedBookings.length > 0;

  const handleEditBooking = (booking: any) => {
    setSelectedBooking(booking);
    setIsEditModalOpen(true);
  };

  const handleCancelBooking = (booking: any) => {
    setSelectedBooking(booking);
    setIsCancelModalOpen(true);
  };

  const translations = {
    ro: {
      activeBooking: 'Rezervare Activă',
      bookingHistory: 'Istoricul Rezervărilor',
      noActiveBooking: 'Nu ai nicio rezervare activă',
      noHistory: 'Nu ai rezervări anterioare',
      browseCars: 'Descoperă Automobile',
      startBooking: 'Începe o nouă rezervare și explorează colecția noastră de automobile',
    },
    ru: {
      activeBooking: 'Активное Бронирование',
      bookingHistory: 'История Бронирований',
      noActiveBooking: 'У вас нет активных бронирований',
      noHistory: 'У вас нет предыдущих бронирований',
      browseCars: 'Посмотреть Автомобили',
      startBooking: 'Начните новое бронирование и изучите нашу коллекцию автомобилей',
    },
    en: {
      activeBooking: 'Active Booking',
      bookingHistory: 'Booking History',
      noActiveBooking: 'You have no active bookings',
      noHistory: 'You have no previous bookings',
      browseCars: 'Browse Cars',
      startBooking: 'Start a new booking and explore our car collection',
    },
  };

  const trans = translations[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-orange-50/20 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Active Booking Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          
          {hasActiveBooking ? (
            <ActiveBookingCard 
              booking={activeBooking} 
              userStats={mockUserStats}
              onEdit={handleEditBooking}
              onCancel={handleCancelBooking}
            />
          ) : (
            <div className="bg-white rounded-xl border-2 border-dashed border-border p-12 text-center">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <h3 className="text-lg font-bold mb-2">{trans.noActiveBooking}</h3>
              <p className="text-sm text-muted-foreground mb-4">{trans.startBooking}</p>
              <a
                href="/cars"
                className="inline-flex items-center justify-center bg-[#FE5001] hover:bg-[#E54801] text-white px-6 py-2.5 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
              >
                {trans.browseCars}
              </a>
            </div>
          )}
        </motion.div>

        {/* History Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-[#FE5001] rounded-full"></div>
            {trans.bookingHistory}
          </h2>
          
          {hasHistory ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {completedBookings.map((booking) => (
                <BookingHistoryCard key={booking.id} booking={booking} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border-2 border-dashed border-border p-12 text-center">
              <p className="text-sm text-muted-foreground mb-4">{trans.noHistory}</p>
              <a
                href="/cars"
                className="inline-flex items-center justify-center bg-[#FE5001] hover:bg-[#E54801] text-white px-6 py-2.5 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
              >
                {trans.browseCars}
              </a>
            </div>
          )}
        </motion.div>
      </div>

      {/* Edit Booking Modal */}
      <EditBookingModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        booking={selectedBooking}
        onConfirm={(updatedBooking) => {
          // Update active booking with new data
          setActiveBooking(updatedBooking);
          setIsEditModalOpen(false);
          console.log('Booking updated successfully:', updatedBooking);
        }}
      />

      {/* Cancel Booking Modal */}
      <CancelBookingModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        booking={selectedBooking}
        onConfirm={() => {
          console.log('Booking cancelled:', selectedBooking);
          // TODO: Cancel booking in state/backend
        }}
      />
    </div>
  );
}