import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, X, ArrowUpDown, LayoutGrid, LayoutList } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCars } from '../contexts/CarsContext';
import { FilterSidebar } from '../components/FilterSidebar';
import { CarCard } from '../components/CarCard';
import { CarListItem } from '../components/CarListItem';
import { Button } from '../components/ui/button';

type SortOption = 'default' | 'name-asc' | 'price-asc' | 'price-desc';
type ViewType = 'grid' | 'list';

export function CarsPage() {
  const { language } = useLanguage();
  const { cars } = useCars();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTransmissions, setSelectedTransmissions] = useState<string[]>([]);
  const [selectedFuelTypes, setSelectedFuelTypes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [viewType, setViewType] = useState<ViewType>('grid');

  const sortOptions = {
    ro: [
      { value: 'default', label: 'Implicit' },
      { value: 'name-asc', label: 'Nume: A-Z' },
      { value: 'price-asc', label: 'Preț: Mic → Mare' },
      { value: 'price-desc', label: 'Preț: Mare → Mic' },
    ],
    ru: [
      { value: 'default', label: 'По умолчанию' },
      { value: 'name-asc', label: 'Название: А-Я' },
      { value: 'price-asc', label: 'Цена: Низкая → Высокая' },
      { value: 'price-desc', label: 'Цена: Высокая → Низкая' },
    ],
    en: [
      { value: 'default', label: 'Default' },
      { value: 'name-asc', label: 'Name: A-Z' },
      { value: 'price-asc', label: 'Price: Low → High' },
      { value: 'price-desc', label: 'Price: High → Low' },
    ],
  };

  const filteredCars = cars.filter((car) => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         car.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(car.category);
    const matchesTransmission = selectedTransmissions.length === 0 || selectedTransmissions.includes(car.transmission);
    const matchesFuel = selectedFuelTypes.length === 0 || selectedFuelTypes.includes(car.fuel);
    const matchesColor = selectedColors.length === 0 || selectedColors.includes(car.color);

    return matchesSearch && matchesCategory && matchesTransmission && matchesFuel && matchesColor;
  });

  // Apply sorting
  const sortedCars = [...filteredCars].sort((a, b) => {
    switch (sortBy) {
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'price-asc':
        return a.pricePerDay - b.pricePerDay;
      case 'price-desc':
        return b.pricePerDay - a.pricePerDay;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {language === 'ro' && 'Toate Automobilele'}
              {language === 'ru' && 'Все Автомобили'}
              {language === 'en' && 'All Cars'}
            </h1>
            <p className="text-xl text-gray-300">
              {language === 'ro' && 'Descoperă întreaga noastră colecție de automobile premium'}
              {language === 'ru' && 'Откройте для себя всю нашу коллекцию премиум автомобилей'}
              {language === 'en' && 'Discover our entire collection of premium cars'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Search & Filter Header */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'ro' ? 'Caută mașină...' :
                language === 'ru' ? 'Искать автомобиль...' :
                'Search car...'
              }
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
            />
          </div>

          {/* View Toggle */}
          <div className="hidden md:flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-1">
            <button
              onClick={() => setViewType('grid')}
              className={`p-3 rounded-lg transition-all ${
                viewType === 'grid' 
                  ? 'bg-[#FE5001] text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              title={language === 'ro' ? 'Vedere Grilă' : language === 'ru' ? 'Вид сетки' : 'Grid View'}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewType('list')}
              className={`p-3 rounded-lg transition-all ${
                viewType === 'list' 
                  ? 'bg-[#FE5001] text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              title={language === 'ro' ? 'Vedere Listă' : language === 'ru' ? 'Вид списка' : 'List View'}
            >
              <LayoutList className="w-5 h-5" />
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="w-full md:w-auto flex items-center gap-2 px-4 py-4 bg-white border border-gray-200 rounded-xl hover:border-[#FE5001] transition-colors"
            >
              <ArrowUpDown className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">
                {sortOptions[language].find(opt => opt.value === sortBy)?.label}
              </span>
            </button>

            {/* Dropdown */}
            {showSortDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full left-0 right-0 md:right-auto md:w-64 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50"
              >
                {sortOptions[language].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortBy(option.value as SortOption);
                      setShowSortDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors ${
                      sortBy === option.value ? 'bg-[#FE5001]/10 text-[#FE5001] font-medium' : 'text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Mobile Filter Toggle */}
          <Button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden bg-[#FE5001] hover:bg-[#E54801] gap-2"
          >
            <SlidersHorizontal className="w-5 h-5" />
            {language === 'ro' && 'Filtre'}
            {language === 'ru' && 'Фильтры'}
            {language === 'en' && 'Filters'}
          </Button>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-gray-600">
          {language === 'ro' && `${filteredCars.length} automobile găsite`}
          {language === 'ru' && `Найдено ${filteredCars.length} автомобилей`}
          {language === 'en' && `${filteredCars.length} cars found`}
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
                selectedTransmissions={selectedTransmissions}
                setSelectedTransmissions={setSelectedTransmissions}
                selectedFuelTypes={selectedFuelTypes}
                setSelectedFuelTypes={setSelectedFuelTypes}
                selectedColors={selectedColors}
                setSelectedColors={setSelectedColors}
              />
            </div>
          </aside>

          {/* Mobile Sidebar */}
          {showMobileFilters && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-black/50 z-50"
              onClick={() => setShowMobileFilters(false)}
            >
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                className="absolute left-0 top-0 bottom-0 w-64 bg-white overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                  <h3 className="text-xl font-bold">
                    {language === 'ro' && 'Filtre'}
                    {language === 'ru' && 'Фильтры'}
                    {language === 'en' && 'Filters'}
                  </h3>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-4">
                  <FilterSidebar
                    selectedCategories={selectedCategories}
                    setSelectedCategories={setSelectedCategories}
                    selectedTransmissions={selectedTransmissions}
                    setSelectedTransmissions={setSelectedTransmissions}
                    selectedFuelTypes={selectedFuelTypes}
                    setSelectedFuelTypes={setSelectedFuelTypes}
                    selectedColors={selectedColors}
                    setSelectedColors={setSelectedColors}
                  />
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Cars Grid */}
          <div className="flex-1">
            {filteredCars.length > 0 ? (
              <div className={`grid ${viewType === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {sortedCars.map((car) => {
                  // Map CarsContext format to component props format
                  const carProps = {
                    ...car,
                    image: car.imageUrls?.[0] || '',
                    images: car.imageUrls || [],
                    price: car.pricePerDay,
                  };
                  return viewType === 'grid' ? (
                    <CarCard key={car.id} {...carProps} />
                  ) : (
                    <CarListItem key={car.id} {...carProps} />
                  );
                })}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">🚗</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {language === 'ro' && 'Nu am găsit mașini'}
                  {language === 'ru' && 'Автомобили не найдены'}
                  {language === 'en' && 'No cars found'}
                </h3>
                <p className="text-gray-600">
                  {language === 'ro' && 'Încearcă să modifici filtrele sau căutarea'}
                  {language === 'ru' && 'Попробуйте изменить фильтры или поиск'}
                  {language === 'en' && 'Try modifying filters or search'}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}