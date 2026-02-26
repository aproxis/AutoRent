import { motion } from 'motion/react';
import { Calendar, CreditCard, Award, Gauge } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getKmLimitPerDay } from '../utils/kmLimits';

interface RentalConditionsProps {
  className?: string;
  compact?: boolean;
  rentalDays?: number; // Numărul de zile pentru a calcula limita de km
}

export function RentalConditions({ className = '', compact = false, rentalDays }: RentalConditionsProps) {
  const { language } = useLanguage();

  // Calculează limita de km pe baza zilelor (dacă sunt furnizate)
  const kmLimit = rentalDays ? getKmLimitPerDay(rentalDays) : 200;
  const showDynamicLimit = rentalDays && rentalDays > 15;

  const translations = {
    ro: {
      title: 'Condiții de închiriere',
      age: 'Vârsta',
      ageValue: 'de la 21 de ani',
      license: 'Deținere permis de conducere',
      licenseValue: 'categoria B',
      experience: 'Experiență',
      experienceValue: 'cel puțin 3 ani',
      mileage: 'Kilometraj zilnic',
      mileageValue: `până la ${kmLimit} km`,
      mileageNote: showDynamicLimit ? '(limită redusă pentru închiriere lungă)' : '',
    },
    ru: {
      title: 'Условия аренды',
      age: 'Возраст',
      ageValue: 'от 21 года',
      license: 'Наличие водительских прав',
      licenseValue: 'категория B',
      experience: 'Опыт',
      experienceValue: 'минимум 3 года',
      mileage: 'Суточный пробег',
      mileageValue: `до ${kmLimit} км`,
      mileageNote: showDynamicLimit ? '(сниженный лимит для долгосрочной аренды)' : '',
    },
    en: {
      title: 'Rental Conditions',
      age: 'Age',
      ageValue: 'from 21 years old',
      license: "Driver's license",
      licenseValue: 'category B',
      experience: 'Experience',
      experienceValue: 'at least 3 years',
      mileage: 'Daily mileage',
      mileageValue: `up to ${kmLimit} km`,
      mileageNote: showDynamicLimit ? '(reduced limit for long-term rental)' : '',
    },
  };

  const t = translations[language];

  const conditions = [
    {
      icon: Calendar,
      label: t.age,
      value: t.ageValue,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: CreditCard,
      label: t.license,
      value: t.licenseValue,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      icon: Award,
      label: t.experience,
      value: t.experienceValue,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      icon: Gauge,
      label: t.mileage,
      value: t.mileageValue,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      note: t.mileageNote,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`bg-white rounded-2xl shadow-lg ${compact ? 'p-6' : 'p-8 md:p-10'} ${className}`}
    >
      <h3 className={`font-bold text-foreground ${compact ? 'mb-6 text-xl' : 'mb-8 text-2xl md:text-3xl text-center'}`}>
        {t.title}
      </h3>

      <div className={`grid ${compact ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'}`}>
        {conditions.map((condition, index) => (
          <motion.div
            key={condition.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`flex ${compact ? 'flex-row items-center gap-3' : 'flex-col items-center text-center gap-4'}`}
          >
            <div className={`${condition.bg} ${compact ? 'p-2' : 'p-4 md:p-5'} rounded-xl flex items-center justify-center`}>
              <condition.icon className={`${compact ? 'w-5 h-5' : 'w-7 h-7 md:w-8 md:h-8'} ${condition.color}`} />
            </div>
            <div className={compact ? 'flex-1' : ''}>
              <p className={`text-muted-foreground ${compact ? 'text-xs mb-1' : 'text-sm md:text-base mb-2'}`}>
                {condition.label}
              </p>
              <p className={`font-semibold text-foreground ${compact ? 'text-sm' : 'text-base md:text-lg'}`}>
                {condition.value}
              </p>
              {condition.note && <p className={`text-xs text-gray-500 ${compact ? 'mt-1' : 'mt-2'}`}>{condition.note}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}