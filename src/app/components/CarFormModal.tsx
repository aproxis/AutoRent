import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { carBrands, getModelsForBrand } from '../data/carBrands';

interface CarFormData {
  name: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  engineSize: string;
  category: string;
  pricePerDay: number;
  priceTier6to10: number;
  priceTier11to15: number;
  priceTier16to30: number;
  priceTier31plus: number;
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
}

interface CarFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CarFormData) => void;
  initialData?: Partial<CarFormData>;
  mode: 'add' | 'edit';
}

export function CarFormModal({ isOpen, onClose, onSave, initialData, mode }: CarFormModalProps) {
  const { language } = useLanguage();

  const [formData, setFormData] = useState<CarFormData>({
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
    transmission: '' as any,
    fuel: '' as any,
    fuelConsumption: 0,
    driveType: '' as any,
    seats: 5,
    luggage: 2,
    doors: 4,
    featured: false,
    descriptionRo: '',
    descriptionRu: '',
    descriptionEn: '',
    features: [],
    imageUrls: [],
    ...initialData,
  });

  const [newFeature, setNewFeature] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Reset form data when initialData changes (when modal opens with new data)
  useEffect(() => {
    if (initialData && isOpen) {
      setFormData({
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
        transmission: '' as any,
        fuel: '' as any,
        fuelConsumption: 0,
        driveType: '' as any,
        seats: 5,
        luggage: 2,
        doors: 4,
        featured: false,
        descriptionRo: '',
        descriptionRu: '',
        descriptionEn: '',
        features: [],
        imageUrls: [],
        ...initialData,
      });
    } else if (!initialData && isOpen && mode === 'add') {
      // Reset to default values when adding a new car
      setFormData({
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
        transmission: '' as any,
        fuel: '' as any,
        fuelConsumption: 0,
        driveType: '' as any,
        seats: 5,
        luggage: 2,
        doors: 4,
        featured: false,
        descriptionRo: '',
        descriptionRu: '',
        descriptionEn: '',
        features: [],
        imageUrls: [],
      });
    }
  }, [initialData, isOpen, mode]);

  const t = {
    ro: {
      addCar: 'Adaugă Automobil',
      editCar: 'Editează Automobil',
      basicInfo: 'Informații de Bază',
      name: 'Denumire',
      brand: 'Marcă',
      model: 'Model',
      year: 'An',
      color: 'Culoare',
      engineSize: 'Motor',
      category: 'Categorie',
      pricing: 'Prețuri',
      pricePerDay: 'Preț/Zi (3-5 zile)',
      price6to10: 'Preț/Zi (6-10 zile)',
      price11to15: 'Preț/Zi (11-15 zile)',
      price16to30: 'Preț/Zi (16-30 zile)',
      price31plus: 'Preț/Zi (31+ zile)',
      deposit: 'Depozit (EUR)',
      specifications: 'Specificații',
      transmission: 'Transmisie',
      manual: 'Manuală',
      automatic: 'Automată',
      cvt: 'CVT',
      robotized: 'Robotizată',
      dsg: 'DSG',
      tiptronic: 'Tiptronic',
      fuel: 'Combustibil',
      petrol: 'Benzină',
      diesel: 'Motorină',
      hybrid: 'Hibrid',
      electric: 'Electric',
      fuelConsumption: 'Consum (l/100km)',
      driveType: 'Tipul de tracțiune',
      fwd: 'FWD',
      rwd: 'RWD',
      awd: 'AWD',
      '4wd': '4WD',
      seats: 'Locuri',
      luggage: 'Bagaje (genți)',
      doors: 'Uși',
      descriptions: 'Descrieri',
      descriptionRo: 'Descriere (RO)',
      descriptionRu: 'Descriere (RU)',
      descriptionEn: 'Descriere (EN)',
      features: 'Caracteristici',
      addFeature: 'Adaugă Caracteristică',
      images: 'Imagini',
      addImage: 'Adaugă Imagine',
      featured: 'Automobil Promovat',
      cancel: 'Anulează',
      save: 'Salvează',
      crossover: 'Crossover',
      suv: 'SUV',
      sedan: 'Sedan',
      hatchback: 'Hatchback',
      estate: 'Break',
      coupe: 'Coupe',
      placeholder: {
        name: 'ex: Renault Captur',
        brand: 'ex: Renault',
        model: 'ex: QM3',
        color: 'ex: Gri',
        engineSize: 'ex: 1.5d',
        feature: 'ex: Aer condiționat',
        imageUrl: 'https://...',
      }
    },
    ru: {
      addCar: 'Добавить Автомобиль',
      editCar: 'Редактировать Автомобиль',
      basicInfo: 'Основная Информация',
      name: 'Название',
      brand: 'Марка',
      model: 'Модель',
      year: 'Год',
      color: 'Цвет',
      engineSize: 'Двигатель',
      category: 'Категория',
      pricing: 'Цены',
      pricePerDay: 'Цена/День (3-5 дней)',
      price6to10: 'Цена/День (6-10 дней)',
      price11to15: 'Цена/День (11-15 дней)',
      price16to30: 'Цена/День (16-30 дней)',
      price31plus: 'Цена/День (31+ дней)',
      deposit: 'Депозит (EUR)',
      specifications: 'Характеристики',
      transmission: 'Трансмиссия',
      manual: 'Механика',
      automatic: 'Автомат',
      cvt: 'CVT',
      robotized: 'Роботизированная',
      dsg: 'DSG',
      tiptronic: 'Tiptronic',
      fuel: 'Топливо',
      petrol: 'Бензин',
      diesel: 'Дизель',
      hybrid: 'Гибрид',
      electric: 'Электро',
      fuelConsumption: 'Расход (л/100км)',
      driveType: 'Тип привода',
      fwd: 'FWD',
      rwd: 'RWD',
      awd: 'AWD',
      '4wd': '4WD',
      seats: 'Мест',
      luggage: 'Багаж (сумок)',
      doors: 'Двери',
      descriptions: 'Описния',
      descriptionRo: 'Описание (RO)',
      descriptionRu: 'Описание (RU)',
      descriptionEn: 'Описание (EN)',
      features: 'Характеристики',
      addFeature: 'Добавить Характеристику',
      images: 'Изображения',
      addImage: 'Добавить Изображение',
      featured: 'Рекомендуемый Автомобиль',
      cancel: 'Отмена',
      save: 'Сохранить',
      crossover: 'Кроссовер',
      suv: 'Внедорожник',
      sedan: 'Седан',
      hatchback: 'Хэтчбек',
      estate: 'Универсал',
      coupe: 'Купе',
      placeholder: {
        name: 'напр: Renault Captur',
        brand: 'напр: Renault',
        model: 'напр: QM3',
        color: 'напр: Серый',
        engineSize: 'напр: 1.5d',
        feature: 'напр: Кондиционер',
        imageUrl: 'https://...',
      }
    },
    en: {
      addCar: 'Add Car',
      editCar: 'Edit Car',
      basicInfo: 'Basic Information',
      name: 'Name',
      brand: 'Brand',
      model: 'Model',
      year: 'Year',
      color: 'Color',
      engineSize: 'Engine',
      category: 'Category',
      pricing: 'Pricing',
      pricePerDay: 'Price/Day (3-5 days)',
      price6to10: 'Price/Day (6-10 days)',
      price11to15: 'Price/Day (11-15 days)',
      price16to30: 'Price/Day (16-30 days)',
      price31plus: 'Price/Day (31+ days)',
      deposit: 'Deposit (EUR)',
      specifications: 'Specifications',
      transmission: 'Transmission',
      manual: 'Manual',
      automatic: 'Automatic',
      cvt: 'CVT',
      robotized: 'Robotized',
      dsg: 'DSG',
      tiptronic: 'Tiptronic',
      fuel: 'Fuel',
      petrol: 'Petrol',
      diesel: 'Diesel',
      hybrid: 'Hybrid',
      electric: 'Electric',
      fuelConsumption: 'Consumption (l/100km)',
      driveType: 'Drive Type',
      fwd: 'FWD',
      rwd: 'RWD',
      awd: 'AWD',
      '4wd': '4WD',
      seats: 'Seats',
      luggage: 'Luggage (bags)',
      doors: 'Doors',
      descriptions: 'Descriptions',
      descriptionRo: 'Description (RO)',
      descriptionRu: 'Description (RU)',
      descriptionEn: 'Description (EN)',
      features: 'Features',
      addFeature: 'Add Feature',
      images: 'Images',
      addImage: 'Add Image',
      featured: 'Featured Car',
      cancel: 'Cancel',
      save: 'Save',
      crossover: 'Crossover',
      suv: 'SUV',
      sedan: 'Sedan',
      hatchback: 'Hatchback',
      estate: 'Estate',
      coupe: 'Coupe',
      placeholder: {
        name: 'e.g: Renault Captur',
        brand: 'e.g: Renault',
        model: 'e.g: QM3',
        color: 'e.g: Grey',
        engineSize: 'e.g: 1.5d',
        feature: 'e.g: Air Conditioning',
        imageUrl: 'https://...',
      }
    }
  };

  const trans = t[language];

  // Culori disponibile pentru automobile
  const carColors = {
    ro: [
      { value: 'alb', label: 'Alb' },
      { value: 'negru', label: 'Negru' },
      { value: 'gri', label: 'Gri' },
      { value: 'argintiu', label: 'Argintiu' },
      { value: 'albastru', label: 'Albastru' },
      { value: 'rosu', label: 'Roșu' },
      { value: 'verde', label: 'Verde' },
      { value: 'galben', label: 'Galben' },
      { value: 'portocaliu', label: 'Portocaliu' },
      { value: 'maro', label: 'Maro' },
      { value: 'bej', label: 'Bej' },
      { value: 'violet', label: 'Violet' },
      { value: 'roz', label: 'Roz' },
    ],
    ru: [
      { value: 'alb', label: 'Белый' },
      { value: 'negru', label: 'Черный' },
      { value: 'gri', label: 'Серый' },
      { value: 'argintiu', label: 'Серебристый' },
      { value: 'albastru', label: 'Синий' },
      { value: 'rosu', label: 'Красный' },
      { value: 'verde', label: 'Зеленый' },
      { value: 'galben', label: 'Желтый' },
      { value: 'portocaliu', label: 'Оранжевый' },
      { value: 'maro', label: 'Коричневый' },
      { value: 'bej', label: 'Бежевый' },
      { value: 'violet', label: 'Фиолетовый' },
      { value: 'roz', label: 'Розовый' },
    ],
    en: [
      { value: 'alb', label: 'White' },
      { value: 'negru', label: 'Black' },
      { value: 'gri', label: 'Grey' },
      { value: 'argintiu', label: 'Silver' },
      { value: 'albastru', label: 'Blue' },
      { value: 'rosu', label: 'Red' },
      { value: 'verde', label: 'Green' },
      { value: 'galben', label: 'Yellow' },
      { value: 'portocaliu', label: 'Orange' },
      { value: 'maro', label: 'Brown' },
      { value: 'bej', label: 'Beige' },
      { value: 'violet', label: 'Purple' },
      { value: 'roz', label: 'Pink' },
    ],
  };

  const availableColors = carColors[language];

  // Caracteristici predefinite pentru automobile
  const predefinedFeatures = {
    ro: [
      'Aer condiționat',
      'Climatizare automată',
      'Bluetooth',
      'USB / AUX',
      'Sistem de navigație GPS',
      'Cameră marsarier',
      'Senzori de parcare',
      'Cruise Control (Pilot automat)',
      'Tempomat adaptiv',
      'Scaune încălzite',
      'Volan încălzit',
      'Scaune din piele',
      'Scaun șofer reglabil electric',
      'Geamuri electrice',
      'Oglinzi electrice',
      'Oglinzi electrice încălzite',
      'Închidere centralizată',
      'Închidere centralizată fără cheie',
      'ABS',
      'ESP / Controlul tracțiunii',
      'Airbag șofer',
      'Airbag pasager',
      'Airbag-uri laterale',
      'Airbag-uri cortină',
      'Jante din aliaj',
      'Faruri LED',
      'Faruri Xenon',
      'Faruri de ceață',
      'Lumini de zi (DRL)',
      'Sistem audio premium',
      'Volan multifuncțional',
      'Volan reglabil',
      'Sistem Start/Stop',
      'Covorase',
      'Plafon panoramic',
      'Bare de plafon',
      'Bandă de rulare rezervă',
      'Kit pană',
      'Keyless Entry',
      'Pornire fără cheie',
      'Asistență la pornire în rampă',
      'Control descendent',
      'Senzor de ploaie',
      'Senzor lumină',
    ],
    ru: [
      'Кондиционер',
      'Климат-контроль',
      'Bluetooth',
      'USB / AUX',
      'Навигационная система GPS',
      'Камера заднего вида',
      'Парктроники',
      'Круиз-контроль',
      'Адаптивный круиз-контроль',
      'Подогрев сидений',
      'Подогрев руля',
      'Кожаные сиденья',
      'Электрорегулировка сиденья водителя',
      'Электростеклоподъемники',
      'Электрозеркала',
      'Обогрев зеркал',
      'Центральный замок',
      'Бесключевой доступ',
      'ABS',
      'ESP / Контроль тяги',
      'Подушка безопасности водителя',
      'Подушка безопасности пассажира',
      'Боковые подушки безопасности',
      'Шторки безопасности',
      'Легкосплавные диски',
      'Светодиодные фары',
      'Ксеноновые фары',
      'Противотуманные фары',
      'Дневные ходовые огни',
      'Аудиосистема премиум',
      'Мультифункциональный руль',
      'Регулируемый руль',
      'Система Start/Stop',
      'Коврики',
      'Панорамная крыша',
      'Рейлинги на крыше',
      'Запасное колесо',
      'Ремкомплект',
      'Keyless Entry',
      'Запуск без ключа',
      'Ассистент старта на подъеме',
      'Контроль спуска',
      'Датчик дождя',
      'Датчик света',
    ],
    en: [
      'Air Conditioning',
      'Automatic Climate Control',
      'Bluetooth',
      'USB / AUX',
      'GPS Navigation System',
      'Rear View Camera',
      'Parking Sensors',
      'Cruise Control',
      'Adaptive Cruise Control',
      'Heated Seats',
      'Heated Steering Wheel',
      'Leather Seats',
      'Electric Driver Seat',
      'Electric Windows',
      'Electric Mirrors',
      'Heated Mirrors',
      'Central Locking',
      'Keyless Entry',
      'ABS',
      'ESP / Traction Control',
      'Driver Airbag',
      'Passenger Airbag',
      'Side Airbags',
      'Curtain Airbags',
      'Alloy Wheels',
      'LED Headlights',
      'Xenon Headlights',
      'Fog Lights',
      'Daytime Running Lights',
      'Premium Audio System',
      'Multifunctional Steering Wheel',
      'Adjustable Steering Wheel',
      'Start/Stop System',
      'Floor Mats',
      'Panoramic Roof',
      'Roof Rails',
      'Spare Wheel',
      'Puncture Repair Kit',
      'Keyless Entry',
      'Push Start',
      'Hill Start Assist',
      'Hill Descent Control',
      'Rain Sensor',
      'Light Sensor',
    ],
  };

  const availablePredefinedFeatures = predefinedFeatures[language];

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }));
      setNewFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const addImageUrl = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = false;
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target?.result as string;
          setFormData(prev => ({
            ...prev,
            imageUrls: [...prev.imageUrls, imageUrl]
          }));
        };
        reader.readAsDataURL(file);
      }
    };
    
    input.click();
  };

  const removeImageUrl = (index: number) => {
    setFormData(prev => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, i) => i !== index)
    }));
  };

  // Get available models based on selected brand
  const availableModels = formData.brand ? getModelsForBrand(formData.brand) : [];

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
              <h2 className="text-2xl font-bold text-gray-900">
                {mode === 'add' ? trans.addCar : trans.editCar}
              </h2>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.basicInfo}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Denumire */}
                  <div>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={`${trans.name}: ${trans.placeholder.name}`}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  {/* Marcă */}
                  <div>
                    <select
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value, model: '' })}
                      className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="">Selectează marca</option>
                      {carBrands.map(brand => (
                        <option key={brand.value} value={brand.value}>{brand.label}</option>
                      ))}
                    </select>
                  </div>
                  {/* Model */}
                  <div>
                    <select
                      value={formData.model}
                      onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                      disabled={!formData.brand}
                      className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] disabled:bg-gray-100 disabled:cursor-not-allowed appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="">Selectează modelul</option>
                      {availableModels.map(model => (
                        <option key={model.value} value={model.value}>{model.label}</option>
                      ))}
                    </select>
                  </div>
                  {/* An */}
                  <div>
                    <input
                      type="number"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                      placeholder={`${trans.year}: ex: 2024`}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  {/* Categorie */}
                  <div>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="crossover">{trans.crossover}</option>
                      <option value="suv">{trans.suv}</option>
                      <option value="sedan">{trans.sedan}</option>
                      <option value="hatchback">{trans.hatchback}</option>
                      <option value="estate">{trans.estate}</option>
                      <option value="coupe">{trans.coupe}</option>
                    </select>
                  </div>
                  {/* Motor */}
                  <div>
                    <input
                      type="text"
                      value={formData.engineSize}
                      onChange={(e) => setFormData({ ...formData, engineSize: e.target.value })}
                      placeholder={`${trans.engineSize}: ${trans.placeholder.engineSize}`}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  {/* Culoare */}
                  <div>
                    <select
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="">Selectează culoarea</option>
                      {availableColors.map(color => (
                        <option key={color.value} value={color.value}>{color.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.pricing}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.pricePerDay} *</label>
                    <input
                      type="number"
                      value={formData.pricePerDay}
                      onChange={(e) => setFormData({ ...formData, pricePerDay: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.price6to10}</label>
                    <input
                      type="number"
                      value={formData.priceTier6to10}
                      onChange={(e) => setFormData({ ...formData, priceTier6to10: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.price11to15}</label>
                    <input
                      type="number"
                      value={formData.priceTier11to15}
                      onChange={(e) => setFormData({ ...formData, priceTier11to15: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.price16to30}</label>
                    <input
                      type="number"
                      value={formData.priceTier16to30}
                      onChange={(e) => setFormData({ ...formData, priceTier16to30: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.price31plus}</label>
                    <input
                      type="number"
                      value={formData.priceTier31plus}
                      onChange={(e) => setFormData({ ...formData, priceTier31plus: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.deposit}</label>
                    <input
                      type="number"
                      value={formData.deposit}
                      onChange={(e) => setFormData({ ...formData, deposit: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                </div>
              </div>

              {/* Specifications */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.specifications}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <select
                      value={formData.transmission}
                      onChange={(e) => setFormData({ ...formData, transmission: e.target.value as 'manual' | 'automatic' | 'cvt' | 'robotized' | 'dsg' | 'tiptronic' })}
                      className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="">Tipul de transmisie</option>
                      <option value="manual">{trans.manual}</option>
                      <option value="automatic">{trans.automatic}</option>
                      <option value="cvt">{trans.cvt}</option>
                      <option value="robotized">{trans.robotized}</option>
                      <option value="dsg">{trans.dsg}</option>
                      <option value="tiptronic">{trans.tiptronic}</option>
                    </select>
                  </div>
                  <div>
                    <select
                      value={formData.fuel}
                      onChange={(e) => setFormData({ ...formData, fuel: e.target.value as any })}
                      className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="">Tipul de combustibil</option>
                      <option value="petrol">{trans.petrol}</option>
                      <option value="diesel">{trans.diesel}</option>
                      <option value="hybrid">{trans.hybrid}</option>
                      <option value="electric">{trans.electric}</option>
                    </select>
                  </div>
                  <div>
                    <select
                      value={formData.driveType}
                      onChange={(e) => setFormData({ ...formData, driveType: e.target.value as 'fwd' | 'rwd' | 'awd' | '4wd' })}
                      className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white"
                      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    >
                      <option value="">Tipul de tracțiune</option>
                      <option value="fwd">{trans.fwd}</option>
                      <option value="rwd">{trans.rwd}</option>
                      <option value="awd">{trans.awd}</option>
                      <option value="4wd">{trans['4wd']}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.fuelConsumption}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.fuelConsumption}
                      onChange={(e) => setFormData({ ...formData, fuelConsumption: parseFloat(e.target.value) })}
                      placeholder="ex: 6.5"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.seats}</label>
                    <input
                      type="number"
                      value={formData.seats}
                      onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) })}
                      placeholder="ex: 5"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.luggage}</label>
                    <input
                      type="number"
                      value={formData.luggage}
                      onChange={(e) => setFormData({ ...formData, luggage: parseInt(e.target.value) })}
                      placeholder="ex: 2"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.doors}</label>
                    <input
                      type="number"
                      value={formData.doors}
                      onChange={(e) => setFormData({ ...formData, doors: parseInt(e.target.value) })}
                      placeholder="ex: 4"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                </div>
              </div>

              {/* Descriptions */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.descriptions}</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.descriptionRo}</label>
                    <textarea
                      value={formData.descriptionRo}
                      onChange={(e) => setFormData({ ...formData, descriptionRo: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.descriptionRu}</label>
                    <textarea
                      value={formData.descriptionRu}
                      onChange={(e) => setFormData({ ...formData, descriptionRu: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{trans.descriptionEn}</label>
                    <textarea
                      value={formData.descriptionEn}
                      onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                    />
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.features}</h3>
                
                {/* Grid pentru Dropdown și Adăugare Personalizată */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {/* Dropdown Multiselect pentru Caracteristici Predefinite */}
                  <div className="relative">
                    <p className="text-sm font-medium text-gray-700 mb-2">Selectează caracteristici:</p>
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] text-left bg-white flex items-center justify-between"
                    >
                      <span className="text-gray-700">
                        {formData.features.length > 0 
                          ? `${formData.features.length} caracteristici selectate` 
                          : 'Selectează din listă...'}
                      </span>
                      <svg 
                        className={`w-5 h-5 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {isDropdownOpen && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {availablePredefinedFeatures.map((feature, index) => (
                          <label 
                            key={index} 
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                          >
                            <input
                              type="checkbox"
                              checked={formData.features.includes(feature)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFormData(prev => ({ ...prev, features: [...prev.features, feature] }));
                                } else {
                                  setFormData(prev => ({ ...prev, features: prev.features.filter(f => f !== feature) }));
                                }
                              }}
                              className="w-4 h-4 rounded border-gray-300 text-[#FE5001] focus:ring-2 focus:ring-[#FE5001]"
                            />
                            <span className="text-sm text-gray-700">{feature}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Adăugare Caracteristică Personalizată */}
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Sau adaugă caracteristică personalizată:</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newFeature}
                        onChange={(e) => setNewFeature(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                        placeholder={trans.placeholder.feature}
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001]"
                      />
                      <button
                        type="button"
                        onClick={addFeature}
                        className="px-4 py-2.5 bg-[#FE5001] text-white rounded-lg hover:bg-[#E54801] transition-colors flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Adaugă
                      </button>
                    </div>
                  </div>
                </div>

                {/* Caracteristici Selectate */}
                {formData.features.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Caracteristici selectate ({formData.features.length}):</p>
                    <div className="flex flex-wrap gap-2">
                      {formData.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 border border-orange-200 rounded-lg">
                          <span className="text-sm text-gray-800">{feature}</span>
                          <button 
                            type="button"
                            onClick={() => removeFeature(index)} 
                            className="text-orange-600 hover:text-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Images */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{trans.images}</h3>
                <div className="mb-3">
                  <button
                    onClick={addImageUrl}
                    className="px-4 py-2.5 bg-[#FE5001] text-white rounded-lg hover:bg-[#E54801] transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    {trans.addImage}
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {formData.imageUrls.map((url, index) => (
                    <div key={index} className="relative group">
                      <img src={url} alt={`Preview ${index + 1}`} className="w-full h-24 object-cover rounded-lg" />
                      <button
                        onClick={() => removeImageUrl(index)}
                        className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {formData.imageUrls.length === 0 && (
                    <div className="col-span-2 md:col-span-4 flex flex-col items-center justify-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                      <ImageIcon className="w-12 h-12 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500">{trans.addImage}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Featured Toggle */}
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-5 h-5 rounded border-2 border-gray-300 text-[#FE5001] focus:ring-2 focus:ring-[#FE5001]"
                  />
                  <span className="text-sm font-medium text-gray-700">{trans.featured}</span>
                </label>
              </div>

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
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#FE5001] to-[#E54801] text-white rounded-xl hover:shadow-lg transition-shadow font-medium"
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