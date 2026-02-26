import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { cars as carsData, Car as CarData } from '../data/cars';

export interface PriceTier {
  days: string;
  price: number;
}

export interface Car {
  id: string;
  slug: string; // NEW: SEO-friendly URL slug
  name: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  engineSize: string;
  category: string;
  image: string; // Main image URL
  pricePerDay: number;
  priceTier6to10: number;
  priceTier11to15: number;
  priceTier16to30: number;
  priceTier31plus: number;
  priceTiers: PriceTier[]; // Added for compatibility
  deposit: number;
  transmission: 'manual' | 'automatic' | 'cvt' | 'robotized' | 'dsg' | 'tiptronic';
  fuel: 'petrol' | 'diesel' | 'hybrid' | 'electric';
  fuelConsumption: number;
  driveType: 'fwd' | 'rwd' | 'awd' | '4wd';
  seats: number;
  luggage: number;
  doors: number;
  featured: boolean;
  descriptionRo: string;
  descriptionRu: string;
  descriptionEn: string;
  features: string[];
  imageUrls: string[];
  status: 'available' | 'rented' | 'maintenance';
}

export interface Booking {
  id: string;
  carId: string;
  carName: string;
  carImage: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  pickupLocation: string;
  pickupDate: string;
  returnDate: string;
  totalDays: number;
  pricePerDay: number;
  totalPrice: number;
  deposit: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
  approvedAt?: string;
  cancelledAt?: string;
}

interface CarsContextType {
  cars: Car[];
  bookings: Booking[];
  addCar: (car: Omit<Car, 'id' | 'status'>) => void;
  updateCar: (id: string, car: Partial<Car>) => void;
  deleteCar: (id: string) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
  updateBooking: (id: string, booking: Partial<Booking>) => void;
  cancelBooking: (id: string) => void;
  approveBooking: (id: string) => void;
  completeBooking: (id: string) => void;
  getCarById: (id: string) => Car | undefined;
  getCarBySlug: (slug: string) => Car | undefined; // NEW: Get car by slug
  getBookingById: (id: string) => Booking | undefined;
  getBookingsByCarId: (carId: string) => Booking[];
  getBookingsByUserId: (userId: string) => Booking[];
  isCarAvailable: (carId: string, startDate: string, endDate: string) => boolean;
  getCarBookedDates: (carId: string) => { start: string; end: string }[];
}

const CarsContext = createContext<CarsContextType | undefined>(undefined);

const STORAGE_KEY_CARS = 'rentautopark_cars';
const STORAGE_KEY_BOOKINGS = 'rentautopark_bookings';

