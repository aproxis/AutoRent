import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Car,
  Calendar,
  Users,
  DollarSign,
  Menu,
  X,
  LogOut,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Download,
  MapPin,
  Phone,
  Mail,
  Clock,
  Globe,
  ChevronDown,
  User,
  Settings,
  Check,
  XCircle,
  FileText,
  Fuel,
  Gauge,
  Users as UsersIcon,
  TrendingUp,
  Navigation,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useCars } from '../contexts/CarsContext';
import { useNavigate } from 'react-router';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import imgRentAutoParkLogo from 'figma:asset/9dc2741c80442a9c10210d581cef155e54689565.png';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { ro, ru, enUS } from 'date-fns/locale';
import { CarFormModal } from '../components/CarFormModal';
import { AddUserModal } from '../components/AddUserModal';
import { AdminBookingModal } from '../components/AdminBookingModal';
import type { User as AuthUser } from '../contexts/AuthContext';

// Admin Dashboard Component - Compact Layout
export function AdminDashboard() {
  const { language, setLanguage } = useLanguage();
  const { logout, user } = useAuth();
  const { 
    cars, 
    bookings, 
    addCar, 
    updateCar, 
    deleteCar,
    addBooking,
    approveBooking,
    cancelBooking,
    completeBooking,
    getCarById
  } = useCars();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [notificationDropdownOpen, setNotificationDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // Modal states
  const [addCarModalOpen, setAddCarModalOpen] = useState(false);
  const [editCarModalOpen, setEditCarModalOpen] = useState(false);
  const [viewCarModalOpen, setViewCarModalOpen] = useState(false);
  const [viewBookingModalOpen, setViewBookingModalOpen] = useState(false);
  const [viewCustomerModalOpen, setViewCustomerModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [activityModalOpen, setActivityModalOpen] = useState(false);
  const [notificationsModalOpen, setNotificationsModalOpen] = useState(false);
  const [addUserModalOpen, setAddUserModalOpen] = useState(false);
  const [addBookingModalOpen, setAddBookingModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Car form state
  const [carForm, setCarForm] = useState({
    name: '',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    color: '',
    engineSize: '',
    category: 'crossover',
    pricePerDay: 0,
    priceTier6to10: 0,
    priceTier11to15: 0,
    priceTier16to30: 0,
    priceTier31plus: 0,
    deposit: 300,
    transmission: 'manual' as 'manual' | 'automatic',
    fuel: 'petrol' as 'petrol' | 'diesel' | 'hybrid' | 'electric',
    fuelConsumption: 0,
    seats: 5,
    luggage: 2,
    doors: 4,
    featured: false,
    descriptionRo: '',
    descriptionRu: '',
    descriptionEn: '',
    features: [] as string[],
    imageUrls: [] as string[],
  });

  const [newFeature, setNewFeature] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  // Filter states
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateRange, setDateRange] = useState<{ from: Date | null; to: Date | null }>({ from: null, to: null });

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Bulk selection
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Translations
  const t = {
    ro: {
      dashboard: 'Tablou de bord',
      cars: 'Automobile',
      bookings: 'Rezervări',
      customers: 'Clienți',
      settings: 'Setări',
      logout: 'Deconectare',
      overview: 'Prezentare generală',
      totalRevenue: 'Venit Total',
      totalBookings: 'Total Rezervări',
      activeCustomers: 'Clienți Activi',
      availableCars: 'Mașini Disponibile',
      revenueOverview: 'Evoluție Venit',
      bookingStatus: 'Status Rezervări',
      topCars: 'Cele mai închiriate',
      recentBookings: 'Rezervări Recente',
      viewAll: 'Vezi tot',
      thisMonth: 'Luna aceasta',
      inProgress: 'În desfășurare',
      completed: 'Finalizate',
      cancelled: 'Anulate',
      pending: 'În așteptare',
      allCars: 'Toate Mașinile',
      addCar: 'Adaugă Mașină',
      available: 'Disponibil',
      rented: 'Închiriat',
      maintenance: 'Mentenanță',
      search: 'Caută...',
      status: 'Status',
      price: 'Preț',
      category: 'Categorie',
      actions: 'Acțiuni',
      allBookings: 'Toate Rezervările',
      customer: 'Client',
      car: 'Mașină',
      dates: 'Perioadă',
      amount: 'Sumă',
      allCustomers: 'Toți Clienții',
      totalSpent: 'Total Cheltuit',
      bookingsCount: 'Rezervări',
      profile: 'Profil',
      notifications: 'Notificări',
      markAllRead: 'Marchează toate ca citite',
      viewDetails: 'Vezi detalii',
      edit: 'Editează',
      delete: 'Șterge',
      cancel: 'Anulează',
      save: 'Salvează',
      confirm: 'Confirmă',
      deleteConfirm: 'Ești sigur că vrei să ștergi acest element?',
      filters: 'Filtre',
      all: 'Toate',
      exportCSV: 'Exportă CSV',
      exportExcel: 'Exportă Excel',
      bulkActions: 'Acțiuni în masă',
      deleteSelected: 'Șterge selectate',
      page: 'Pagina',
      of: 'din',
      carDetails: 'Detalii Mașină',
      bookingDetails: 'Detalii Rezervare',
      customerDetails: 'Detalii Client',
      transmission: 'Transmisie',
      fuelType: 'Combustibil',
      seats: 'Locuri',
      year: 'An',
      carName: 'Nume Mașină',
      pricePerDay: 'Preț/Zi',
      customerName: 'Nume Client',
      email: 'Email',
      phone: 'Telefon',
      startDate: 'Data început',
      endDate: 'Data sfârșit',
      totalDays: 'Total zile',
      addSuccess: 'Mașină adăugată cu succes!',
      editSuccess: 'Modificările au fost salvate!',
      deleteSuccess: 'Element șters cu succes!',
      noResults: 'Nu s-au găsit rezultate',
      prev: 'Anterior',
      next: 'Următorul',
      allStatus: 'Toate',
    },
    ru: {
      dashboard: 'Панель управления',
      cars: 'Автомобили',
      bookings: 'Бронирования',
      customers: 'Клиенты',
      settings: 'Настройки',
      logout: 'Выход',
      overview: 'Обз��р',
      totalRevenue: 'Общий Доход',
      totalBookings: 'Всего Бронирований',
      activeCustomers: 'Активные Клиенты',
      availableCars: 'Доступные Авто',
      revenueOverview: 'Обзор Дохода',
      bookingStatus: 'Статус Бронирований',
      topCars: 'Топ Аренды',
      recentBookings: 'Недавние Бронирования',
      viewAll: 'Смотреть все',
      thisMonth: 'Этот месяц',
      inProgress: 'В процессе',
      completed: 'Завершено',
      cancelled: 'Отменено',
      pending: 'Ожидание',
      allCars: 'Все Автомобили',
      addCar: 'Добавить Авто',
      available: 'Доступно',
      rented: 'Арендовано',
      maintenance: 'Обслуживание',
      search: 'Поиск...',
      status: 'Статус',
      price: 'Цена',
      category: 'Категория',
      actions: 'Действия',
      allBookings: 'Все Бронирования',
      customer: 'Клиент',
      car: 'Автомобиль',
      dates: 'Период',
      amount: 'Сумма',
      allCustomers: 'Все Клиенты',
      totalSpent: 'Всего Потрачено',
      bookingsCount: 'Бронирований',
      profile: 'Профиль',
      notifications: 'Уведомления',
      markAllRead: 'Отметить все как прочитанные',
      viewDetails: 'Просмотр',
      edit: 'Редактировать',
      delete: 'Удалить',
      cancel: 'Отмена',
      save: 'Сохранить',
      confirm: 'Подтвердить',
      deleteConfirm: 'Вы уверены, что хотите удалить этот элемент?',
      filters: 'Фильтры',
      all: 'Все',
      exportCSV: 'Экспорт CSV',
      exportExcel: 'Экспорт Excel',
      bulkActions: 'Массовые действия',
      deleteSelected: 'Удалить выбранные',
      page: 'Страница',
      of: 'из',
      carDetails: 'Детали Авто',
      bookingDetails: 'Детали Бронирования',
      customerDetails: 'Детали Клиента',
      transmission: 'Коробка',
      fuelType: 'Топливо',
      seats: 'Мест',
      year: 'Год',
      carName: 'Название',
      pricePerDay: 'Цена/День',
      customerName: 'Имя Клиента',
      email: 'Email',
      phone: 'Телефон',
      startDate: 'Дата начала',
      endDate: 'Дата окончания',
      totalDays: 'Всего дней',
      addSuccess: 'Автомобиль добавлен!',
      editSuccess: 'Изменения сохранены!',
      deleteSuccess: 'Элемент удален!',
      noResults: 'Результаты не найдены',
      prev: 'Предыдущая',
      next: 'Следующая',
      allStatus: 'Все',
    },
    en: {
      dashboard: 'Dashboard',
      cars: 'Cars',
      bookings: 'Bookings',
      customers: 'Customers',
      settings: 'Settings',
      logout: 'Logout',
      overview: 'Overview',
      totalRevenue: 'Total Revenue',
      totalBookings: 'Total Bookings',
      activeCustomers: 'Active Customers',
      availableCars: 'Available Cars',
      revenueOverview: 'Revenue Overview',
      bookingStatus: 'Booking Status',
      topCars: 'Top Rented Cars',
      recentBookings: 'Recent Bookings',
      viewAll: 'View All',
      thisMonth: 'This month',
      inProgress: 'In Progress',
      completed: 'Completed',
      cancelled: 'Cancelled',
      pending: 'Pending',
      allCars: 'All Cars',
      addCar: 'Add Car',
      available: 'Available',
      rented: 'Rented',
      maintenance: 'Maintenance',
      search: 'Search...',
      status: 'Status',
      price: 'Price',
      category: 'Category',
      actions: 'Actions',
      allBookings: 'All Bookings',
      customer: 'Customer',
      car: 'Car',
      dates: 'Period',
      amount: 'Amount',
      allCustomers: 'All Customers',
      totalSpent: 'Total Spent',
      bookingsCount: 'Bookings',
      profile: 'Profile',
      notifications: 'Notifications',
      markAllRead: 'Mark all as read',
      viewDetails: 'View Details',
      edit: 'Edit',
      delete: 'Delete',
      cancel: 'Cancel',
      save: 'Save',
      confirm: 'Confirm',
      deleteConfirm: 'Are you sure you want to delete this item?',
      filters: 'Filters',
      all: 'All',
      exportCSV: 'Export CSV',
      exportExcel: 'Export Excel',
      bulkActions: 'Bulk Actions',
      deleteSelected: 'Delete Selected',
      page: 'Page',
      of: 'of',
      carDetails: 'Car Details',
      bookingDetails: 'Booking Details',
      customerDetails: 'Customer Details',
      transmission: 'Transmission',
      fuelType: 'Fuel Type',
      seats: 'Seats',
      year: 'Year',
      carName: 'Car Name',
      pricePerDay: 'Price/Day',
      customerName: 'Customer Name',
      email: 'Email',
      phone: 'Phone',
      startDate: 'Start Date',
      endDate: 'End Date',
      totalDays: 'Total Days',
      addSuccess: 'Car added successfully!',
      editSuccess: 'Changes saved successfully!',
      deleteSuccess: 'Item deleted successfully!',
      noResults: 'No results found',
      prev: 'Previous',
      next: 'Next',
      allStatus: 'All',
    },
  };

  const trans = t[language];

  // Real Data Statistics
  const totalRevenue = bookings
    .filter(b => b.status === 'completed')
    .reduce((sum, b) => sum + b.totalPrice, 0);
  
  const availableCarsCount = cars.filter(c => c.status === 'available').length;
  const uniqueCustomers = new Set(bookings.map(b => b.userId)).size;

  const stats = [
    {
      label: trans.totalRevenue,
      value: `€${totalRevenue.toFixed(0)}`,
      change: '+12.5%',
      isPositive: true,
      icon: DollarSign,
      bgColor: '#FEE2E2',
      iconColor: '#DC2626',
    },
    {
      label: trans.totalBookings,
      value: String(bookings.length),
      change: `${bookings.filter(b => b.status === 'pending').length} noi`,
      isPositive: true,
      icon: Calendar,
      bgColor: '#EDE9FE',
      iconColor: '#7C3AED',
    },
    {
      label: trans.activeCustomers,
      value: String(uniqueCustomers),
      change: '+23.1%',
      isPositive: true,
      icon: Users,
      bgColor: '#DBEAFE',
      iconColor: '#2563EB',
    },
    {
      label: trans.availableCars,
      value: `${availableCarsCount}/${cars.length}`,
      change: `${cars.filter(c => c.status === 'rented').length} închiriate`,
      isPositive: availableCarsCount > cars.length / 2,
      icon: Car,
      bgColor: '#D1FAE5',
      iconColor: '#059669',
    },
  ];

  const additionalStats = [
    { label: 'Rata de Ocupare', value: '75%', change: '+5.2%', isPositive: true, color: '#3b82f6' },
    { label: 'Venit Mediu/Rezervare', value: '€190', change: '+€15', isPositive: true, color: '#10b981' },
    { label: 'Durată Medie Închiriere', value: '4.2 zile', change: '+0.3', isPositive: true, color: '#f59e0b' },
    { label: 'Rata Returnare la Timp', value: '96%', change: '+2%', isPositive: true, color: '#8b5cf6' },
  ];

  const fleetStatus = [
    { status: 'Disponibile', count: cars.filter(c => c.status === 'available').length, color: '#10b981', icon: Car },
    { status: 'Închiriate', count: cars.filter(c => c.status === 'rented').length, color: '#3b82f6', icon: Calendar },
    { status: 'Mentenanță', count: cars.filter(c => c.status === 'maintenance').length, color: '#f59e0b', icon: Settings },
  ];

  const recentActivity = [
    { type: 'booking', action: 'Rezervare nouă', user: 'Ion Popescu', car: 'BMW X5', time: '5 min', icon: Calendar },
    { type: 'payment', action: 'Plată primită', user: 'Maria Ionescu', amount: '€445', time: '15 min', icon: DollarSign },
    { type: 'return', action: 'Mașină returnată', user: 'Andrei Cojocaru', car: 'Mercedes E-Class', time: '1h', icon: Car },
    { type: 'booking', action: 'Rezervare confirmată', user: 'Elena Rusu', car: 'Audi A4', time: '2h', icon: Calendar },
  ];

  const allRecentActivity = [
    { type: 'booking', action: 'Rezervare nouă', user: 'Ion Popescu', car: 'BMW X5', time: '5 min', icon: Calendar },
    { type: 'payment', action: 'Plată primită', user: 'Maria Ionescu', amount: '€445', time: '15 min', icon: DollarSign },
    { type: 'return', action: 'Mașină returnată', user: 'Andrei Cojocaru', car: 'Mercedes E-Class', time: '1h', icon: Car },
    { type: 'booking', action: 'Rezervare confirmată', user: 'Elena Rusu', car: 'Audi A4', time: '2h', icon: Calendar },
    { type: 'customer', action: 'Client nou înregistrat', user: 'Vlad Mihai', time: '3h', icon: Users },
    { type: 'payment', action: 'Plată primită', user: 'Ana Popescu', amount: '€320', time: '4h', icon: DollarSign },
    { type: 'booking', action: 'Rezervare anulată', user: 'Dan Mocanu', car: 'Tesla Model 3', time: '5h', icon: XCircle },
    { type: 'return', action: 'Mașină returnată', user: 'Sofia Dumitru', car: 'BMW Seria 3', time: '6h', icon: Car },
    { type: 'booking', action: 'Rezervare nouă', user: 'Cristian Popa', car: 'Porsche 911', time: '7h', icon: Calendar },
    { type: 'payment', action: 'Plată primită', user: 'Gabriela Stan', amount: '€580', time: '8h', icon: DollarSign },
    { type: 'customer', action: 'Client nou înregistrat', user: 'Radu Ionescu', time: '9h', icon: Users },
    { type: 'booking', action: 'Rezervare confirmată', user: 'Laura Matei', car: 'Range Rover', time: '10h', icon: Calendar },
  ];

  const revenueData = [
    { month: 'Ian', revenue: 28000 },
    { month: 'Feb', revenue: 32000 },
    { month: 'Mar', revenue: 29000 },
    { month: 'Apr', revenue: 38000 },
    { month: 'Mai', revenue: 42000 },
    { month: 'Iun', revenue: 45231 },
  ];

  const bookingStatusData = [
    { name: trans.inProgress, value: 45, color: '#3b82f6' },
    { name: trans.completed, value: 142, color: '#10b981' },
    { name: trans.cancelled, value: 18, color: '#ef4444' },
    { name: trans.pending, value: 33, color: '#f59e0b' },
  ];

  const topCars = [
    { car: cars[0], bookings: 42, revenue: '€12,450' },
    { car: cars[1], bookings: 38, revenue: '€10,890' },
    { car: cars[2], bookings: 35, revenue: '€9,240' },
    { car: cars[3], bookings: 28, revenue: '€8,120' },
  ];

  const recentBookings = [
    {
      id: '#BK-2401',
      customer: 'Ion Popescu',
      car: cars[0]?.name || 'Unknown Car',
      date: '14 Ian - 18 Ian',
      status: 'active',
      amount: '€445',
    },
    {
      id: '#BK-2402',
      customer: 'Maria Ionescu',
      car: cars[1]?.name || 'Unknown Car',
      date: '13 Ian - 20 Ian',
      status: 'pending',
      amount: '€375',
    },
    {
      id: '#BK-2403',
      customer: 'Andrei Cojocaru',
      car: cars[2]?.name || 'Unknown Car',
      date: '10 Ian - 12 Ian',
      status: 'completed',
      amount: '€520',
    },
    {
      id: '#BK-2404',
      customer: 'Elena Rusu',
      car: cars[3]?.name || 'Unknown Car',
      date: '11 Ian - 15 Ian',
      status: 'active',
      amount: '€410',
    },
    {
      id: '#BK-2405',
      customer: 'Vlad Mihai',
      car: cars[0]?.name || 'Unknown Car',
      date: '8 Ian - 10 Ian',
      status: 'completed',
      amount: '€380',
    },
  ];

  const allBookings = [
    ...recentBookings,
    {
      id: '#BK-2406',
      customer: 'Ana Popovici',
      car: cars[1]?.name || 'Unknown Car',
      date: '15 Ian - 22 Ian',
      status: 'active',
      amount: '€640',
    },
    {
      id: '#BK-2407',
      customer: 'Sergiu Lungu',
      car: cars[2]?.name || 'Unknown Car',
      date: '9 Ian - 11 Ian',
      status: 'completed',
      amount: '€290',
    },
    {
      id: '#BK-2408',
      customer: 'Diana Mereuță',
      car: cars[3]?.name || 'Unknown Car',
      date: '16 Ian - 20 Ian',
      status: 'pending',
      amount: '€480',
    },
  ];

  const [customers, setCustomers] = useState(() => {
    const savedCustomers = localStorage.getItem('adminCustomers');
    if (savedCustomers) {
      return JSON.parse(savedCustomers);
    }
    return [
      { id: '1', name: 'Ion Popescu', email: 'ion.popescu@email.com', phone: '+373 69 123 456', bookings: 5, totalSpent: '€1,850', role: 'user' },
      { id: '2', name: 'Maria Ionescu', email: 'maria.ionescu@email.com', phone: '+373 69 234 567', bookings: 3, totalSpent: '€920', role: 'user' },
      { id: '3', name: 'Andrei Cojocaru', email: 'andrei.cojocaru@email.com', phone: '+373 69 345 678', bookings: 7, totalSpent: '€2,640', role: 'user' },
      { id: '4', name: 'Elena Rusu', email: 'elena.rusu@email.com', phone: '+373 69 456 789', bookings: 4, totalSpent: '€1,520', role: 'user' },
      { id: '5', name: 'Vlad Mihai', email: 'vlad.mihai@email.com', phone: '+373 69 567 890', bookings: 2, totalSpent: '€780', role: 'user' },
      { id: '6', name: 'Ana Popovici', email: 'ana.popovici@email.com', phone: '+373 69 678 901', bookings: 6, totalSpent: '€2,100', role: 'user' },
    ];
  });

  const [notifications, setNotifications] = useState([
    { id: 1, type: 'booking', message: 'Rezervare nouă de la Ion Popescu', time: '5 min', unread: true },
    { id: 2, type: 'payment', message: 'Plată primită: €445', time: '1h', unread: true },
    { id: 3, type: 'alert', message: 'Mașină în mentenanță: BMW X5', time: '3h', unread: false },
    { id: 4, type: 'booking', message: 'Rezervare anulată #BK-2390', time: '1 zi', unread: false },
    { id: 5, type: 'payment', message: 'Plată primită: €320', time: '2 zile', unread: false },
    { id: 6, type: 'booking', message: 'Rezervare nouă de la Maria Ionescu', time: '3 zile', unread: false },
    { id: 7, type: 'alert', message: 'Contract expiră în 3 zile - Audi A6', time: '4 zile', unread: false },
    { id: 8, type: 'payment', message: 'Plată primită: €580', time: '5 zile', unread: false },
  ]);

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
    toast.success('Toate notificările au fost marcate ca citite');
  };

  const carsWithStatus = cars.map((car, index) => ({
    ...car,
    status: index % 3 === 0 ? 'available' : index % 3 === 1 ? 'rented' : 'maintenance',
  }));

  // GPS locations for cars (mock data - centered around Chișinău, Moldova)
  const carLocations = [
    { id: 1, car: cars[0]?.name || 'Mercedes-Benz S-Class', lat: 47.0105, lng: 28.8638, status: 'active', customer: 'Ion Popescu' },
    { id: 2, car: cars[1]?.name || 'BMW 7 Series', lat: 46.9997, lng: 28.8575, status: 'active', customer: 'Ana Popovici' },
    { id: 3, car: cars[2]?.name || 'Audi A8', lat: 47.0248, lng: 28.8321, status: 'active', customer: 'Andrei Cojocaru' },
    { id: 4, car: cars[3]?.name || 'Porsche Cayenne', lat: 47.0312, lng: 28.8512, status: 'active', customer: 'Elena Rusu' },
    { id: 5, car: cars[4]?.name || 'Range Rover', lat: 46.9852, lng: 28.8785, status: 'active', customer: 'Sergiu Lungu' },
  ];

  // Bookings Statistics
  const bookingStats = [
    {
      title: 'Total Rezervări',
      value: allBookings.length.toString(),
      change: '+12.5%',
      trend: 'up',
      icon: Calendar,
      color: 'blue',
    },
    {
      title: 'Active Acum',
      value: allBookings.filter(b => b.status === 'active').length.toString(),
      change: '+8.2%',
      trend: 'up',
      icon: Clock,
      color: 'emerald',
    },
    {
      title: 'În Așteptare',
      value: allBookings.filter(b => b.status === 'pending').length.toString(),
      change: '-3.1%',
      trend: 'down',
      icon: FileText,
      color: 'amber',
    },
    {
      title: 'Completate',
      value: allBookings.filter(b => b.status === 'completed').length.toString(),
      change: '+15.8%',
      trend: 'up',
      icon: Check,
      color: 'purple',
    },
  ];


  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: trans.dashboard },
    { id: 'bookings', icon: Calendar, label: trans.bookings },
    { id: 'cars', icon: Car, label: trans.cars },
    { id: 'customers', icon: Users, label: trans.customers },
  ];

  const languageNames = {
    ro: 'Română',
    ru: 'Русский',
    en: 'English',
  };

  const getStatusBadge = (status: string) => {
    const config = {
      active: { bg: 'bg-blue-100 text-blue-700', label: trans.inProgress },
      pending: { bg: 'bg-amber-100 text-amber-700', label: trans.pending },
      completed: { bg: 'bg-emerald-100 text-emerald-700', label: trans.completed },
      cancelled: { bg: 'bg-red-100 text-red-700', label: trans.cancelled },
      available: { bg: 'bg-emerald-100 text-emerald-700', label: trans.available },
      rented: { bg: 'bg-blue-100 text-blue-700', label: trans.rented },
      maintenance: { bg: 'bg-amber-100 text-amber-700', label: trans.maintenance },
    };
    const { bg, label } = config[status as keyof typeof config] || config.pending;
    return <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${bg}`}>{label}</span>;
  };

  // Filtering logic
  const filteredCars = carsWithStatus.filter((car) => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || car.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || car.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const filteredBookings = allBookings.filter((booking) => {
    const matchesSearch = booking.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.car.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // Pagination logic
  const getPaginatedData = (data: any[]) => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  };

  const totalPages = (data: any[]) => Math.ceil(data.length / itemsPerPage);

  // Bulk selection
  const toggleSelectAll = (data: any[]) => {
    if (selectedIds.length === data.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(data.map((item) => item.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Export functions
  const exportToCSV = (data: any[], filename: string) => {
    const csv = [
      Object.keys(data[0]).join(','),
      ...data.map((row) => Object.values(row).join(',')),
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    toast.success('CSV exported successfully!');
  };

  // Action handlers
  const handleAddCar = (data: any) => {
    // Validare
    if (!data.name || !data.brand || !data.pricePerDay) {
      toast.error(trans.fillRequired || 'Please fill all required fields');
      return;
    }

    try {
      // Creare mașină nouă în CarsContext
      addCar({
        name: data.name,
        brand: data.brand,
        model: data.model,
        year: data.year,
        color: data.color,
        engineSize: data.engineSize,
        category: data.category,
        pricePerDay: data.pricePerDay,
        priceTier6to10: data.priceTier6to10 || data.pricePerDay,
        priceTier11to15: data.priceTier11to15 || data.pricePerDay,
        priceTier16to30: data.priceTier16to30 || data.pricePerDay,
        priceTier31plus: data.priceTier31plus || data.pricePerDay,
        deposit: data.deposit,
        transmission: data.transmission,
        fuel: data.fuel,
        fuelConsumption: data.fuelConsumption,
        driveType: data.driveType || 'fwd',
        seats: data.seats,
        luggage: data.luggage,
        doors: data.doors,
        featured: data.featured,
        descriptionRo: data.descriptionRo,
        descriptionRu: data.descriptionRu,
        descriptionEn: data.descriptionEn,
        features: data.features,
        imageUrls: data.imageUrls,
      });
      
      setAddCarModalOpen(false);
      toast.success(trans.addSuccess);
    } catch (error) {
      toast.error('Eroare la adăugarea mașinii');
    }
  };

  const handleEditCar = (data?: any) => {
    if (data && selectedItem) {
      try {
        updateCar(selectedItem.id, {
          name: data.name,
          brand: data.brand,
          model: data.model,
          year: data.year,
          color: data.color,
          engineSize: data.engineSize,
          category: data.category,
          pricePerDay: data.pricePerDay,
          priceTier6to10: data.priceTier6to10 || data.pricePerDay,
          priceTier11to15: data.priceTier11to15 || data.pricePerDay,
          priceTier16to30: data.priceTier16to30 || data.pricePerDay,
          priceTier31plus: data.priceTier31plus || data.pricePerDay,
          deposit: data.deposit,
          transmission: data.transmission,
          fuel: data.fuel,
          fuelConsumption: data.fuelConsumption,
          driveType: data.driveType || 'fwd',
          seats: data.seats,
          luggage: data.luggage,
          doors: data.doors,
          featured: data.featured,
          descriptionRo: data.descriptionRo,
          descriptionRu: data.descriptionRu,
          descriptionEn: data.descriptionEn,
          features: data.features,
          imageUrls: data.imageUrls,
        });
        setEditCarModalOpen(false);
        toast.success(trans.editSuccess);
      } catch (error) {
        toast.error('Eroare la actualizare');
      }
    }
  };

  const handleDeleteCar = (carId: string) => {
    try {
      deleteCar(carId);
      toast.success(trans.deleteSuccess || 'Mașină ștearsă cu succes');
      setDeleteModalOpen(false);
      setSelectedItem(null);
    } catch (error) {
      toast.error('Nu se poate șterge! Mașina are rezervări active.');
    }
  };

  const handleApproveBooking = (bookingId: string) => {
    try {
      approveBooking(bookingId);
      toast.success('Rezervare aprobată cu succes!');
    } catch (error) {
      toast.error('Eroare la aprobare');
    }
  };

  const handleCancelBooking = (bookingId: string) => {
    try {
      cancelBooking(bookingId);
      toast.success('Rezervare anulată');
    } catch (error) {
      toast.error('Eroare la anulare');
    }
  };

  const handleCompleteBooking = (bookingId: string) => {
    try {
      completeBooking(bookingId);
      toast.success('Rezervare finalizată');
    } catch (error) {
      toast.error('Eroare');
    }
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setCarForm(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }));
      setNewFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setCarForm(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const addImageUrl = () => {
    if (newImageUrl.trim()) {
      setCarForm(prev => ({
        ...prev,
        imageUrls: [...prev.imageUrls, newImageUrl.trim()]
      }));
      setNewImageUrl('');
    }
  };

  const removeImageUrl = (index: number) => {
    setCarForm(prev => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, i) => i !== index)
    }));
  };

  const handleDelete = () => {
    setDeleteModalOpen(false);
    toast.success(trans.deleteSuccess);
  };

  const handleBulkDelete = () => {
    setSelectedIds([]);
    toast.success(`${selectedIds.length} ${trans.deleteSuccess}`);
  };

  // User management functions
  const handleAddUser = (userData: Omit<User, 'id'>) => {
    const newUser = {
      ...userData,
      id: `user-${Date.now()}`,
      bookings: 0,
      totalSpent: '€0',
    };
    
    const updatedCustomers = [...customers, newUser];
    setCustomers(updatedCustomers);
    localStorage.setItem('adminCustomers', JSON.stringify(updatedCustomers));
    
    toast.success(language === 'ro' ? 'Utilizator adăugat cu succes!' : 
                  language === 'ru' ? 'Пользователь успешно добавлен!' : 
                  'User added successfully!');
  };

  // Booking management functions
  const handleAddBooking = (bookingData: any) => {
    const car = getCarById(bookingData.carId);
    
    // Transformă datele în formatul așteptat de CarsContext Booking interface
    const bookingForContext = {
      carId: bookingData.carId,
      carName: bookingData.carName || car?.name || '',
      carImage: car?.imageUrls?.[0] || '',
      userId: bookingData.customerId || '',
      userName: bookingData.customerName || '',
      userEmail: bookingData.customerEmail || '',
      userPhone: bookingData.customerPhone || '',
      pickupLocation: bookingData.pickupLocation || 'office',
      pickupDate: bookingData.pickupDate,
      returnDate: bookingData.returnDate,
      totalDays: bookingData.totalDays || 0,
      pricePerDay: car?.pricePerDay || 0,
      totalPrice: bookingData.totalPrice || 0,
      deposit: car?.deposit || 0,
      status: bookingData.status || 'confirmed',
    };
    
    // Adaugă rezervarea prin CarsContext
    addBooking(bookingForContext);
    
    // Actualizează statisticile clientului dacă nu e guest
    if (!bookingData.isGuest && bookingData.customerId) {
      const updatedCustomers = customers.map(customer => {
        if (customer.id === bookingData.customerId) {
          return {
            ...customer,
            bookings: (customer.bookings || 0) + 1,
            totalSpent: `€${(parseFloat(customer.totalSpent?.replace('€', '') || '0') + bookingData.totalPrice).toFixed(0)}`,
          };
        }
        return customer;
      });
      setCustomers(updatedCustomers);
      localStorage.setItem('adminCustomers', JSON.stringify(updatedCustomers));
    }
    
    toast.success(language === 'ro' ? 'Rezervare adăugată cu succes!' : 
                  language === 'ru' ? 'Бронирование успешно добавлено!' : 
                  'Booking added successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Horizontal Menu */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Logo + Navigation */}
            <div className="flex items-center gap-8">
              {/* Logo */}
              <button onClick={() => setActiveTab('dashboard')}>
                <img src={imgRentAutoParkLogo} alt="Rent AutoPark" className="h-9 w-auto cursor-pointer hover:opacity-80 transition-opacity" />
              </button>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setCurrentPage(1);
                      setSearchQuery('');
                      setStatusFilter('all');
                      setCategoryFilter('all');
                      setSelectedIds([]);
                    }}
                    className={`px-4 py-2 rounded-lg transition-colors font-medium text-sm ${
                      activeTab === item.id
                        ? 'text-[#FE5001]'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Menu className="w-5 h-5 text-gray-600" />
              </button>

              {/* Notifications Dropdown */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => setNotificationDropdownOpen(!notificationDropdownOpen)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors relative"
                >
                  <Bell className="w-5 h-5 text-gray-600" />
                  {notifications.filter((n) => n.unread).length > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FE5001] rounded-full"></span>
                  )}
                </button>

                <AnimatePresence>
                  {notificationDropdownOpen && (
                    <>
                      <div onClick={() => setNotificationDropdownOpen(false)} className="fixed inset-0 z-40" />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50"
                      >
                        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                          <h3 className="font-bold text-gray-900">{trans.notifications}</h3>
                          <button 
                            onClick={handleMarkAllRead}
                            className="text-xs text-[#FE5001] font-medium hover:text-[#E54801]"
                          >
                            {trans.markAllRead}
                          </button>
                        </div>
                        <div className="max-h-80 overflow-y-auto">
                          {notifications.slice(0, 4).map((notification) => (
                            <div
                              key={notification.id}
                              className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                                notification.unread ? 'bg-blue-50/30' : ''
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <div
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                    notification.type === 'booking'
                                      ? 'bg-blue-100 text-blue-600'
                                      : notification.type === 'payment'
                                      ? 'bg-emerald-100 text-emerald-600'
                                      : 'bg-amber-100 text-amber-600'
                                  }`}
                                >
                                  {notification.type === 'booking' ? (
                                    <Calendar className="w-4 h-4" />
                                  ) : notification.type === 'payment' ? (
                                    <DollarSign className="w-4 h-4" />
                                  ) : (
                                    <Bell className="w-4 h-4" />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm text-gray-900">{notification.message}</p>
                                  <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                                </div>
                                {notification.unread && <div className="w-2 h-2 bg-[#FE5001] rounded-full mt-2"></div>}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="p-3 border-t border-gray-200">
                          <button
                            onClick={() => {
                              setNotificationsModalOpen(true);
                              setNotificationDropdownOpen(false);
                            }}
                            className="w-full text-center text-xs font-semibold text-blue-500 hover:text-blue-600 transition-colors py-1"
                          >
                            Vezi tot
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FE5001] to-[#E54801] flex items-center justify-center text-white font-bold text-sm">
                    {user?.name?.charAt(0) || 'A'}
                  </div>
                  <span className="text-sm font-medium text-gray-700 hidden xl:block">{user?.name || 'Admin'}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform hidden md:block ${
                      profileDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {profileDropdownOpen && (
                    <>
                      <div onClick={() => setProfileDropdownOpen(false)} className="fixed inset-0 z-40" />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50"
                      >
                        <div className="p-4 border-b border-gray-200">
                          <p className="font-semibold text-gray-900">{user?.name || 'Admin'}</p>
                          <p className="text-xs text-gray-500">{user?.email || 'admin@rentautopark.md'}</p>
                        </div>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors">
                          <User className="w-4 h-4 text-gray-600" />
                          <span className="text-sm text-gray-700">{trans.profile}</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors">
                          <Settings className="w-4 h-4 text-gray-600" />
                          <span className="text-sm text-gray-700">{trans.settings}</span>
                        </button>
                        <div className="border-t border-gray-200">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors text-red-600"
                          >
                            <LogOut className="w-4 h-4" />
                            <span className="text-sm font-medium">{trans.logout}</span>
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Language Dropdown */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Globe className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">{language.toUpperCase()}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${languageDropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {languageDropdownOpen && (
                    <>
                      <div onClick={() => setLanguageDropdownOpen(false)} className="fixed inset-0 z-40" />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50"
                      >
                        {(['ro', 'ru', 'en'] as const).map((lang) => (
                          <button
                            key={lang}
                            onClick={() => {
                              setLanguage(lang);
                              setLanguageDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                              language === lang
                                ? 'bg-gradient-to-r from-[#FE5001] to-[#E54801] text-white'
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <Globe className="w-4 h-4" />
                            <span className="text-sm font-medium">{languageNames[lang]}</span>
                            {language === lang && <span className="ml-auto text-xs">✓</span>}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-200 bg-gray-50"
            >
              <nav className="p-4 space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                      setCurrentPage(1);
                      setSearchQuery('');
                      setStatusFilter('all');
                      setCategoryFilter('all');
                      setSelectedIds([]);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors font-medium text-sm ${
                      activeTab === item.id
                        ? 'text-[#FE5001] bg-white'
                        : 'text-gray-600 hover:bg-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="min-h-screen bg-gray-50">
        {/* Dashboard Content */}
        {activeTab === 'dashboard' && (
          <div className="p-4 lg:p-8 space-y-6">
            {/* Top Row: 4 Stats + Additional Stats + Calendar */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* LEFT: 4 Stats Cards + Additional Stats + Calendar in same row */}
              <div className="xl:col-span-12 flex gap-5">
                {/* 4 Stats Cards 2x2 - Made Equal Size */}
                <div className="flex-1 grid grid-cols-2 gap-4">
                {stats.slice(0, 4).map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl p-5 border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: stat.bgColor }}
                      >
                        <stat.icon className="w-6 h-6" style={{ color: stat.iconColor }} />
                      </div>
                      <div
                        className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded ${
                          stat.isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {stat.isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                        {stat.change}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 truncate">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900 leading-tight">{stat.value}</p>
                    </div>
                  </motion.div>
                ))}
                </div>

                {/* Additional Stats - Same Size */}
                <div className="flex-1 grid grid-cols-2 gap-4">
                  {additionalStats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                      className="bg-white rounded-xl p-5 border border-gray-200"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{stat.label}</p>
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                            stat.isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {stat.change}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 mb-3">{stat.value}</p>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all" style={{ width: '75%', backgroundColor: stat.color }}></div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Calendar Widget - Larger Size */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-xl p-5 border border-gray-200 flex-shrink-0"
                  style={{ width: '320px' }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-gray-900">Dec 2024</h3>
                    <div className="flex items-center gap-2">
                      <button className="w-7 h-7 rounded hover:bg-gray-100 flex items-center justify-center transition-colors text-sm font-semibold">
                        ‹
                      </button>
                      <button className="w-7 h-7 rounded hover:bg-gray-100 flex items-center justify-center transition-colors text-sm font-semibold">
                        ›
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="grid grid-cols-7 gap-2">
                      {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, i) => (
                        <div key={i} className="text-center text-xs font-semibold text-gray-500">{day}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {[...Array(31)].map((_, i) => {
                        const day = i + 1;
                        const isToday = day === 3;
                        const isHighlighted = [6, 14, 17, 20, 24, 28].includes(day);
                        return (
                          <button
                            key={i}
                            className={`w-9 h-9 rounded text-xs font-medium transition-all flex items-center justify-center ${
                              isToday
                                ? 'bg-[#FE5001] text-white'
                                : isHighlighted
                                ? 'bg-blue-500 text-white'
                                : 'hover:bg-gray-100 text-gray-700'
                            }`}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Revenue Chart, Fleet Status & Recent Activity - Three Columns */}
            <div className="flex gap-4">
              {/* Revenue Chart */}
              <motion.div
                style={{ flex: '1.5' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-xl p-4 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">{trans.revenueOverview}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Luna curentă</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button className="px-3 py-1.5 text-xs font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                      2024
                    </button>
                    <button className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      2023
                    </button>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis
                      dataKey="month"
                      stroke="#9ca3af"
                      style={{ fontSize: 12, fontWeight: 600 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#9ca3af"
                      style={{ fontSize: 12, fontWeight: 600 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                        fontSize: '13px',
                        fontWeight: 600,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      fill="url(#colorRevenue)"
                      dot={{ fill: '#3B82F6', strokeWidth: 0, r: 4 }}
                      activeDot={{ r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Recent Activity */}
              <motion.div
                style={{ flex: '1' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-white rounded-xl p-4 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-gray-900">Activitate Recentă</h3>
                  <button 
                    onClick={() => setActivityModalOpen(true)}
                    className="text-xs font-semibold text-blue-500 hover:text-blue-600 transition-colors"
                  >
                    Vezi tot
                  </button>
                </div>
                <div className="space-y-2">
                  {recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-gray-50 transition-all border border-gray-100"
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                          activity.type === 'booking'
                            ? 'bg-blue-100 text-blue-600'
                            : activity.type === 'payment'
                            ? 'bg-emerald-100 text-emerald-600'
                            : activity.type === 'return'
                            ? 'bg-purple-100 text-purple-600'
                            : 'bg-amber-100 text-amber-600'
                        }`}
                      >
                        <activity.icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-900">{activity.action}</p>
                        <p className="text-[10px] font-medium text-gray-500 truncate">
                          {activity.user} {activity.car && `• ${activity.car}`} {activity.amount && `• ${activity.amount}`}
                        </p>
                      </div>
                      <p className="text-[10px] font-semibold text-gray-400 whitespace-nowrap">{activity.time}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Top Cars */}
              <motion.div
                style={{ flex: '1' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-white rounded-xl p-4 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-gray-900">Top Mașini</h3>
                  <button className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
                    <Filter className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                <div className="space-y-3">
                  {topCars.slice(0, 3).map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-all"
                    >
                      <img src={item.car.imageUrls?.[0] || ''} alt={item.car.name} className="w-16 h-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-xs text-gray-900 truncate">{item.car.name}</p>
                        <p className="text-xs font-semibold text-gray-500 mt-0.5">{item.revenue}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Recent Bookings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h3 className="text-base font-bold text-gray-900">Rezervări Recente</h3>
                <button
                  onClick={() => setActiveTab('bookings')}
                  className="text-xs font-semibold text-blue-500 hover:text-blue-600 transition-colors"
                >
                  Vezi tot
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        ID
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        {trans.customer}
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        {trans.car}
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        {trans.dates}
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        {trans.status}
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        {trans.amount}
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        {trans.actions}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentBookings.slice(0, 5).map((booking, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-3 text-sm font-medium text-gray-900">{booking.id}</td>
                        <td className="px-6 py-3 text-sm text-gray-700">{booking.customer}</td>
                        <td className="px-6 py-3 text-sm text-gray-700">{booking.car}</td>
                        <td className="px-6 py-3 text-sm text-gray-500">{booking.date}</td>
                        <td className="px-6 py-3">{getStatusBadge(booking.status)}</td>
                        <td className="px-6 py-3 text-sm font-semibold text-gray-900">{booking.amount}</td>
                        <td className="px-6 py-3">
                          <button
                            onClick={() => {
                              setSelectedItem(booking);
                              setViewBookingModalOpen(true);
                            }}
                            className="text-[#FE5001] hover:text-[#E54801] transition-colors"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}

        {/* Cars Tab */}
        {activeTab === 'cars' && (
          <div className="p-4 lg:p-8 space-y-6">
            {/* Header with Stats */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{trans.allCars}</h2>
                  <p className="text-sm text-gray-500 mt-1">{filteredCars.length} automobile în total</p>
                </div>
                <div className="flex items-center gap-3">
                  {selectedIds.length > 0 && (
                    <button
                      onClick={handleBulkDelete}
                      className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors text-sm font-semibold"
                    >
                      <Trash2 className="w-4 h-4" />
                      {trans.deleteSelected} ({selectedIds.length})
                    </button>
                  )}
                  <button
                    onClick={() => exportToCSV(filteredCars, 'cars')}
                    className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-semibold text-gray-700"
                  >
                    <Download className="w-4 h-4" />
                    {trans.exportCSV}
                  </button>
                  <button
                    onClick={() => setAddCarModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#FE5001] to-[#E54801] text-white rounded-xl hover:shadow-lg transition-shadow text-sm font-semibold"
                  >
                    <Plus className="w-5 h-5" />
                    {trans.addCar}
                  </button>
                </div>
              </div>

              {/* Fleet Statistics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-xl p-5 border border-emerald-200"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-emerald-700 mb-1">{trans.available}</p>
                      <p className="text-3xl font-bold text-emerald-900">
                        {carsWithStatus.filter(c => c.status === 'available').length}
                      </p>
                      <p className="text-xs text-emerald-600 mt-1">
                        {Math.round((carsWithStatus.filter(c => c.status === 'available').length / carsWithStatus.length) * 100)}% din flotă
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-emerald-500 flex items-center justify-center">
                      <Check className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl p-5 border border-blue-200"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-blue-700 mb-1">{trans.rented}</p>
                      <p className="text-3xl font-bold text-blue-900">
                        {carsWithStatus.filter(c => c.status === 'rented').length}
                      </p>
                      <p className="text-xs text-blue-600 mt-1">
                        {Math.round((carsWithStatus.filter(c => c.status === 'rented').length / carsWithStatus.length) * 100)}% din flotă
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-blue-500 flex items-center justify-center">
                      <Car className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl p-5 border border-amber-200"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-amber-700 mb-1">{trans.maintenance}</p>
                      <p className="text-3xl font-bold text-amber-900">
                        {carsWithStatus.filter(c => c.status === 'maintenance').length}
                      </p>
                      <p className="text-xs text-amber-600 mt-1">
                        {Math.round((carsWithStatus.filter(c => c.status === 'maintenance').length / carsWithStatus.length) * 100)}% din flotă
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-amber-500 flex items-center justify-center">
                      <Settings className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={trans.search}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FE5001] text-sm"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FE5001] text-sm font-medium"
                >
                  <option value="all">{trans.all} {trans.status}</option>
                  <option value="available">{trans.available}</option>
                  <option value="rented">{trans.rented}</option>
                  <option value="maintenance">{trans.maintenance}</option>
                </select>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FE5001] text-sm font-medium"
                >
                  <option value="all">{trans.all} {trans.category}</option>
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Sedan</option>
                  <option value="Coupe">Coupe</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>
            </div>

            {/* Cars Grid */}
            {filteredCars.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <Car className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">{trans.noResults}</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                  {getPaginatedData(filteredCars).map((car, index) => (
                    <motion.div
                      key={car.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="relative">
                        <img src={car.imageUrls?.[0] || ''} alt={car.name} className="w-full h-48 object-cover" />
                        <div className="absolute top-3 right-3 flex items-center gap-2">
                          {getStatusBadge(car.status)}
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="text-base font-bold text-gray-900 mb-1">{car.name}</h3>
                        <p className="text-sm text-gray-500 mb-3">{car.category}</p>
                        
                        {/* Car Specs */}
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          <div className="flex items-center gap-1.5">
                            <Fuel className="w-4 h-4 text-gray-400" />
                            <span className="text-xs text-gray-600">{car.fuel}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Gauge className="w-4 h-4 text-gray-400" />
                            <span className="text-xs text-gray-600">{car.transmission}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <UsersIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-xs text-gray-600">{car.seats}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-4 pt-3 border-t border-gray-100">
                          <div>
                            <p className="text-xs text-gray-500 mb-0.5">{trans.price}</p>
                            <p className="text-xl font-bold text-[#FE5001]">€{car.pricePerDay}/zi</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => {
                              setSelectedItem(car);
                              setViewCarModalOpen(true);
                            }}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-semibold text-gray-700"
                          >
                            <Eye className="w-4 h-4" />
                            Vezi
                          </button>
                          <button
                            onClick={() => {
                              // Convertește datele mașinii în format pentru CarFormModal
                              const carData = {
                                name: car.name,
                                brand: car.brand,
                                model: car.model,
                                year: car.year,
                                color: car.color,
                                engineSize: car.engineSize,
                                category: car.category,
                                pricePerDay: car.pricePerDay,
                                priceTier6to10: car.priceTier6to10,
                                priceTier11to15: car.priceTier11to15,
                                priceTier16to30: car.priceTier16to30,
                                priceTier31plus: car.priceTier31plus,
                                deposit: car.deposit,
                                transmission: car.transmission,
                                fuel: car.fuel,
                                fuelConsumption: car.fuelConsumption || 0,
                                seats: car.seats,
                                luggage: car.luggage,
                                doors: car.doors,
                                featured: car.featured,
                                descriptionRo: car.descriptionRo || '',
                                descriptionRu: car.descriptionRu || '',
                                descriptionEn: car.descriptionEn || '',
                                features: car.features || [],
                                imageUrls: car.imageUrls || [],
                              };
                              setSelectedItem({ ...car, ...carData });
                              setEditCarModalOpen(true);
                            }}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-sm font-semibold"
                          >
                            <Edit className="w-4 h-4" />
                            Editează
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages(filteredCars) > 1 && (
                  <div className="flex items-center justify-between bg-white rounded-xl border border-gray-200 p-5">
                    <p className="text-sm font-medium text-gray-600">
                      {trans.page} {currentPage} {trans.of} {totalPages(filteredCars)}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold"
                      >
                        {trans.prev}
                      </button>
                      {Array.from({ length: totalPages(filteredCars) }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`px-4 py-2.5 rounded-xl transition-colors text-sm font-semibold ${
                            currentPage === page
                              ? 'bg-[#FE5001] text-white'
                              : 'border border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                      <button
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages(filteredCars)}
                        className="px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold"
                      >
                        {trans.next}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="p-4 lg:p-8 space-y-6">

            {/* Header with Add Booking Button */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {language === 'ro' ? 'Rezervări' : language === 'ru' ? 'Бронирования' : 'Bookings'}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {language === 'ro' ? 'Gestionează toate rezervările' : language === 'ru' ? 'Управляйте всеми бронированиями' : 'Manage all bookings'}
                </p>
              </div>
              <button
                onClick={() => setAddBookingModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FE5001] to-[#E54801] text-white rounded-xl hover:shadow-lg transition-shadow"
              >
                <Plus className="w-4 h-4" />
                {language === 'ro' ? 'Adaugă Rezervare' : language === 'ru' ? 'Добавить Бронирование' : 'Add Booking'}
              </button>
            </div>

            {/* Booking Statistics & GPS Map */}
            <div className="space-y-6">
              {/* Statistics Cards - 4 Columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {bookingStats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-xl p-3 border border-gray-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                          stat.color === 'emerald' ? 'bg-emerald-100 text-emerald-600' :
                          stat.color === 'amber' ? 'bg-amber-100 text-amber-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-0.5">{stat.title}</p>
                          <p className="text-xl font-bold text-gray-900 mb-0.5">{stat.value}</p>
                          <div className={`flex items-center gap-1 text-xs font-semibold ${
                            stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                          }`}>
                            {stat.trend === 'up' ? (
                              <ArrowUpRight className="w-3 h-3" />
                            ) : (
                              <ArrowDownRight className="w-3 h-3" />
                            )}
                            {stat.change}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* GPS Live Map - Full Width */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Navigation className="w-5 h-5 text-[#FE5001]" />
                    <h3 className="text-base font-bold text-gray-900">Locații Live GPS</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-xs font-medium text-gray-600">{carLocations.length} mașini active</span>
                    </div>
                  </div>
                </div>
                
                {/* Map Container with visual representation */}
                <div className="relative h-[400px] bg-gradient-to-br from-gray-50 to-gray-100">
                  {/* Simplified Map Background */}
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 800 400">
                      <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9ca3af" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>

                  {/* City Center Label */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-gray-300 mx-auto mb-1" />
                      <p className="text-sm font-bold text-gray-400">Chișinău</p>
                      <p className="text-xs text-gray-400">Centru</p>
                    </div>
                  </div>

                  {/* GPS Markers */}
                  {carLocations.map((location, index) => {
                    // Calculate position based on coordinates (simplified visualization)
                    const xPos = 35 + (index * 12) + (Math.random() * 10);
                    const yPos = 25 + (index * 8) + (Math.random() * 15);
                    
                    return (
                      <motion.div
                        key={location.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="absolute z-10 group"
                        style={{ left: `${xPos}%`, top: `${yPos}%` }}
                      >
                        {/* Pulse Effect */}
                        <div className="absolute inset-0 -m-4">
                          <div className="w-12 h-12 bg-[#FE5001] rounded-full opacity-20 animate-ping"></div>
                        </div>
                        
                        {/* Marker Pin */}
                        <div className="relative cursor-pointer">
                          <div className="w-10 h-10 bg-[#FE5001] rounded-full flex items-center justify-center shadow-lg border-4 border-white hover:scale-110 transition-transform">
                            <Car className="w-5 h-5 text-white" />
                          </div>
                          
                          {/* Info Tooltip */}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            <div className="bg-gray-900 text-white px-3 py-2 rounded-lg shadow-xl whitespace-nowrap text-xs">
                              <p className="font-bold mb-0.5">{location.car}</p>
                              <p className="text-gray-300">Client: {location.customer}</p>
                              <p className="text-gray-400 text-[10px] mt-1">
                                {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                              </p>
                              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900"></div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border border-gray-200">
                    <p className="text-xs font-bold text-gray-900 mb-2">Legendă</p>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#FE5001]"></div>
                      <span className="text-[10px] text-gray-600">Locația mașinii în timp real</span>
                    </div>
                  </div>

                  {/* Zoom Controls */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <button className="w-9 h-9 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                      <Plus className="w-4 h-4 text-gray-700" />
                    </button>
                    <button className="w-9 h-9 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                      <X className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="grid gap-4" style={{ gridTemplateColumns: '5fr 1.5fr 1.5fr' }}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={trans.search}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                  />
                </div>
                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full appearance-none pl-4 pr-12 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                  >
                    <option value="all">{trans.allStatus}</option>
                    <option value="active">{trans.inProgress}</option>
                    <option value="pending">{trans.pending}</option>
                    <option value="completed">{trans.completed}</option>
                    <option value="cancelled">{trans.cancelled}</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                <button
                  onClick={() => exportToCSV(filteredBookings, 'bookings')}
                  className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  <Download className="w-4 h-4" />
                  {trans.exportCSV}
                </button>
              </div>
            </div>

            {/* Bookings Table */}
            {filteredBookings.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">{trans.noResults}</p>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            ID
                          </th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            {trans.customer}
                          </th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            {trans.car}
                          </th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            {trans.dates}
                          </th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            {trans.status}
                          </th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            {trans.amount}
                          </th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            {trans.actions}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {getPaginatedData(filteredBookings).map((booking, index) => (
                          <motion.tr
                            key={booking.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">{booking.id}</td>
                            <td className="px-6 py-4 text-sm text-gray-700">{booking.customer}</td>
                            <td className="px-6 py-4 text-sm text-gray-700">{booking.car}</td>
                            <td className="px-6 py-4 text-sm text-gray-500">{booking.date}</td>
                            <td className="px-6 py-4">{getStatusBadge(booking.status)}</td>
                            <td className="px-6 py-4 text-sm font-semibold text-gray-900">{booking.amount}</td>
                            <td className="px-6 py-4">
                              <button
                                onClick={() => {
                                  setSelectedItem(booking);
                                  setViewBookingModalOpen(true);
                                }}
                                className="text-[#FE5001] hover:text-[#E54801] transition-colors"
                              >
                                <Eye className="w-5 h-5" />
                              </button>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pagination */}
                {totalPages(filteredBookings) > 1 && (
                  <div className="flex items-center justify-between bg-white rounded-xl border border-gray-200 p-4">
                    <p className="text-sm text-gray-600">
                      {trans.page} {currentPage} {trans.of} {totalPages(filteredBookings)}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                      >
                        {trans.prev}
                      </button>
                      {Array.from({ length: totalPages(filteredBookings) }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`px-4 py-2 rounded-lg transition-colors ${
                            currentPage === page
                              ? 'bg-[#FE5001] text-white'
                              : 'border border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                      <button
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages(filteredBookings)}
                        className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                      >
                        {trans.next}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="p-4 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{trans.allCustomers}</h2>
                <p className="text-sm text-gray-500 mt-1">{filteredCustomers.length} clienți</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setAddUserModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FE5001] to-[#E54801] text-white rounded-xl hover:shadow-lg transition-shadow"
                >
                  <Plus className="w-4 h-4" />
                  {language === 'ro' ? 'Adaugă Client' : language === 'ru' ? 'Добавить Клиента' : 'Add Client'}
                </button>
                <button
                  onClick={() => exportToCSV(filteredCustomers, 'customers')}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  {trans.exportCSV}
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={trans.search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                />
              </div>
            </div>

            {/* Customers Grid */}
            {filteredCustomers.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">{trans.noResults}</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {getPaginatedData(filteredCustomers).map((customer, index) => (
                    <motion.div
                      key={customer.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                          {customer.name.charAt(0)}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedItem(customer);
                            setViewCustomerModalOpen(true);
                          }}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1">{customer.name}</h3>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Mail className="w-4 h-4" />
                          {customer.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Phone className="w-4 h-4" />
                          {customer.phone}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                        <div>
                          <p className="text-xs text-gray-500">{trans.bookingsCount}</p>
                          <p className="text-lg font-bold text-gray-900">{customer.bookings}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">{trans.totalSpent}</p>
                          <p className="text-lg font-bold text-[#FE5001]">{customer.totalSpent}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages(filteredCustomers) > 1 && (
                  <div className="flex items-center justify-between bg-white rounded-xl border border-gray-200 p-4">
                    <p className="text-sm text-gray-600">
                      {trans.page} {currentPage} {trans.of} {totalPages(filteredCustomers)}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                      >
                        {trans.prev}
                      </button>
                      {Array.from({ length: totalPages(filteredCustomers) }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`px-4 py-2 rounded-lg transition-colors ${
                            currentPage === page
                              ? 'bg-[#FE5001] text-white'
                              : 'border border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                      <button
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages(filteredCustomers)}
                        className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                      >
                        {trans.next}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>

      {/* Modals */}
      {/* Add Car Modal */}
      <CarFormModal
        isOpen={addCarModalOpen}
        onClose={() => setAddCarModalOpen(false)}
        onSave={handleAddCar}
        mode="add"
      />

      {/* Edit Car Modal */}
      <CarFormModal
        isOpen={editCarModalOpen}
        onClose={() => setEditCarModalOpen(false)}
        onSave={(data) => {
          handleEditCar(data);
        }}
        initialData={selectedItem}
        mode="edit"
      />

      {/* Add User Modal */}
      <AddUserModal
        isOpen={addUserModalOpen}
        onClose={() => setAddUserModalOpen(false)}
        onSave={handleAddUser}
      />

      {/* Add Booking Modal */}
      <AdminBookingModal
        isOpen={addBookingModalOpen}
        onClose={() => setAddBookingModalOpen(false)}
        onSave={handleAddBooking}
        customers={customers}
      />

      {/* OLD MODAL - TO REMOVE */}
      <AnimatePresence>
        {false && addCarModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAddCarModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{trans.addCar}</h2>
                <button onClick={() => setAddCarModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{trans.carName}</label>
                  <input
                    type="text"
                    placeholder="BMW X5"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.category}</label>
                    <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]">
                      <option>SUV</option>
                      <option>Sedan</option>
                      <option>Coupe</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.pricePerDay}</label>
                    <input
                      type="number"
                      placeholder="150"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-4">
                  <button
                    onClick={() => setAddCarModalOpen(false)}
                    className="flex-1 px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    {trans.cancel}
                  </button>
                  <button
                    onClick={handleAddCar}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#FE5001] to-[#E54801] text-white rounded-xl hover:shadow-lg transition-shadow"
                  >
                    {trans.save}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Car Modal */}
      <AnimatePresence>
        {viewCarModalOpen && selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewCarModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{trans.carDetails}</h2>
                <button onClick={() => setViewCarModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <img src={selectedItem.imageUrls?.[0] || ''} alt={selectedItem.name} className="w-full h-64 object-cover rounded-xl mb-6" />
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">{trans.carName}</p>
                  <p className="text-lg font-bold text-gray-900">{selectedItem.name}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">{trans.category}</p>
                    <p className="font-semibold text-gray-900">{selectedItem.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.pricePerDay}</p>
                    <p className="font-semibold text-[#FE5001]">€{selectedItem.pricePerDay}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.transmission}</p>
                    <p className="font-semibold text-gray-900">{selectedItem.transmission}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.fuelType}</p>
                    <p className="font-semibold text-gray-900">{selectedItem.fuelType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.seats}</p>
                    <p className="font-semibold text-gray-900">{selectedItem.seats}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.status}</p>
                    {getStatusBadge(selectedItem.status)}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Booking Modal */}
      <AnimatePresence>
        {viewBookingModalOpen && selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewBookingModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl p-6 w-full max-w-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{trans.bookingDetails}</h2>
                <button onClick={() => setViewBookingModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">ID</p>
                    <p className="font-bold text-gray-900">{selectedItem.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.status}</p>
                    {getStatusBadge(selectedItem.status)}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.customer}</p>
                    <p className="font-semibold text-gray-900">{selectedItem.customer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.car}</p>
                    <p className="font-semibold text-gray-900">{selectedItem.car}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.dates}</p>
                    <p className="font-semibold text-gray-900">{selectedItem.date}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.amount}</p>
                    <p className="font-bold text-[#FE5001] text-xl">{selectedItem.amount}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Customer Modal */}
      <AnimatePresence>
        {viewCustomerModalOpen && selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewCustomerModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl p-6 w-full max-w-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{trans.customerDetails}</h2>
                <button onClick={() => setViewCustomerModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl">
                  {selectedItem.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedItem.name}</h3>
                  <p className="text-sm text-gray-500">Client ID: {selectedItem.id}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">{trans.email}</p>
                    <p className="font-semibold text-gray-900">{selectedItem.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.phone}</p>
                    <p className="font-semibold text-gray-900">{selectedItem.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.bookingsCount}</p>
                    <p className="font-bold text-gray-900 text-2xl">{selectedItem.bookings}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{trans.totalSpent}</p>
                    <p className="font-bold text-[#FE5001] text-2xl">{selectedItem.totalSpent}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Activity Modal */}
      <AnimatePresence>
        {activityModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivityModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Toate Activitățile Recente</h2>
                <button onClick={() => setActivityModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="overflow-y-auto flex-1 space-y-2 pr-2">
                {allRecentActivity.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-all border border-gray-100"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        activity.type === 'booking'
                          ? 'bg-blue-100 text-blue-600'
                          : activity.type === 'payment'
                          ? 'bg-emerald-100 text-emerald-600'
                          : activity.type === 'return'
                          ? 'bg-purple-100 text-purple-600'
                          : 'bg-amber-100 text-amber-600'
                      }`}
                    >
                      <activity.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm">{activity.action}</p>
                      <p className="text-xs text-gray-600 truncate">
                        {activity.user}
                        {activity.car && ` • ${activity.car}`}
                        {activity.amount && ` • ${activity.amount}`}
                      </p>
                    </div>
                    <div className="text-xs text-gray-500 shrink-0">{activity.time}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Notifications Modal */}
      <AnimatePresence>
        {notificationsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNotificationsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Toate Notificările</h2>
                <button onClick={() => setNotificationsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="overflow-y-auto flex-1 space-y-2 pr-2">
                {notifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-start gap-3 p-4 rounded-lg hover:bg-gray-50 transition-all border border-gray-100 ${
                      notification.unread ? 'bg-blue-50/30' : ''
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        notification.type === 'booking'
                          ? 'bg-blue-100 text-blue-600'
                          : notification.type === 'payment'
                          ? 'bg-emerald-100 text-emerald-600'
                          : 'bg-amber-100 text-amber-600'
                      }`}
                    >
                      {notification.type === 'booking' ? (
                        <Calendar className="w-5 h-5" />
                      ) : notification.type === 'payment' ? (
                        <DollarSign className="w-5 h-5" />
                      ) : (
                        <Bell className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                    {notification.unread && <div className="w-2 h-2 bg-[#FE5001] rounded-full mt-2"></div>}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
