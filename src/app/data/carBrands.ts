// Baza de date cu mărci și modele de automobile
export interface CarModel {
  value: string;
  label: string;
}

export interface CarBrand {
  value: string;
  label: string;
  models: CarModel[];
}

export const carBrands: CarBrand[] = [
  {
    value: 'renault',
    label: 'Renault',
    models: [
      { value: 'captur', label: 'Captur' },
      { value: 'clio', label: 'Clio' },
      { value: 'megane', label: 'Megane' },
      { value: 'kadjar', label: 'Kadjar' },
      { value: 'koleos', label: 'Koleos' },
      { value: 'talisman', label: 'Talisman' },
      { value: 'scenic', label: 'Scenic' },
      { value: 'duster', label: 'Duster' },
      { value: 'logan', label: 'Logan' },
      { value: 'sandero', label: 'Sandero' },
    ]
  },
  {
    value: 'dacia',
    label: 'Dacia',
    models: [
      { value: 'sandero', label: 'Sandero' },
      { value: 'sandero-stepway', label: 'Sandero Stepway' },
      { value: 'logan', label: 'Logan' },
      { value: 'duster', label: 'Duster' },
      { value: 'lodgy', label: 'Lodgy' },
      { value: 'dokker', label: 'Dokker' },
      { value: 'spring', label: 'Spring' },
    ]
  },
  {
    value: 'toyota',
    label: 'Toyota',
    models: [
      { value: 'corolla', label: 'Corolla' },
      { value: 'camry', label: 'Camry' },
      { value: 'rav4', label: 'RAV4' },
      { value: 'yaris', label: 'Yaris' },
      { value: 'highlander', label: 'Highlander' },
      { value: 'prius', label: 'Prius' },
      { value: 'land-cruiser', label: 'Land Cruiser' },
      { value: 'c-hr', label: 'C-HR' },
    ]
  },
  {
    value: 'volkswagen',
    label: 'Volkswagen',
    models: [
      { value: 'golf', label: 'Golf' },
      { value: 'passat', label: 'Passat' },
      { value: 'tiguan', label: 'Tiguan' },
      { value: 'polo', label: 'Polo' },
      { value: 'jetta', label: 'Jetta' },
      { value: 'touareg', label: 'Touareg' },
      { value: 'arteon', label: 'Arteon' },
      { value: 't-roc', label: 'T-Roc' },
      { value: 'id3', label: 'ID.3' },
      { value: 'id4', label: 'ID.4' },
    ]
  },
  {
    value: 'bmw',
    label: 'BMW',
    models: [
      { value: '1-series', label: 'Seria 1' },
      { value: '2-series', label: 'Seria 2' },
      { value: '3-series', label: 'Seria 3' },
      { value: '4-series', label: 'Seria 4' },
      { value: '5-series', label: 'Seria 5' },
      { value: '7-series', label: 'Seria 7' },
      { value: 'x1', label: 'X1' },
      { value: 'x3', label: 'X3' },
      { value: 'x5', label: 'X5' },
      { value: 'x7', label: 'X7' },
      { value: 'i3', label: 'i3' },
      { value: 'i4', label: 'i4' },
    ]
  },
  {
    value: 'mercedes-benz',
    label: 'Mercedes-Benz',
    models: [
      { value: 'a-class', label: 'Clasa A' },
      { value: 'b-class', label: 'Clasa B' },
      { value: 'c-class', label: 'Clasa C' },
      { value: 'e-class', label: 'Clasa E' },
      { value: 's-class', label: 'Clasa S' },
      { value: 'gla', label: 'GLA' },
      { value: 'glb', label: 'GLB' },
      { value: 'glc', label: 'GLC' },
      { value: 'gle', label: 'GLE' },
      { value: 'gls', label: 'GLS' },
      { value: 'eqc', label: 'EQC' },
    ]
  },
  {
    value: 'audi',
    label: 'Audi',
    models: [
      { value: 'a1', label: 'A1' },
      { value: 'a3', label: 'A3' },
      { value: 'a4', label: 'A4' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'a7', label: 'A7' },
      { value: 'a8', label: 'A8' },
      { value: 'q2', label: 'Q2' },
      { value: 'q3', label: 'Q3' },
      { value: 'q5', label: 'Q5' },
      { value: 'q7', label: 'Q7' },
      { value: 'q8', label: 'Q8' },
      { value: 'e-tron', label: 'e-tron' },
    ]
  },
  {
    value: 'ford',
    label: 'Ford',
    models: [
      { value: 'fiesta', label: 'Fiesta' },
      { value: 'focus', label: 'Focus' },
      { value: 'mondeo', label: 'Mondeo' },
      { value: 'kuga', label: 'Kuga' },
      { value: 'puma', label: 'Puma' },
      { value: 'explorer', label: 'Explorer' },
      { value: 'mustang', label: 'Mustang' },
      { value: 'mustang-mach-e', label: 'Mustang Mach-E' },
    ]
  },
  {
    value: 'hyundai',
    label: 'Hyundai',
    models: [
      { value: 'i10', label: 'i10' },
      { value: 'i20', label: 'i20' },
      { value: 'i30', label: 'i30' },
      { value: 'tucson', label: 'Tucson' },
      { value: 'santa-fe', label: 'Santa Fe' },
      { value: 'kona', label: 'Kona' },
      { value: 'ioniq', label: 'IONIQ' },
      { value: 'ioniq-5', label: 'IONIQ 5' },
    ]
  },
  {
    value: 'kia',
    label: 'Kia',
    models: [
      { value: 'picanto', label: 'Picanto' },
      { value: 'rio', label: 'Rio' },
      { value: 'ceed', label: 'Ceed' },
      { value: 'xceed', label: 'XCeed' },
      { value: 'sportage', label: 'Sportage' },
      { value: 'sorento', label: 'Sorento' },
      { value: 'niro', label: 'Niro' },
      { value: 'ev6', label: 'EV6' },
    ]
  },
  {
    value: 'mazda',
    label: 'Mazda',
    models: [
      { value: 'mazda2', label: 'Mazda2' },
      { value: 'mazda3', label: 'Mazda3' },
      { value: 'mazda6', label: 'Mazda6' },
      { value: 'cx-3', label: 'CX-3' },
      { value: 'cx-5', label: 'CX-5' },
      { value: 'cx-30', label: 'CX-30' },
      { value: 'mx-5', label: 'MX-5' },
    ]
  },
  {
    value: 'peugeot',
    label: 'Peugeot',
    models: [
      { value: '108', label: '108' },
      { value: '208', label: '208' },
      { value: '308', label: '308' },
      { value: '508', label: '508' },
      { value: '2008', label: '2008' },
      { value: '3008', label: '3008' },
      { value: '5008', label: '5008' },
      { value: 'rifter', label: 'Rifter' },
    ]
  },
  {
    value: 'citroen',
    label: 'Citroën',
    models: [
      { value: 'c1', label: 'C1' },
      { value: 'c3', label: 'C3' },
      { value: 'c4', label: 'C4' },
      { value: 'c5-aircross', label: 'C5 Aircross' },
      { value: 'berlingo', label: 'Berlingo' },
      { value: 'spacetourer', label: 'SpaceTourer' },
    ]
  },
  {
    value: 'skoda',
    label: 'Škoda',
    models: [
      { value: 'fabia', label: 'Fabia' },
      { value: 'scala', label: 'Scala' },
      { value: 'octavia', label: 'Octavia' },
      { value: 'superb', label: 'Superb' },
      { value: 'kamiq', label: 'Kamiq' },
      { value: 'karoq', label: 'Karoq' },
      { value: 'kodiaq', label: 'Kodiaq' },
      { value: 'enyaq', label: 'Enyaq' },
    ]
  },
  {
    value: 'nissan',
    label: 'Nissan',
    models: [
      { value: 'micra', label: 'Micra' },
      { value: 'juke', label: 'Juke' },
      { value: 'qashqai', label: 'Qashqai' },
      { value: 'x-trail', label: 'X-Trail' },
      { value: 'leaf', label: 'Leaf' },
      { value: 'ariya', label: 'Ariya' },
    ]
  },
  {
    value: 'honda',
    label: 'Honda',
    models: [
      { value: 'jazz', label: 'Jazz' },
      { value: 'civic', label: 'Civic' },
      { value: 'accord', label: 'Accord' },
      { value: 'cr-v', label: 'CR-V' },
      { value: 'hr-v', label: 'HR-V' },
      { value: 'e', label: 'e' },
    ]
  },
  {
    value: 'suzuki',
    label: 'Suzuki',
    models: [
      { value: 'ignis', label: 'Ignis' },
      { value: 'swift', label: 'Swift' },
      { value: 'baleno', label: 'Baleno' },
      { value: 'vitara', label: 'Vitara' },
      { value: 's-cross', label: 'S-Cross' },
      { value: 'splash', label: 'Splash' },
      { value: 'jimny', label: 'Jimny' },
    ]
  },
  {
    value: 'opel',
    label: 'Opel',
    models: [
      { value: 'corsa', label: 'Corsa' },
      { value: 'astra', label: 'Astra' },
      { value: 'insignia', label: 'Insignia' },
      { value: 'crossland', label: 'Crossland' },
      { value: 'grandland', label: 'Grandland' },
      { value: 'mokka', label: 'Mokka' },
    ]
  },
  {
    value: 'volvo',
    label: 'Volvo',
    models: [
      { value: 'v40', label: 'V40' },
      { value: 'v60', label: 'V60' },
      { value: 'v90', label: 'V90' },
      { value: 's60', label: 'S60' },
      { value: 's90', label: 'S90' },
      { value: 'xc40', label: 'XC40' },
      { value: 'xc60', label: 'XC60' },
      { value: 'xc90', label: 'XC90' },
    ]
  },
  {
    value: 'jaguar',
    label: 'Jaguar',
    models: [
      { value: 'xe', label: 'XE' },
      { value: 'xf', label: 'XF' },
      { value: 'xj', label: 'XJ' },
      { value: 'e-pace', label: 'E-PACE' },
      { value: 'f-pace', label: 'F-PACE' },
      { value: 'i-pace', label: 'I-PACE' },
    ]
  },
  {
    value: 'land-rover',
    label: 'Land Rover',
    models: [
      { value: 'defender', label: 'Defender' },
      { value: 'discovery', label: 'Discovery' },
      { value: 'discovery-sport', label: 'Discovery Sport' },
      { value: 'range-rover', label: 'Range Rover' },
      { value: 'range-rover-sport', label: 'Range Rover Sport' },
      { value: 'range-rover-evoque', label: 'Range Rover Evoque' },
      { value: 'range-rover-velar', label: 'Range Rover Velar' },
    ]
  },
  {
    value: 'tesla',
    label: 'Tesla',
    models: [
      { value: 'model-3', label: 'Model 3' },
      { value: 'model-s', label: 'Model S' },
      { value: 'model-x', label: 'Model X' },
      { value: 'model-y', label: 'Model Y' },
    ]
  },
  {
    value: 'fiat',
    label: 'Fiat',
    models: [
      { value: '500', label: '500' },
      { value: 'panda', label: 'Panda' },
      { value: 'tipo', label: 'Tipo' },
      { value: '500x', label: '500X' },
      { value: '500l', label: '500L' },
    ]
  },
  {
    value: 'seat',
    label: 'SEAT',
    models: [
      { value: 'ibiza', label: 'Ibiza' },
      { value: 'leon', label: 'Leon' },
      { value: 'arona', label: 'Arona' },
      { value: 'ateca', label: 'Ateca' },
      { value: 'tarraco', label: 'Tarraco' },
    ]
  },
  {
    value: 'jeep',
    label: 'Jeep',
    models: [
      { value: 'renegade', label: 'Renegade' },
      { value: 'compass', label: 'Compass' },
      { value: 'cherokee', label: 'Cherokee' },
      { value: 'grand-cherokee', label: 'Grand Cherokee' },
      { value: 'wrangler', label: 'Wrangler' },
    ]
  },
];

// Funcție helper pentru a găsi modelele unei mărci
export const getModelsForBrand = (brandValue: string): CarModel[] => {
  const brand = carBrands.find(b => b.value === brandValue);
  return brand ? brand.models : [];
};

// Funcție helper pentru a găsi label-ul unei mărci
export const getBrandLabel = (brandValue: string): string => {
  const brand = carBrands.find(b => b.value === brandValue);
  return brand ? brand.label : brandValue;
};

// Funcție helper pentru a găsi label-ul unui model
export const getModelLabel = (brandValue: string, modelValue: string): string => {
  const models = getModelsForBrand(brandValue);
  const model = models.find(m => m.value === modelValue);
  return model ? model.label : modelValue;
};