export function CarsProvider({ children }: { children: ReactNode }) {
  const [cars, setCars] = useState<Car[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY_CARS);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Validate that parsed data has correct format (separate description fields)
        const hasCorrectFormat = Array.isArray(parsed) && 
                                 parsed.length > 0 && 
                                 parsed[0].imageUrls && 
                                 parsed[0].image &&
                                 parsed[0].descriptionRo !== undefined && 
                                 parsed[0].descriptionRu !== undefined && 
                                 parsed[0].descriptionEn !== undefined &&
                                 !parsed[0].description; // OLD: Check for old description object format
        
        if (hasCorrectFormat) {
          console.log('✅ Loaded cars from localStorage:', parsed.length);
          return parsed;
        }
        // Old format detected, clear and use fresh data
        console.log('🔄 Old car data format detected, refreshing with new images...');
        localStorage.removeItem(STORAGE_KEY_CARS);
      } catch (e) {
        console.error('Error parsing stored cars:', e);
        localStorage.removeItem(STORAGE_KEY_CARS);
      }
    }
    // Convert imported cars to proper format
    const formattedCars = carsData.map((car) => ({
      id: car.id,
      slug: car.slug, // NEW: Include slug
      name: car.name,
      brand: car.brand,
      model: car.model,
      year: car.year,
      color: car.color,
      engineSize: car.engineSize,
      category: car.category,
      image: (car.images && car.images.length > 0) ? car.images[0] : '', // Main image URL - safe access
      pricePerDay: car.pricePerDay || car.price,
      priceTier6to10: car.priceTiers?.[1]?.price || car.pricePerDay || car.price,
      priceTier11to15: car.priceTiers?.[2]?.price || car.pricePerDay || car.price,
      priceTier16to30: car.priceTiers?.[3]?.price || car.pricePerDay || car.price,
      priceTier31plus: car.priceTiers?.[4]?.price || car.pricePerDay || car.price,
      priceTiers: car.priceTiers || [], // Added for compatibility
      deposit: car.deposit,
      transmission: car.transmission as any,
      fuel: car.fuel,
      fuelConsumption: car.fuelConsumption || 0,
      driveType: 'fwd' as const,
      seats: car.seats,
      luggage: car.luggage,
      doors: car.doors,
      featured: car.featured,
      descriptionRo: car.description?.ro || '',
      descriptionRu: car.description?.ru || '',
      descriptionEn: car.description?.en || '',
      features: car.features,
      imageUrls: car.images || [],
      status: 'available' as const,
    }));
    console.log('✅ Mapped cars:', formattedCars.length);
    return formattedCars;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY_BOOKINGS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error parsing stored bookings:', e);
      }
    }
    return [];
  });

  // Sync cars to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CARS, JSON.stringify(cars));
  }, [cars]);

  // Sync bookings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
  }, [bookings]);

  // Update car status based on active bookings
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    
    setCars(prevCars => 
      prevCars.map(car => {
        const activeBooking = bookings.find(
          b => b.carId === car.id && 
          b.status === 'active' && 
          b.pickupDate <= today && 
          b.returnDate >= today
        );
        
        return {
          ...car,
          status: activeBooking ? 'rented' : (car.status === 'maintenance' ? 'maintenance' : 'available')
        };
      })
    );
  }, [bookings]);

  const addCar = (carData: Omit<Car, 'id' | 'status'>) => {
    const newCar: Car = {
      ...carData,
      id: `car-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      status: 'available',
    };
    setCars(prev => [...prev, newCar]);
  };

  const updateCar = (id: string, updates: Partial<Car>) => {
    setCars(prev => prev.map(car => car.id === id ? { ...car, ...updates } : car));
  };

  const deleteCar = (id: string) => {
    // Check if car has active bookings
    const hasActiveBookings = bookings.some(
      b => b.carId === id && (b.status === 'active' || b.status === 'confirmed')
    );
    
    if (hasActiveBookings) {
      throw new Error('Cannot delete car with active bookings');
    }
    
    setCars(prev => prev.filter(car => car.id !== id));
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    setBookings(prev => [...prev, newBooking]);
  };

  const updateBooking = (id: string, updates: Partial<Booking>) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id ? { ...booking, ...updates } : booking
    ));
  };

  const cancelBooking = (id: string) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id 
        ? { ...booking, status: 'cancelled', cancelledAt: new Date().toISOString() }
        : booking
    ));
  };

  const approveBooking = (id: string) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id 
        ? { ...booking, status: 'confirmed', approvedAt: new Date().toISOString() }
        : booking
    ));
  };

  const completeBooking = (id: string) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id 
        ? { ...booking, status: 'completed' }
        : booking
    ));
  };

  const getCarById = (id: string) => cars.find(car => car.id === id);

  const getCarBySlug = (slug: string) => cars.find(car => car.slug === slug); // NEW: Get car by slug

  const getBookingById = (id: string) => bookings.find(booking => booking.id === id);

  const getBookingsByCarId = (carId: string) => 
    bookings.filter(booking => booking.carId === carId);

  const getBookingsByUserId = (userId: string) => 
    bookings.filter(booking => booking.userId === userId);

  const isCarAvailable = (carId: string, startDate: string, endDate: string): boolean => {
    const carBookings = bookings.filter(
      b => b.carId === carId && 
      (b.status === 'confirmed' || b.status === 'active')
    );

    const start = new Date(startDate);
    const end = new Date(endDate);

    return !carBookings.some(booking => {
      const bookingStart = new Date(booking.pickupDate);
      const bookingEnd = new Date(booking.returnDate);
      
      // Check for overlap
      return (start <= bookingEnd && end >= bookingStart);
    });
  };

  const getCarBookedDates = (carId: string): { start: string; end: string }[] => {
    return bookings
      .filter(b => b.carId === carId && (b.status === 'confirmed' || b.status === 'active'))
      .map(b => ({ start: b.pickupDate, end: b.returnDate }));
  };

  return (
    <CarsContext.Provider
      value={{
        cars,
        bookings,
        addCar,
        updateCar,
        deleteCar,
        addBooking,
        updateBooking,
        cancelBooking,
        approveBooking,
        completeBooking,
        getCarById,
        getCarBySlug, // NEW: Export getCarBySlug
        getBookingById,
        getBookingsByCarId,
        getBookingsByUserId,
        isCarAvailable,
        getCarBookedDates,
      }}
    >
      {children}
    </CarsContext.Provider>
  );
}

export function useCars() {
  const context = useContext(CarsContext);
  if (context === undefined) {
    console.error('❌ useCars called outside CarsProvider!');
    console.error('Make sure the component is wrapped in <CarsProvider>');
    console.error('If you just made changes, try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)');
    throw new Error('useCars must be used within CarsProvider');
  }
  return context;
}