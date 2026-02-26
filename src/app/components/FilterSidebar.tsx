import { motion, AnimatePresence } from 'motion/react';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { useLanguage } from '../contexts/LanguageContext';
import { useCars } from '../contexts/CarsContext';
import { Settings2, Fuel, Car, Palette, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface FilterSidebarProps {
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
  selectedTransmissions: string[];
  setSelectedTransmissions: (transmissions: string[]) => void;
  selectedFuelTypes: string[];
  setSelectedFuelTypes: (fuelTypes: string[]) => void;
  selectedColors: string[];
  setSelectedColors: (colors: string[]) => void;
}

export function FilterSidebar({
  selectedCategories,
  setSelectedCategories,
  selectedTransmissions,
  setSelectedTransmissions,
  selectedFuelTypes,
  setSelectedFuelTypes,
  selectedColors = [],
  setSelectedColors,
}: FilterSidebarProps) {
  const { language } = useLanguage();
  const { cars } = useCars();

  // Collapse states for each section
  const [isTransmissionOpen, setIsTransmissionOpen] = useState(true);
  const [isFuelOpen, setIsFuelOpen] = useState(true);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(true);
  const [isColorOpen, setIsColorOpen] = useState(true);

  const categories = [
    { id: 'crossover', name: { ro: 'Crossover', ru: 'Кроссовер', en: 'Crossover' } },
    { id: 'sedan', name: { ro: 'Sedan', ru: 'Седан', en: 'Sedan' } },
    { id: 'wagon', name: { ro: 'Break', ru: 'Универсал', en: 'Wagon' } },
    { id: 'hatchback', name: { ro: 'Hatchback', ru: 'Хэтчбек', en: 'Hatchback' } },
    { id: 'compact', name: { ro: 'Compact', ru: 'Компакт', en: 'Compact' } },
    { id: 'suv', name: { ro: 'SUV', ru: 'Внедорожник', en: 'SUV' } },
    { id: 'minivan', name: { ro: 'Minivan', ru: 'Минивэн', en: 'Minivan' } },
    { id: 'luxury', name: { ro: 'Lux', ru: 'Люкс', en: 'Luxury' } },
  ];

  const transmissions = [
    { id: 'manual', name: { ro: 'Manuală', ru: 'Механическая', en: 'Manual' } },
    { id: 'automatic', name: { ro: 'Automată', ru: 'Автоматическая', en: 'Automatic' } },
  ];

  const fuelTypes = [
    { id: 'petrol', name: { ro: 'Benzină', ru: 'Бензин', en: 'Petrol' } },
    { id: 'diesel', name: { ro: 'Diesel', ru: 'Дизель', en: 'Diesel' } },
    { id: 'hybrid', name: { ro: 'Hibrid', ru: 'Гибрид', en: 'Hybrid' } },
  ];

  const colors = [
    { id: 'Negru', name: { ro: 'Negru', ru: 'Черный', en: 'Black' }, hex: '#000000' },
    { id: 'Alb', name: { ro: 'Alb', ru: 'Белый', en: 'White' }, hex: '#FFFFFF' },
    { id: 'Argintiu', name: { ro: 'Argintiu', ru: 'Серебристый', en: 'Silver' }, hex: '#C0C0C0' },
    { id: 'Gri', name: { ro: 'Gri', ru: 'Серый', en: 'Gray' }, hex: '#808080' },
    { id: 'Sur', name: { ro: 'Sur', ru: 'Темно-серый', en: 'Dark Gray' }, hex: '#4A4A4A' },
    { id: 'Albastru', name: { ro: 'Albastru', ru: 'Синий', en: 'Blue' }, hex: '#0066CC' },
    { id: 'Bej', name: { ro: 'Bej', ru: 'Бежевый', en: 'Beige' }, hex: '#D4B896' },
    { id: 'Maro', name: { ro: 'Maro', ru: 'Коричневый', en: 'Brown' }, hex: '#6F4E37' },
  ];

  // Calculate counts for each filter
  const getCategoryCount = (categoryId: string) => 
    cars.filter(car => car.category === categoryId).length;
  
  const getTransmissionCount = (transmissionId: string) => 
    cars.filter(car => car.transmission === transmissionId).length;
  
  const getFuelCount = (fuelId: string) => 
    cars.filter(car => car.fuel === fuelId).length;

  const getColorCount = (colorId: string) => 
    cars.filter(car => car.color === colorId).length;

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories(
      selectedCategories.includes(categoryId)
        ? selectedCategories.filter((c) => c !== categoryId)
        : [...selectedCategories, categoryId]
    );
  };

  const handleTransmissionToggle = (transmissionId: string) => {
    setSelectedTransmissions(
      selectedTransmissions.includes(transmissionId)
        ? selectedTransmissions.filter((t) => t !== transmissionId)
        : [...selectedTransmissions, transmissionId]
    );
  };

  const handleFuelTypeToggle = (fuelId: string) => {
    setSelectedFuelTypes(
      selectedFuelTypes.includes(fuelId)
        ? selectedFuelTypes.filter((f) => f !== fuelId)
        : [...selectedFuelTypes, fuelId]
    );
  };

  const handleColorToggle = (colorId: string) => {
    setSelectedColors(
      selectedColors.includes(colorId)
        ? selectedColors.filter((c) => c !== colorId)
        : [...selectedColors, colorId]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white rounded-2xl p-4 shadow-lg sticky top-24"
    >
      <h3 className="text-xl font-bold text-foreground mb-4">
        {language === 'ro' && 'Filtre'}
        {language === 'ru' && 'Фильтры'}
        {language === 'en' && 'Filters'}
      </h3>

      {/* Transmission */}
      <div className={`border-b border-gray-100 ${isTransmissionOpen ? 'mb-6 pb-6' : 'mb-3 pb-3'}`}>
        <div className="flex items-center gap-2 mb-3">
          <Settings2 className="w-5 h-5 text-black" />
          <Label className="flex-1">{language === 'ro' && 'Transmisie'}{language === 'ru' && 'Коробка передач'}{language === 'en' && 'Transmission'}</Label>
          <button
            onClick={() => setIsTransmissionOpen(!isTransmissionOpen)}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <ChevronDown
              className={`w-4 h-4 text-gray-600 transition-transform ${isTransmissionOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        {!isTransmissionOpen && selectedTransmissions.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedTransmissions.map((id) => {
              const transmission = transmissions.find(t => t.id === id);
              return transmission ? (
                <span key={id} className="px-2 py-1 bg-[#FE5001] text-white text-xs rounded-full">
                  {transmission.name[language]}
                </span>
              ) : null;
            })}
          </div>
        )}
        <div className="overflow-hidden">
          {isTransmissionOpen && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-x-0 gap-y-2"
              >
                {transmissions.map((transmission) => (
                  <div key={transmission.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`transmission-${transmission.id}`}
                      checked={selectedTransmissions.includes(transmission.id)}
                      onCheckedChange={() => handleTransmissionToggle(transmission.id)}
                    />
                    <label
                      htmlFor={`transmission-${transmission.id}`}
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      {transmission.name[language]} ({getTransmissionCount(transmission.id)})
                    </label>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Fuel Type */}
      <div className={`border-b border-gray-100 ${isFuelOpen ? 'mb-6 pb-6' : 'mb-3 pb-3'}`}>
        <div className="flex items-center gap-2 mb-3">
          <Fuel className="w-5 h-5 text-black" />
          <Label className="flex-1">{language === 'ro' && 'Combustibil'}{language === 'ru' && 'Тип топлива'}{language === 'en' && 'Fuel Type'}</Label>
          <button
            onClick={() => setIsFuelOpen(!isFuelOpen)}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <ChevronDown
              className={`w-4 h-4 text-gray-600 transition-transform ${isFuelOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        {!isFuelOpen && selectedFuelTypes.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedFuelTypes.map((id) => {
              const fuel = fuelTypes.find(t => t.id === id);
              return fuel ? (
                <span key={id} className="px-2 py-1 bg-[#FE5001] text-white text-xs rounded-full">
                  {fuel.name[language]}
                </span>
              ) : null;
            })}
          </div>
        )}
        <div className="overflow-hidden">
          {isFuelOpen && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-x-0 gap-y-2"
              >
                {fuelTypes.map((fuel) => (
                  <div key={fuel.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`fuel-${fuel.id}`}
                      checked={selectedFuelTypes.includes(fuel.id)}
                      onCheckedChange={() => handleFuelTypeToggle(fuel.id)}
                    />
                    <label
                      htmlFor={`fuel-${fuel.id}`}
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      {fuel.name[language]} ({getFuelCount(fuel.id)})
                    </label>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className={`border-b border-gray-100 ${isCategoriesOpen ? 'mb-6 pb-6' : 'mb-3 pb-3'}`}>
        <div className="flex items-center gap-2 mb-3">
          <Car className="w-5 h-5 text-black" />
          <Label className="flex-1">
            {language === 'ro' && 'Caroserie'}
            {language === 'ru' && 'Кузов'}
            {language === 'en' && 'Body Type'}
          </Label>
          <button
            onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <ChevronDown
              className={`w-4 h-4 text-gray-600 transition-transform ${isCategoriesOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        {!isCategoriesOpen && selectedCategories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedCategories.map((id) => {
              const category = categories.find(t => t.id === id);
              return category ? (
                <span key={id} className="px-2 py-1 bg-[#FE5001] text-white text-xs rounded-full">
                  {category.name[language]}
                </span>
              ) : null;
            })}
          </div>
        )}
        <div className="overflow-hidden">
          {isCategoriesOpen && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-x-0 gap-y-2"
              >
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`category-${category.id}`}
                      checked={selectedCategories.includes(category.id)}
                      onCheckedChange={() => handleCategoryToggle(category.id)}
                    />
                    <label
                      htmlFor={`category-${category.id}`}
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      {category.name[language]} ({getCategoryCount(category.id)})
                    </label>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Color */}
      <div className={isColorOpen ? '' : 'pb-0'}>
        <div className="flex items-center gap-2 mb-3">
          <Palette className="w-5 h-5 text-black" />
          <Label className="flex-1">{language === 'ro' && 'Culoare'}{language === 'ru' && 'Цвет'}{language === 'en' && 'Color'}</Label>
          <button
            onClick={() => setIsColorOpen(!isColorOpen)}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <ChevronDown
              className={`w-4 h-4 text-gray-600 transition-transform ${isColorOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        {!isColorOpen && selectedColors.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedColors.map((id) => {
              const color = colors.find(t => t.id === id);
              return color ? (
                <span key={id} className="px-2 py-1 bg-[#FE5001] text-white text-xs rounded-full">
                  {color.name[language]}
                </span>
              ) : null;
            })}
          </div>
        )}
        <div className="overflow-hidden">
          {isColorOpen && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-x-0 gap-y-2"
              >
                {colors.map((color) => (
                  <div key={color.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`color-${color.id}`}
                      checked={selectedColors.includes(color.id)}
                      onCheckedChange={() => handleColorToggle(color.id)}
                    />
                    <div
                      className="w-4 h-4 rounded-full border border-gray-300"
                      style={{ backgroundColor: color.hex }}
                    />
                    <label
                      htmlFor={`color-${color.id}`}
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      {color.name[language]} ({getColorCount(color.id)})
                    </label>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </motion.div>
  );
}