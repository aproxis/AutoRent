/**
 * Calculează limita de kilometri pe zi în funcție de durata închirierii
 * Până la 15 zile: 200 km/zi
 * De la 15 zile în sus: 150 km/zi
 */
export function getKmLimitPerDay(days: number): number {
  if (days <= 15) {
    return 200; // Standard: 200 km/zi
  } else {
    return 150; // Perioadă lungă (cu reducere): 150 km/zi
  }
}

/**
 * Calculează limita totală de kilometri pentru perioada închirierii
 */
export function getTotalKmLimit(days: number): number {
  return getKmLimitPerDay(days) * days;
}

/**
 * Returnează textul descriptiv pentru limita de kilometri în funcție de limbă
 */
export function getKmLimitText(days: number, language: 'ro' | 'ru' | 'en'): string {
  const kmPerDay = getKmLimitPerDay(days);
  const totalKm = getTotalKmLimit(days);

  const texts = {
    ro: {
      short: `până la ${kmPerDay} km/zi`,
      detailed: `Limita de kilometri: ${kmPerDay} km/zi (total ${totalKm.toLocaleString()} km pentru ${days} ${days === 1 ? 'zi' : 'zile'})`,
      explanation: days <= 15 
        ? `Limită standard: ${kmPerDay} km pe zi`
        : `Limită pentru închiriere lungă: ${kmPerDay} km pe zi (pentru ${days} zile)`,
    },
    ru: {
      short: `до ${kmPerDay} км/день`,
      detailed: `Лимит километража: ${kmPerDay} км/день (всего ${totalKm.toLocaleString()} км за ${days} ${days === 1 ? 'день' : days < 5 ? 'дня' : 'дней'})`,
      explanation: days <= 15
        ? `Стандартный лимит: ${kmPerDay} км в день`
        : `Лимит для долгосрочной аренды: ${kmPerDay} км в день (на ${days} ${days < 5 ? 'дня' : 'дней'})`,
    },
    en: {
      short: `up to ${kmPerDay} km/day`,
      detailed: `Mileage limit: ${kmPerDay} km/day (total ${totalKm.toLocaleString()} km for ${days} ${days === 1 ? 'day' : 'days'})`,
      explanation: days <= 15
        ? `Standard limit: ${kmPerDay} km per day`
        : `Long-term rental limit: ${kmPerDay} km per day (for ${days} days)`,
    },
  };

  return texts[language].short;
}

/**
 * Returnează explicația detaliată pentru limita de kilometri
 */
export function getKmLimitExplanation(days: number, language: 'ro' | 'ru' | 'en'): string {
  const kmPerDay = getKmLimitPerDay(days);

  const texts = {
    ro: days <= 15
      ? `Limită standard: ${kmPerDay} km pe zi`
      : `Limită redusă pentru închirieri peste 15 zile: ${kmPerDay} km pe zi (datorită tarifului redus)`,
    ru: days <= 15
      ? `Стандартный лимит: ${kmPerDay} км в день`
      : `Сниженный лимит для аренды более 15 дней: ${kmPerDay} км в день (из-за сниженного тарифа)`,
    en: days <= 15
      ? `Standard limit: ${kmPerDay} km per day`
      : `Reduced limit for rentals over 15 days: ${kmPerDay} km per day (due to reduced rate)`,
  };

  return texts[language];
}
