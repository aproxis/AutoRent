import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Language = 'ro' | 'ru' | 'en';

interface Translations {
  [key: string]: {
    ro: string;
    ru: string;
    en: string;
  };
}

const translations: Translations = {
  // Header
  home: { ro: 'Acasă', ru: 'Главная', en: 'Home' },
  cars: { ro: 'Automobile', ru: 'Автомобили', en: 'Cars' },
  about: { ro: 'Despre', ru: 'О нас', en: 'About' },
  contact: { ro: 'Contacte', ru: 'Контакты', en: 'Contact' },
  login: { ro: 'Autentificare', ru: 'Вход', en: 'Login' },
  register: { ro: 'Înregistrare', ru: 'Регистрация', en: 'Register' },
  
  // Hero
  heroTitle: { ro: 'Caută mașini de închiriat în Chișinău', ru: 'Найти автомобили для аренды в Кишиневе', en: 'Find rental cars in Chisinau' },
  heroSubtitle: { ro: 'Platformă de închiriere auto Non-Stop în Chișinău și Moldova', ru: 'Платформа аренды автомобилей Non-Stop в Кишиневе и Молдове', en: 'Non-Stop car rental platform in Chisinau and Moldova' },
  searchButton: { ro: 'Caută', ru: 'Поиск', en: 'Search' },
  
  // Form
  pickupLocation: { ro: 'Locația ridicării', ru: 'Место получения', en: 'Pickup Location' },
  pickupDate: { ro: 'Data ridicării', ru: 'Дата получения', en: 'Pickup Date' },
  returnDate: { ro: 'Data returnării', ru: 'Дата возврата', en: 'Return Date' },
  pickupTime: { ro: 'Ora ridicării', ru: 'Время получения', en: 'Pickup Time' },
  returnTime: { ro: 'Ora returnării', ru: 'Время возврата', en: 'Return Time' },
  
  // Pickup Locations
  selectPickupLocation: { ro: 'Selectează locația ridicării', ru: 'Выберите место получения', en: 'Select Pickup Location' },
  deliveryToAddress: { ro: 'Livrare la adresă', ru: 'Доставка по адресу', en: 'Delivery to Address' },
  airportChisinau: { ro: 'Aeroport Chișinău', ru: 'Аэропорт Кишинев', en: 'Chisinau Airport' },
  rentAutoParkOffice: { ro: 'Rent AutoPark (Oficiu)', ru: 'Rent AutoPark (Офис)', en: 'Rent AutoPark (Office)' },
  deliveryAddress: { ro: 'Adresa de livrare', ru: 'Адрес доставки', en: 'Delivery Address' },
  deliveryAddressPlaceholder: { ro: 'Introduceți adresa completă de livrare', ru: 'Введите полный адрес доставки', en: 'Enter full delivery address' },
  
  // Features
  airportTransfer: { ro: 'Transfer de/spre Aeroport', ru: 'Трансфер из/в аэропорт', en: 'Airport Transfer' },
  airportTransferDesc: { ro: 'Vă lăsăm să preluăm mașina la aeroport și să o returnăm la punctul pe care doriți', ru: 'Мы позволяем вам забрать автомобиль в аэропорту и вернуть его в нужную точку', en: 'We let you pick up the car at the airport and return it at your desired point' },
  insurance: { ro: 'Asigurare', ru: 'Страхование', en: 'Insurance' },
  insuranceDesc: { ro: 'Asigurați-vă că sunteți protejat pe drum. Mai multe informații despre asigurare', ru: 'Убедитесь, что вы защищены в дороге. Больше информации о страховании', en: 'Make sure you are protected on the road. More information about insurance' },
  gps: { ro: 'GPS și Sistem de Navigație', ru: 'GPS и система навигации', en: 'GPS & Navigation System' },
  gpsDesc: { ro: 'GPS-ul vă ghidează în orice zonă și vă ajută să găsiți cel mai bun traseu', ru: 'GPS поможет вам в любой зоне и найдет лучший маршрут', en: 'GPS guides you anywhere and helps you find the best route' },
  
  // Cars
  perDay: { ro: '/zi', ru: '/день', en: '/day' },
  from: { ro: 'de la', ru: 'от', en: 'from' },
  bookNow: { ro: 'Rezervă acum', ru: 'Забронировать', en: 'Book now' },
  rentNow: { ro: 'Închiriază', ru: 'Арендовать', en: 'Rent Now' },
  viewDetails: { ro: 'Vezi detalii', ru: 'Подробнее', en: 'View details' },
  
  // Car details
  transmission: { ro: 'Transmisie', ru: 'Коробка передач', en: 'Transmission' },
  fuel: { ro: 'Combustibil', ru: 'Топливо', en: 'Fuel' },
  seats: { ro: 'Locuri', ru: 'Мест', en: 'Seats' },
  luggage: { ro: 'Bagaje', ru: 'Багаж', en: 'Luggage' },
  doors: { ro: 'Uși', ru: 'Двери', en: 'Doors' },
  
  // Transmission types
  manual: { ro: 'Manuală', ru: 'Механическая', en: 'Manual' },
  automatic: { ro: 'Automată', ru: 'Автоматическая', en: 'Automatic' },
  
  // Fuel types
  petrol: { ro: 'Benzină', ru: 'Бензин', en: 'Petrol' },
  diesel: { ro: 'Diesel', ru: 'Дизель', en: 'Diesel' },
  hybrid: { ro: 'Hibrid', ru: 'Гибрид', en: 'Hybrid' },
  electric: { ro: 'Electric', ru: 'Электро', en: 'Electric' },
  
  // Footer
  footerTitle: { ro: 'Închirieri Auto Non-Stop în Chișinău și Moldova', ru: 'Аренда автомобилей Non-Stop в Кишиневе и Молдове', en: 'Non-Stop Car Rentals in Chisinau and Moldova' },
  footerDesc: { 
    ro: 'Servicii profesionale de închirieri auto pentru nevoi personale sau afaceri.', 
    ru: 'Профессиональные услуги аренды автомобилей для личных или деловых нужд.', 
    en: 'Professional car rental services for personal or business needs.' 
  },
  quickLinks: { ro: 'Link-uri rapide', ru: 'Быстрые ссылки', en: 'Quick Links' },
  contactUs: { ro: 'Contactează-ne', ru: 'Связаться с нами', en: 'Contact Us' },
  phone: { ro: 'Telefon', ru: 'Телефон', en: 'Phone' },
  email: { ro: 'Email', ru: 'Email', en: 'Email' },
  address: { ro: 'Adresă', ru: 'Адрес', en: 'Address' },
  allRightsReserved: { ro: 'Toate drepturile rezervate', ru: 'Все права защищены', en: 'All rights reserved' },
  
  // Dashboard
  myBookings: { ro: 'Rezervările mele', ru: 'Мои бронирования', en: 'My Bookings' },
  bookings: { ro: 'Rezervări', ru: 'Бронирования', en: 'Bookings' },
  profile: { ro: 'Profil', ru: 'Профиль', en: 'Profile' },
  logout: { ro: 'Ieșire', ru: 'Выход', en: 'Logout' },
  
  // Admin Dashboard
  dashboard: { ro: 'Tablou de bord', ru: 'Панель управления', en: 'Dashboard' },
  adminPanel: { ro: 'Panou Admin', ru: 'Панель Админа', en: 'Admin Panel' },
  manageCars: { ro: 'Gestionează mașini', ru: 'Управление автомобилями', en: 'Manage Cars' },
  manageBookings: { ro: 'Gestionează rezervări', ru: 'Управление бронированиями', en: 'Manage Bookings' },
  manageUsers: { ro: 'Gestionează utilizatori', ru: 'Управление пользователями', en: 'Manage Users' },
  
  // Common
  cancel: { ro: 'Anulează', ru: 'Отмена', en: 'Cancel' },
  save: { ro: 'Salvează', ru: 'Сохранить', en: 'Save' },
  edit: { ro: 'Modifică', ru: 'Редактировать', en: 'Edit' },
  delete: { ro: 'Șterge', ru: 'Удалить', en: 'Delete' },
  confirm: { ro: 'Confirmă', ru: 'Подтвердить', en: 'Confirm' },
  back: { ro: 'Înapoi', ru: 'Назад', en: 'Back' },
  
  // Additional translations
  name: { ro: 'Nume', ru: 'Имя', en: 'Name' },
  message: { ro: 'Mesaj', ru: 'Сообщение', en: 'Message' },
  send: { ro: 'Trimite', ru: 'Отправить', en: 'Send' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('ro');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const context = useContext(LanguageContext);
  // Temporar: returnează un obiect default dacă context-ul lipsește
  if (!context) {
    console.error('useLanguage must be used within a LanguageProvider');
    return {
      language: 'ro' as Language,
      setLanguage: () => {},
      t: (key: string) => key
    };
  }
  return context;
}