import { motion } from 'motion/react';
import { Navigation, Baby, ShieldCheck, Wrench } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function AdditionalServices() {
  const { language } = useLanguage();

  const services = [
    {
      icon: Navigation,
      title: {
        ro: 'GPS Navigator',
        ru: 'GPS Навигатор',
        en: 'GPS Navigator'
      },
      description: {
        ro: 'Vă oferim un GPS pentru orientarea mai ușoară pe drumurile din Moldova, economisind timp și evitând confuziile',
        ru: 'Мы предлагаем GPS для более легкой ориентации на дорогах Молдовы, экономя время и избегая путаницы',
        en: 'We offer GPS for easier navigation on Moldova\'s roads, saving time and avoiding confusion'
      }
    },
    {
      icon: Baby,
      title: {
        ro: 'Scăunel pentru Copii',
        ru: 'Детское Кресло',
        en: 'Child Seat'
      },
      description: {
        ro: 'La solicitare, oferim scăunel pentru copil pentru călătorie cât mai confortabilă, cu tarif de €45',
        ru: 'По запросу мы предоставляем детское кресло для максимально комфортного путешествия, по тарифу €45',
        en: 'Upon request, we provide a child seat for the most comfortable journey, at a rate of €45'
      }
    },
    {
      icon: ShieldCheck,
      title: {
        ro: 'Asigurare Completă',
        ru: 'Полное Страхование',
        en: 'Full Insurance'
      },
      description: {
        ro: 'Avem mai multe tipuri de asigurare, puteți să o alegeți pe cea mai potrivită pentru dvs. Acestea pot include asigurări pentru daunele cauzate vehiculului, furt sau accident, ceea ce îți va oferi protecție financiară în caz de neprevăzută',
        ru: 'У нас есть несколько типов страхования, вы можете выбрать наиболее подходящий для вас. Они могут включать страхование от ущерба транспортному средству, кражи или аварии, что обеспечит вам финансовую защиту в случае непредвиденных обстоятельств',
        en: 'We have several types of insurance, you can choose the most suitable for you. These may include insurance for vehicle damage, theft or accident, which will provide you with financial protection in case of unforeseen events'
      }
    },
    {
      icon: Wrench,
      title: {
        ro: 'Asistență Rutieră 24/7',
        ru: 'Помощь на Дороге 24/7',
        en: '24/7 Roadside Assistance'
      },
      description: {
        ro: 'Vă oferim suport în situații de urgență, precum pana de cauciuc sau probleme tehnice, asigurându-ți o experiență fără stres',
        ru: 'Мы предлагаем поддержку в чрезвычайных ситуациях, таких как прокол шины или технические проблемы, обеспечивая вам беззаботный опыт',
        en: 'We provide support in emergency situations, such as flat tire or technical problems, ensuring you a stress-free experience'
      }
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gray-50">
      <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-bold text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] leading-[1.2] text-[#222] mb-4">
            {language === 'ro' ? 'Servicii Suplimentare' : language === 'ru' ? 'Дополнительные Услуги' : 'Additional Services'}
          </h2>
          <p className="text-[15px] md:text-[16px] lg:text-[17px] text-[#666] max-w-2xl mx-auto">
            {language === 'ro' 
              ? 'Facem fiecare călătorie mai confortabilă și mai sigură cu serviciile noastre suplimentare' 
              : language === 'ru' 
              ? 'Делаем каждое путешествие более комфортным и безопасным с нашими дополнительными услугами' 
              : 'We make every journey more comfortable and safe with our additional services'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-[#FE5001] rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-[18px] lg:text-[20px] text-[#222] mb-3">
                  {service.title[language]}
                </h3>
                <p className="text-[14px] lg:text-[15px] text-[#666] leading-relaxed">
                  {service.description[language]}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}