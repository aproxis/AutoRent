import { createContext, useContext, useState, ReactNode } from 'react';
import { useCars } from './CarsContext';
import { useAuth } from './AuthContext';

interface BookingData {
  carId: string;
  carName: string;
  carImage: string;
  carPrice: number;
  fullName: string;
  email: string;
  phone: string;
  pickupLocation: string;
  pickupDate: string;
  returnDate: string;
  totalPrice: number;
  totalDays: number;
}

interface BookingContextType {
  currentBooking: BookingData | null;
  setCurrentBooking: (booking: BookingData | null) => void;
  isBookingModalOpen: boolean;
  openBookingModal: (carId: string, carName: string, carImage: string, carPrice: number) => void;
  closeBookingModal: () => void;
  isAccountModalOpen: boolean;
  openAccountModal: () => void;
  closeAccountModal: () => void;
  isPaymentModalOpen: boolean;
  openPaymentModal: () => void;
  closePaymentModal: () => void;
  completeBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [currentBooking, setCurrentBooking] = useState<BookingData | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const openBookingModal = (carId: string, carName: string, carImage: string, carPrice: number) => {
    setCurrentBooking({
      carId,
      carName,
      carImage,
      carPrice,
      fullName: '',
      email: '',
      phone: '',
      pickupLocation: '',
      pickupDate: '',
      returnDate: '',
      totalPrice: 0,
      totalDays: 0,
    });
    setIsBookingModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  const openAccountModal = () => {
    setIsAccountModalOpen(true);
  };

  const closeAccountModal = () => {
    setIsAccountModalOpen(false);
  };

  const openPaymentModal = () => {
    setIsPaymentModalOpen(true);
  };

  const closePaymentModal = () => {
    setIsPaymentModalOpen(false);
  };

  const completeBooking = () => {
    // Acest hook va fi accesat în BookingProviderWrapper pentru a avea acces la CarsContext
    console.log('Booking completed:', currentBooking);
    setCurrentBooking(null);
    closePaymentModal();
  };

  return (
    <BookingContext.Provider
      value={{
        currentBooking,
        setCurrentBooking,
        isBookingModalOpen,
        openBookingModal,
        closeBookingModal,
        isAccountModalOpen,
        openAccountModal,
        closeAccountModal,
        isPaymentModalOpen,
        openPaymentModal,
        closePaymentModal,
        completeBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
}