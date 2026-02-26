import { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BookedPeriod } from '../data/cars';

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  minDate?: string;
  language: 'ro' | 'ru' | 'en';
  maxDate?: string; // Pentru validare 18+
  compact?: boolean; // Pentru dimensiune mai mică (ca ora)
  bookedPeriods?: BookedPeriod[]; // Perioadele deja rezervate
}

export function DatePicker({ value, onChange, minDate, maxDate, language, compact = false, bookedPeriods }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const months = {
    ro: ['Ianuarie', 'Februarie', 'Martie', 'Aprilie', 'Mai', 'Iunie', 'Iulie', 'August', 'Septembrie', 'Octombrie', 'Noiembrie', 'Decembrie'],
    ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  };

  const weekDays = {
    ro: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
    ru: ['П', 'В', 'С', 'Ч', 'П', 'С', 'В'],
    en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatDisplayDate = (dateString: string) => {
    if (!dateString) return language === 'ro' ? 'Selectează' : language === 'ru' ? 'Выберите' : 'Select';
    // Parse directly from YYYY-MM-DD format to avoid timezone issues
    const parts = dateString.split('-');
    if (parts.length !== 3) return language === 'ro' ? 'Selectează' : language === 'ru' ? 'Выберите' : 'Select';
    const [year, month, day] = parts;
    if (!year || !month || !day) return language === 'ro' ? 'Selectează' : language === 'ru' ? 'Выберите' : 'Select';
    return `${day}.${month}.${year}`;
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    const offset = startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1;
    for (let i = 0; i < offset; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1);
    
    // Prevent navigation beyond maxDate
    if (maxDate) {
      const maxDateObj = new Date(maxDate);
      if (nextMonth > maxDateObj) {
        return; // Don't allow navigation
      }
    }
    
    setCurrentMonth(nextMonth);
  };

  const handleDateSelect = (day: number) => {
    // Build YYYY-MM-DD string directly to avoid timezone issues
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateString = `${year}-${month}-${dayStr}`;
    
    // Check if date is before minDate
    if (minDate && dateString < minDate) {
      return;
    }
    
    // Check if date is after maxDate
    if (maxDate && dateString > maxDate) {
      return;
    }
    
    onChange(dateString);
    setIsOpen(false);
    setShowMonthPicker(false);
    setShowYearPicker(false);
  };

  const handleMonthSelect = (monthIndex: number) => {
    const newDate = new Date(currentMonth.getFullYear(), monthIndex);
    
    // Prevent selection beyond maxDate
    if (maxDate) {
      const maxDateObj = new Date(maxDate);
      if (newDate > maxDateObj) {
        return; // Don't allow selection
      }
    }
    
    setCurrentMonth(newDate);
    setShowMonthPicker(false);
  };

  const handleYearSelect = (year: number) => {
    const newDate = new Date(year, currentMonth.getMonth());
    
    // Prevent selection beyond maxDate
    if (maxDate) {
      const maxDateObj = new Date(maxDate);
      if (newDate > maxDateObj) {
        return; // Don't allow selection
      }
    }
    
    setCurrentMonth(newDate);
    setShowYearPicker(false);
  };

  // Generate year range (from 1920 to 18 years ago)
  const generateYears = () => {
    const currentYear = new Date().getFullYear();
    const minAgeYear = currentYear - 18; // 2026 - 18 = 2008
    const years = [];
    for (let year = minAgeYear; year >= 1920; year--) {
      years.push(year);
    }
    return years;
  };

  const isDateDisabled = (day: number | null) => {
    if (!day) return false;
    // Build YYYY-MM-DD string directly to avoid timezone issues
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateString = `${year}-${month}-${dayStr}`;
    
    // Check minDate
    if (minDate && dateString < minDate) {
      return true;
    }
    
    // Check maxDate
    if (maxDate && dateString > maxDate) {
      return true;
    }
    
    return false;
  };

  const isDateBooked = (day: number | null) => {
    if (!day || !bookedPeriods) return false;
    // Build YYYY-MM-DD string directly to avoid timezone issues
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateString = `${year}-${month}-${dayStr}`;
    
    // Check booked periods
    for (const period of bookedPeriods) {
      if (dateString >= period.startDate && dateString <= period.endDate) {
        return true;
      }
    }
    
    return false;
  };

  const isDateSelected = (day: number | null) => {
    if (!day || !value) return false;
    // Build YYYY-MM-DD string directly to avoid timezone issues
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateString = `${year}-${month}-${dayStr}`;
    return dateString === value;
  };

  const isToday = (day: number | null) => {
    if (!day) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  // Check if next month navigation should be disabled
  const isNextMonthDisabled = () => {
    if (!maxDate) return false;
    const maxDateObj = new Date(maxDate);
    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    
    // Compare year and month
    if (nextMonth.getFullYear() > maxDateObj.getFullYear()) return true;
    if (nextMonth.getFullYear() === maxDateObj.getFullYear() && 
        nextMonth.getMonth() > maxDateObj.getMonth()) return true;
    
    return false;
  };

  // Check if a month should be disabled
  const isMonthDisabled = (monthIndex: number) => {
    if (!maxDate) return false;
    const maxDateObj = new Date(maxDate);
    const testDate = new Date(currentMonth.getFullYear(), monthIndex, 1);
    
    // Compare year and month
    if (testDate.getFullYear() > maxDateObj.getFullYear()) return true;
    if (testDate.getFullYear() === maxDateObj.getFullYear() && 
        testDate.getMonth() > maxDateObj.getMonth()) return true;
    
    return false;
  };

  // Check if a year should be disabled
  const isYearDisabled = (year: number) => {
    if (!maxDate) return false;
    const maxDateObj = new Date(maxDate);
    
    // Simply compare years
    return year > maxDateObj.getFullYear();
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full pl-3 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] appearance-none bg-white cursor-pointer transition-all text-left ${
          compact 
            ? 'py-[9px] text-xs border-2 border-gray-200 focus:border-[#FE5001]'
            : 'py-[7px] text-[15px] border border-gray-300 focus:border-transparent'
        }`}
      >
        <span className={`font-medium ${compact ? 'text-xs' : 'text-[15px]'} ${value ? 'text-gray-900' : 'text-gray-400'}`}>{formatDisplayDate(value)}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 sm:left-0 sm:right-auto mt-2 bg-white rounded-xl shadow-2xl border-2 border-gray-200 p-4 z-50 w-full sm:w-80 max-w-sm"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              
              <div className="flex items-center gap-2">
                {/* Month Selector */}
                <button
                  type="button"
                  onClick={() => {
                    setShowMonthPicker(!showMonthPicker);
                    setShowYearPicker(false);
                  }}
                  className="px-3 py-1.5 text-sm font-bold text-gray-800 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1"
                >
                  {months[language][currentMonth.getMonth()]}
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Year Selector */}
                <button
                  type="button"
                  onClick={() => {
                    setShowYearPicker(!showYearPicker);
                    setShowMonthPicker(false);
                  }}
                  className="px-3 py-1.5 text-sm font-bold text-gray-800 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1"
                >
                  {currentMonth.getFullYear()}
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              
              <button
                type="button"
                onClick={handleNextMonth}
                disabled={isNextMonthDisabled()}
                className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
                  isNextMonthDisabled() 
                    ? 'opacity-30 cursor-not-allowed' 
                    : 'hover:bg-gray-100'
                }`}
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Month Picker */}
            {showMonthPicker && (
              <div className="grid grid-cols-3 gap-2 mb-4 max-h-64 overflow-y-auto">
                {months[language].map((month, index) => {
                  const disabled = isMonthDisabled(index);
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleMonthSelect(index)}
                      disabled={disabled}
                      className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                        currentMonth.getMonth() === index
                          ? 'bg-[#FE5001] text-white'
                          : disabled
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {month}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Year Picker */}
            {showYearPicker && (
              <div className="grid grid-cols-4 gap-2 mb-4 max-h-64 overflow-y-auto">
                {generateYears().map((year) => {
                  const disabled = isYearDisabled(year);
                  return (
                    <button
                      key={year}
                      type="button"
                      onClick={() => handleYearSelect(year)}
                      disabled={disabled}
                      className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                        currentMonth.getFullYear() === year
                          ? 'bg-[#FE5001] text-white'
                          : disabled
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Week days - Hide when picker is shown */}
            {!showMonthPicker && !showYearPicker && (
              <>
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {weekDays[language].map((day, index) => (
                    <div key={index} className="text-center text-xs font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Days */}
                <div className="grid grid-cols-7 gap-1">
                  {days.map((day, index) => {
                    const booked = isDateBooked(day);
                    const disabled = isDateDisabled(day);
                    const selected = isDateSelected(day);
                    const today = isToday(day);
                    
                    return (
                      <div key={index}>
                        {day ? (
                          <button
                            type="button"
                            onClick={() => handleDateSelect(day)}
                            disabled={disabled || booked}
                            className={`
                              w-full aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all relative
                              ${selected 
                                ? 'bg-[#FE5001] text-white shadow-lg scale-105' 
                                : booked
                                ? 'bg-gray-200/60 text-gray-400 cursor-not-allowed line-through'
                                : disabled
                                ? 'text-gray-300 cursor-not-allowed'
                                : today
                                ? 'bg-gray-100 text-gray-900 border-2 border-[#FE5001]'
                                : 'text-gray-700 hover:bg-gray-100'
                              }
                            `}
                            title={booked ? (language === 'ro' ? 'Rezervată' : language === 'ru' ? 'Забронировано' : 'Booked') : ''}
                          >
                            {day}
                          </button>
                        ) : (
                          <div className="w-full aspect-square" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}