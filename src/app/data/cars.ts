// Import real car images from Figma
// 1. RENAULT CAPTUR GRI 2017 - IMAGINI REALE (4 imagini)!
import renaultCaptur1Main from 'figma:asset/cf70dae455dace496c914c4ab4349b422843c111.png';
import renaultCaptur1Image2 from 'figma:asset/26c4586f2bef7a051aabef9c5d6e0feae79fce76.png';
import renaultCaptur1Image3 from 'figma:asset/67d31ede99d3c1d7a2632f167e81f51e200d983a.png';
import renaultCaptur1Image4 from 'figma:asset/08bf430295c1fc3919ee90698ee5839a2a8af2dd.png';

// 2. RENAULT CAPTUR MARO 2017 - IMAGINI REALE (4 imagini - prima nouă, restul reutilizate)!
import renaultCaptur2Main from 'figma:asset/a0ec865849d9d1366a9c00456fdd718ee453c92e.png';
// Reutilizăm imaginile 2, 3, 4 de la Captur gri (sunt identice la interior)
const renaultCaptur2Image2 = renaultCaptur1Image2;
const renaultCaptur2Image3 = renaultCaptur1Image3;
const renaultCaptur2Image4 = renaultCaptur1Image4;

// 3. SUZUKI SPLASH ARGINTIU 2008 - IMAGINI REALE (5 imagini)!
import suzukiSplash3Main from 'figma:asset/5a008f510ba0bd227c1d6149264ff653cc4c9274.png';
import suzukiSplash3Image2 from 'figma:asset/cd3bf928d31eed419cfbc04440632d356fcf67fb.png';
import suzukiSplash3Image3 from 'figma:asset/536c2fd2d2c6c1a9f32827bab446ee994038789e.png';
import suzukiSplash3Image4 from 'figma:asset/611a6b8ced0217d489b6b72969ee743745627d76.png';
import suzukiSplash3Image5 from 'figma:asset/156b9ed84c1eeb56d692ba6e4b50d2ca741f0786.png';

// 4. PEUGEOT 2008 GRI 2022 - IMAGINI REALE (6 imagini)!
import peugeot2008Main from 'figma:asset/72dbae58fb92bd4d86c31ab0b6c3de3c0b16e69d.png';
import peugeot2008Image2 from 'figma:asset/58e4a63ca2f10df44a8bac9b8dc08b03fa3854c5.png';
import peugeot2008Image3 from 'figma:asset/a820e02fe28ee862c6e79d0d7a8aef3cfcad76f8.png';
import peugeot2008Image4 from 'figma:asset/c8e00e4b4b0ba44f2cce03d0f71e3faaf6a59e89.png';
import peugeot2008Image5 from 'figma:asset/fac3058a66670efb5ad1f0c2ab291ec4e79d9f1c.png';
import peugeot2008Image6 from 'figma:asset/801a38ccefc2c77e22278061b11955e35ad085f3.png';

// 5. DACIA SANDERO STEPWAY ARGINTIU 2014 - Reutilizăm imaginile de la Suzuki Splash (ambele hatchback-uri compacte)
const daciaSanderoMain = suzukiSplash3Main;
const daciaSanderoImage2 = suzukiSplash3Image2;
const daciaSanderoImage3 = suzukiSplash3Image3;
const daciaSanderoImage4 = suzukiSplash3Image4;
const daciaSanderoImage5 = suzukiSplash3Image5;

// 6. RENAULT CLIO UNIVERSAL BEJ 2017 - Hash real + reutilizăm de la Renault Captur
import renaultClioImage5 from 'figma:asset/a7b060660921cced331ea0e70d97449d4e6200a0.png'; // REAL - Dashboard
const renaultClioMain = renaultCaptur1Main; // Reutilizăm exterior
const renaultClioImage2 = renaultCaptur1Image2; // Reutilizăm interior
const renaultClioImage3 = renaultCaptur1Image3; // Reutilizăm interior
const renaultClioImage4 = renaultCaptur1Image4; // Reutilizăm interior

