import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';

export function SearchBar() {
  const { t } = useLanguage();
  const [pickupLocation, setPickupLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const handleSearch = () => {
    console.log('Search:', { pickupLocation, pickupDate, returnDate });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="w-full max-w-5xl mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Pickup Location */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-2">
              {t('pickupLocation')}
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                placeholder="Chișinău, Moldova"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
              />
            </div>
          </div>

          {/* Pickup Date */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-2">
              {t('pickupDate')}
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
              />
            </div>
          </div>

          {/* Return Date */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-2">
              {t('returnDate')}
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <Button
          onClick={handleSearch}
          className="w-full bg-[#FE5001] hover:bg-[#E54801] text-white py-6 text-lg gap-3"
        >
          <Search className="w-5 h-5" />
          {t('searchButton')}
        </Button>
      </div>
    </motion.div>
  );
}