// 7. VOLKSWAGEN JETTA ALBASTRU 2022 - Hash real + reutilizăm de la Peugeot 2008
import vwJettaImage5 from 'figma:asset/063dce5805ba3035873ae0f56fb5c343a9d44949.png'; // REAL
const vwJettaMain = peugeot2008Main; // Reutilizăm exterior
const vwJettaImage2 = peugeot2008Image2; // Reutilizăm
const vwJettaImage3 = peugeot2008Image3; // Reutilizăm interior
const vwJettaImage4 = peugeot2008Image4; // Reutilizăm dashboard

// 8. JAGUAR XE ALBASTRU 2020 - Hash real + reutilizăm de la Peugeot 2008
import jaguarXeImage5 from 'figma:asset/5eeaede0e5f3d67a9344ede2a576b08f0026d925.png'; // REAL - Portbagaj
const jaguarXeMain = peugeot2008Main; // Reutilizăm exterior
const jaguarXeImage2 = peugeot2008Image2; // Reutilizăm
const jaguarXeImage3 = peugeot2008Image3; // Reutilizăm interior
const jaguarXeImage4 = peugeot2008Image5; // Reutilizăm dashboard

export interface PriceTier {
  days: string;
  price: number;
}

export interface BookedPeriod {
  startDate: string; // ISO format: YYYY-MM-DD
  endDate: string;   // ISO format: YYYY-MM-DD
  customerName?: string; // Optional - for admin view
}

export interface Car {
  id: string;
  slug: string; // SEO-friendly URL slug (ex: renault-captur-gri-2017)
  name: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  engineSize: string;
  category: string;
  image: string;
  images: string[];
  price: number; // Alias for pricePerDay (for backwards compatibility)
  pricePerDay: number; // Price for 3-5 days
  priceTiers: PriceTier[];
  deposit: number;
  transmission: 'manual' | 'automatic';
  fuel: 'petrol' | 'diesel' | 'hybrid' | 'electric';
  fuelConsumption?: number; // l/100km
  seats: number;
  luggage: number;
  doors: number;
  rating: number;
  reviews: number;
  featured: boolean;
  description: {
    ro: string;
    ru: string;
    en: string;
  };
  features: string[];
  bookedPeriods?: BookedPeriod[]; // Perioadele când mașina este deja rezervată
}

export const cars: Car[] = [
  // 1. RENAULT CAPTUR GRI 2017
  {
    id: '1',
    slug: 'renault-captur-gri-2017',
    name: 'Renault Captur',
    brand: 'Renault',
    model: 'QM3 (Captur)',
    year: 2017,
    color: 'Gri',
    engineSize: '1.5d',
    category: 'crossover',
    image: renaultCaptur1Main,
    images: [
      renaultCaptur1Main,
      renaultCaptur1Image2,
      renaultCaptur1Image3,
      renaultCaptur1Image4,
    ],
    price: 33,
    pricePerDay: 33,
    priceTiers: [
      { days: '3-5', price: 33 },
      { days: '6-10', price: 30 },
      { days: '11-20', price: 28 },
      { days: '21-30', price: 25 },
      { days: '35-60', price: 23 },
    ],
    deposit: 150,
    transmission: 'automatic',
    fuel: 'diesel',
    fuelConsumption: 4.0,
    seats: 5,
    luggage: 5,
    doors: 5,
    rating: 4.8,
    reviews: 124,
    featured: true,
    description: {
      ro: 'Închiriază Renault Captur 1.5 dCi – SUV compact ideal pentru oraș și drumuri lungi, cu un consum remarcabil de doar 4L/100km. Confort, economie și stil într-un singur pachet.',
      ru: 'Арендуйте Renault Captur 1.5 dCi – компактный SUV, идеальный для города и длительных поездок, с замечательным расходом всего 4л/100км. Комфорт, экономия и стиль в одном пакете.',
      en: 'Rent Renault Captur 1.5 dCi – compact SUV ideal for city and long trips, with remarkable fuel consumption of only 4L/100km. Comfort, economy and style in one package.',
    },
    features: ['Automatic Transmission', 'Diesel Engine', 'Low Fuel Consumption', 'Spacious Interior', 'Modern Design'],
    bookedPeriods: [
      { startDate: '2026-01-20', endDate: '2026-01-25', customerName: 'Ion Popescu' },
      { startDate: '2026-02-01', endDate: '2026-02-07', customerName: 'Maria Ionescu' },
    ],
  },

  // 2. RENAULT CAPTUR MARO 2017
  {
    id: '2',
    slug: 'renault-captur-maro-2017',
    name: 'Renault Captur',
    brand: 'Renault',
    model: 'QM3 (Captur)',
    year: 2017,
    color: 'Maro',
    engineSize: '1.5d',
    category: 'crossover',
    image: renaultCaptur2Main,
    images: [
      renaultCaptur2Main,
      renaultCaptur2Image2,
      renaultCaptur2Image3,
      renaultCaptur2Image4,
    ],
    price: 33,
    pricePerDay: 33,
    priceTiers: [
      { days: '3-5', price: 33 },
      { days: '6-10', price: 30 },
      { days: '11-20', price: 28 },
      { days: '21-30', price: 25 },
      { days: '35-60', price: 23 },
    ],
    deposit: 150,
    transmission: 'automatic',
    fuel: 'diesel',
    fuelConsumption: 4.0,
    seats: 5,
    luggage: 5,
    doors: 5,
    rating: 4.8,
    reviews: 124,
    featured: true,
    description: {
      ro: 'Închiriază Renault Captur 1.5 dCi – SUV compact ideal pentru oraș și drumuri lungi, cu un consum remarcabil de doar 4L/100km. Confort, economie și stil într-un singur pachet.',
      ru: 'Арендуйте Renault Captur 1.5 dCi – компактный SUV, идеальный для города и длительных поездок, с замечательным расходом всего 4л/100км. Комфорт, экономия и стиль в одном пакете.',
      en: 'Rent Renault Captur 1.5 dCi – compact SUV ideal for city and long trips, with remarkable fuel consumption of only 4L/100km. Comfort, economy and style in one package.',
    },
    features: ['Automatic Transmission', 'Diesel Engine', 'Low Fuel Consumption', 'Spacious Interior', 'Modern Design'],
  },

  // 3. SUZUKI SPLASH ARGINTIU 2008
  {
    id: '3',
    slug: 'suzuki-splash-argintiu-2008',
    name: 'Suzuki Splash',
    brand: 'Suzuki',
    model: 'Splash',
    year: 2008,
    color: 'Argintiu',
    engineSize: '1.2p',
    category: 'hatchback',
    image: suzukiSplash3Main,
    images: [
      suzukiSplash3Main,
      suzukiSplash3Image2,
      suzukiSplash3Image3,
      suzukiSplash3Image4,
      suzukiSplash3Image5,
    ],
    price: 28,
    pricePerDay: 28,
    priceTiers: [
      { days: '3-5', price: 28 },
      { days: '6-10', price: 25 },
      { days: '11-20', price: 20 },
      { days: '21-30', price: 15 },
      { days: '35-60', price: 15 },
    ],
    deposit: 150,
    transmission: 'automatic',
    fuel: 'petrol',
    fuelConsumption: 6.0,
    seats: 5,
    luggage: 2,
    doors: 4,
    rating: 4.6,
    reviews: 95,
    featured: true,
    description: {
      ro: 'Închiriază Suzuki Splash 1.2 benzină cu cutie automată – o mașină compactă, economică și ideală pentru oraș. Ușor de condus, perfectă pentru trafic urban. Disponibilă în Chișinău.',
      ru: 'Арендуйте Suzuki Splash 1.2 бензин с автоматической коробкой передач – компактный, экономичный автомобиль, идеальный для города. Легкий в управлении, идеален для городского трафика. Доступен в Кишиневе.',
      en: 'Rent Suzuki Splash 1.2 petrol with automatic transmission – a compact, economical car ideal for the city. Easy to drive, perfect for urban traffic. Available in Chisinau.',
    },
    features: ['Automatic Transmission', 'Petrol Engine', 'Compact Size', 'City Car', 'Easy Parking'],
  },

  // 4. PEUGEOT 2008 GRI 2022
  {
    id: '4',
    slug: 'peugeot-2008-gri-2022',
    name: 'Peugeot 2008',
    brand: 'Peugeot',
    model: '2008',
    year: 2022,
    color: 'Gri',
    engineSize: '1.2p',
    category: 'crossover',
    image: peugeot2008Main,
    images: [
      peugeot2008Main,
      peugeot2008Image2,
      peugeot2008Image3,
      peugeot2008Image4,
      peugeot2008Image5,
      peugeot2008Image6,
    ],
    price: 45,
    pricePerDay: 45,
    priceTiers: [
      { days: '3-5', price: 45 },
      { days: '6-10', price: 40 },
      { days: '11-20', price: 35 },
      { days: '21-30', price: 30 },
      { days: '35-60', price: 28 },
    ],
    deposit: 200,
    transmission: 'automatic',
    fuel: 'petrol',
    fuelConsumption: 7.5,
    seats: 5,
    luggage: 5,
    doors: 5,
    rating: 4.9,
    reviews: 87,
    featured: true,
    description: {
      ro: 'Peugeot 2008 - SUV compact cu cutie automată ce oferă comfort sporit. Ideal pentru călătorii lungi și urbane.',
      ru: 'Peugeot 2008 - компактный SUV с автоматической коробкой передач, обеспечивающий повышенный комфорт. Идеален для дальних и городских поездок.',
      en: 'Peugeot 2008 - Compact SUV with automatic transmission offering enhanced comfort. Ideal for long and urban trips.',
    },
    features: ['Automatic Transmission', 'Petrol Engine', 'Modern Design', 'Enhanced Comfort', 'Crossover SUV'],
  },

  // 5. DACIA SANDERO STEPWAY ARGINTIU 2014
  {
    id: '5',
    slug: 'dacia-sandero-stepway-argintiu-2014',
    name: 'Dacia Sandero Stepway',
    brand: 'Dacia',
    model: 'Sandero Stepway',
    year: 2014,
    color: 'Argintiu',
    engineSize: '0.9p',
    category: 'hatchback',
    image: daciaSanderoMain,
    images: [
      daciaSanderoMain,
      daciaSanderoImage2,
      daciaSanderoImage3,
      daciaSanderoImage4,
      daciaSanderoImage5,
    ],
    price: 28,
    pricePerDay: 28,
    priceTiers: [
      { days: '3-5', price: 28 },
      { days: '6-10', price: 25 },
      { days: '11-20', price: 22 },
      { days: '21-30', price: 20 },
      { days: '35-60', price: 18 },
    ],
    deposit: 150,
    transmission: 'manual',
    fuel: 'petrol',
    fuelConsumption: 6.5,
    seats: 5,
    luggage: 3,
    doors: 5,
    rating: 4.5,
    reviews: 89,
    featured: true,
    description: {
      ro: 'Închiriază Dacia Sandero Stepway pe benzină, cu cutie mecanică – mașină fiabilă, economică și ideală pentru oraș sau drumuri lungi. Disponibilă în Chișinău.',
      ru: 'Арендуйте Dacia Sandero Stepway на бензине с механической коробкой передач – надежный, экономичный автомобиль, идеальный для города или длительных поездок. Доступен в Кишиневе.',
      en: 'Rent Dacia Sandero Stepway petrol with manual transmission – reliable, economical car ideal for city or long trips. Available in Chisinau.',
    },
    features: ['Manual Transmission', 'Petrol Engine', 'Affordable Price', 'Reliable', 'Spacious Interior'],
    bookedPeriods: [
      { startDate: '2026-02-10', endDate: '2026-02-15', customerName: 'Vasile Cojocaru' },
    ],
  },

  // 6. RENAULT CLIO UNIVERSAL BEJ 2017
  {
    id: '6',
    slug: 'renault-clio-universal-bej-2017',
    name: 'Renault Clio',
    brand: 'Renault',
    model: 'Clio',
    year: 2017,
    color: 'Bej',
    engineSize: '1.5d',
    category: 'wagon',
    image: renaultClioMain,
    images: [
      renaultClioMain,
      renaultClioImage2,
      renaultClioImage3,
      renaultClioImage4,
      renaultClioImage5,
    ],
    price: 30,
    pricePerDay: 30,
    priceTiers: [
      { days: '3-5', price: 30 },
      { days: '6-10', price: 28 },
      { days: '11-20', price: 25 },
      { days: '21-30', price: 20 },
      { days: '35-60', price: 15 },
    ],
    deposit: 150,
    transmission: 'automatic',
    fuel: 'diesel',
    fuelConsumption: 6.5,
    seats: 5,
    luggage: 5,
    doors: 5,
    rating: 4.7,
    reviews: 110,
    featured: true,
    description: {
      ro: 'Închiriază Renault Clio 1.5 diesel cu cutie automată – universal spațios, economic și confortabil, ideal pentru familie sau bagaje. Disponibil în Chișinău.',
      ru: 'Арендуйте Renault Clio 1.5 дизель с автоматической коробкой передач – просторный универсал, экономичный и комфортный, идеальный для семьи или багажа. Доступен в Кишиневе.',
      en: 'Rent Renault Clio 1.5 diesel with automatic transmission – spacious wagon, economical and comfortable, ideal for family or luggage. Available in Chisinau.',
    },
    features: ['Automatic Transmission', 'Diesel Engine', 'Spacious Wagon', 'Family Car', 'Large Luggage Space'],
  },

  // 7. VOLKSWAGEN JETTA ALBASTRU 2022
  {
    id: '7',
    slug: 'volkswagen-jetta-albastru-2022',
    name: 'Volkswagen Jetta',
    brand: 'Volkswagen',
    model: 'Jetta',
    year: 2022,
    color: 'Albastru',
    engineSize: '1.4p',
    category: 'sedan',
    image: vwJettaMain,
    images: [
      vwJettaMain,
      vwJettaImage2,
      vwJettaImage3,
      vwJettaImage4,
      vwJettaImage5,
    ],
    price: 40,
    pricePerDay: 40,
    priceTiers: [
      { days: '3-5', price: 40 },
      { days: '6-10', price: 35 },
      { days: '11-20', price: 30 },
      { days: '21-30', price: 25 },
      { days: '35-60', price: 20 },
    ],
    deposit: 200,
    transmission: 'automatic',
    fuel: 'petrol',
    fuelConsumption: 5.5,
    seats: 5,
    luggage: 5,
    doors: 4,
    rating: 4.8,
    reviews: 100,
    featured: true,
    description: {
      ro: 'Închiriază Volkswagen Jetta 1.4 TSI cu cutie automată – sedan elegant, spațios și confortabil, ideal pentru călătorii de afaceri sau familie. Disponibil în Chișinău.',
      ru: 'Арендуйте Volkswagen Jetta 1.4 TSI с автоматической коробкой передач – элегантный, просторный и комфортный седан, идеальный для деловых поездок или семьи. Доступен в Кишиневе.',
      en: 'Rent Volkswagen Jetta 1.4 TSI with automatic transmission – elegant, spacious and comfortable sedan, ideal for business trips or family. Available in Chisinau.',
    },
    features: ['Automatic Transmission', 'Petrol Engine', 'Elegant Sedan', 'Spacious Interior', 'Premium Quality'],
  },

  // 8. JAGUAR XE ALBASTRU 2020
  {
    id: '8',
    slug: 'jaguar-xe-albastru-2020',
    name: 'Jaguar XE',
    brand: 'Jaguar',
    model: 'XE',
    year: 2020,
    color: 'Albastru',
    engineSize: '2.0d',
    category: 'sedan',
    image: jaguarXeMain,
    images: [
      jaguarXeMain,
      jaguarXeImage2,
      jaguarXeImage3,
      jaguarXeImage4,
      jaguarXeImage5,
    ],
    price: 50,
    pricePerDay: 50,
    priceTiers: [
      { days: '3-5', price: 50 },
      { days: '6-10', price: 45 },
      { days: '11-20', price: 40 },
      { days: '21-30', price: 35 },
      { days: '35-60', price: 30 },
    ],
    deposit: 200,
    transmission: 'automatic',
    fuel: 'diesel',
    seats: 5,
    luggage: 4,
    doors: 4,
    rating: 4.9,
    reviews: 75,
    featured: true,
    description: {
      ro: 'Închiriază Jaguar XE 2.0 diesel cu cutie automată – sedan premium, puternic și elegant. Ideal pentru experiențe de lux sau călătorii de afaceri în Chișinău și Moldova.',
      ru: 'Арендуйте Jaguar XE 2.0 дизель с автоматической коробкой передач – премиум седан, мощный и элегантный. Идеален для роскошных впечатлений или деловых поездок в Кишиневе и Молдове.',
      en: 'Rent Jaguar XE 2.0 diesel with automatic transmission – premium sedan, powerful and elegant. Ideal for luxury experiences or business trips in Chisinau and Moldova.',
    },
    features: ['Automatic Transmission', 'Diesel Engine', 'Premium Sedan', 'Luxury Experience', 'Business Class'],
  },
];