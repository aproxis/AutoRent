import { motion } from 'motion/react';
import { Link } from 'react-router';
import { useState } from 'react';
import { Button } from './ui/button';
import { useLanguage } from '../contexts/LanguageContext';

export function FAQSection() {
  const { language } = useLanguage();
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  // All FAQ Data in one simple array
  const allFAQs = [
    {
      q: { 
        ro: 'Cum pot rezerva un automobil în chirie în Chișinău / Moldova?', 
        ru: 'Как я могу забронировать автомобиль в аренду в Кишиневе / Молдове?', 
        en: 'How can I book a rental car in Chisinau / Moldova?' 
      },
      a: { 
        ro: 'Pentru a rezerva o mașină în chirie în Chișinău, Moldova, puteți utiliza site-ul nostru de închirieri auto online, sau contactați agenții de închiriere telefonic sau prin email, sau completați formularele de rezervare de pe site.', 
        ru: 'Чтобы забронировать автомобиль в аренду в Кишиневе, Молдова, вы можете использовать наш сайт онлайн-аренды автомобилей, связаться с агентами по аренде по телефону или электронной почте, или заполнить формы бронирования на сайте.', 
        en: 'To book a rental car in Chisinau, Moldova, you can use our online car rental website, contact rental agents by phone or email, or fill out the booking forms on the site.' 
      }
    },
    {
      q: { 
        ro: 'Care este termenul minim de chirie?', 
        ru: 'Каков минимальный срок аренды?', 
        en: 'What is the minimum rental period?' 
      },
      a: { 
        ro: '3 zile', 
        ru: '3 дня', 
        en: '3 days' 
      }
    },
    {
      q: { 
        ro: 'Care este prețul minim de chirie?', 
        ru: 'Какова минимальная цена аренды?', 
        en: 'What is the minimum rental price?' 
      },
      a: { 
        ro: 'Prețul minim pentru închirierea unei mașini în Chișinău poate varia, dar este de la aproximativ 15 euro pe zi', 
        ru: 'Минимальная цена аренды автомобиля в Кишиневе может варьироваться, но начинается примерно от 15 евро в день', 
        en: 'The minimum price for renting a car in Chisinau may vary, but starts from approximately 15 euros per day' 
      }
    },
    {
      q: { 
        ro: 'Există reduceri sau oferte speciale pentru rezervări pe termen lung?', 
        ru: 'Есть ли скидки или специальные предложения для долгосрочных бронирований?', 
        en: 'Are there discounts or special offers for long-term bookings?' 
      },
      a: { 
        ro: 'Da, mai multe zile, preț mai mic', 
        ru: 'Да, чем больше дней, тем ниже цена', 
        en: 'Yes, more days, lower price' 
      }
    },
    {
      q: { 
        ro: 'Mașina pe care o închiriez poate fi livrată la aeroport?', 
        ru: 'Можно ли доставить арендованный автомобиль в аэропорт?', 
        en: 'Can the car I rent be delivered to the airport?' 
      },
      a: { 
        ro: 'Da, la solicitare, livrăm automobilul în raza orașului, chiar și la aeroport', 
        ru: 'Да, по запросу мы доставляем автомобиль в пределах города, в том числе в аэропорт', 
        en: 'Yes, upon request, we deliver the car within the city area, even to the airport' 
      }
    },
    {
      q: { 
        ro: 'Pot călători în afara Republicii Moldova cu un automobil închiriat de la Rent AutoPark?', 
        ru: 'Могу ли я путешествовать за пределами Молдовы на арендованном автомобиле от Rent AutoPark?', 
        en: 'Can I travel outside Moldova with a car rented from Rent AutoPark?' 
      },
      a: { 
        ro: 'Da, detaliile se stabilesc împreună cu noi', 
        ru: 'Да, детали согласовываются с нами', 
        en: 'Yes, details are arranged together with us' 
      }
    },
    {
      q: { 
        ro: 'Pot primi automobilul la locația dorită?', 
        ru: 'Могу ли я получить автомобиль в желаемом месте?', 
        en: 'Can I receive the car at my desired location?' 
      },
      a: { 
        ro: 'La solicitare, livrăm automobilul în raza orașului. Avem și livrare extra. Dacă zborul dvs. se reține sau aveți un zbor de noapte, contra cost vă putem livra mașina solicitată', 
        ru: 'По запросу мы доставляем автомобиль в пределах города. У нас также есть дополнительная доставка. Если ваш рейс задерживается или у вас ночной рейс, мы можем доставить запрошенный автомобиль за дополнительную плату', 
        en: 'Upon request, we deliver the car within the city area. We also have extra delivery service. If your flight is delayed or you have a night flight, we can deliver the requested car for an additional fee' 
      }
    },
    {
      q: { 
        ro: 'Transfer la și de la aeroport?', 
        ru: 'Трансфер в аэропорт и из аэропорта?', 
        en: 'Transfer to and from the airport?' 
      },
      a: { 
        ro: 'Vă livrăm automobilul pentru chirie direct la aeroport, sau vă organizăm un transfer către oficiul nostru. Puteți preda automobilul chiar la aeroport înainte de zborul dvs sau vă organizăm transfer către aeroport.', 
        ru: 'Мы доставляем арендованный автомобиль прямо в аэропорт, или организуем для вас трансфер в наш офис. Вы можете вернуть автомобиль прямо в аэропорту перед вылетом или мы организуем для вас трансфер в аэропорт.', 
        en: 'We deliver the rental car directly to the airport, or we arrange a transfer to our office. You can return the car right at the airport before your flight or we will arrange a transfer to the airport for you.' 
      }
    },
    {
      q: { 
        ro: 'Care sunt condițiile obligatorii pentru a închiria un automobil de la Rent AutoPark?', 
        ru: 'Каковы обязательные условия для аренды автомобиля в Rent AutoPark?', 
        en: 'What are the mandatory conditions to rent a car from Rent AutoPark?' 
      },
      a: { 
        ro: (
          <>
            Autoturismele oferite de Rentautopark.md nu pot fi închiriate de șoferi începători. Permisul de conducere al persoanei care închiriază mașina trebuie să fie valabil. Detalii în secțiunea{' '}
            <Link to="/terms" className="text-[#FE5001] hover:text-[#E54801] font-semibold underline">
              Termeni și Condiții
            </Link>
          </>
        ),
        ru: (
          <>
            Автомобили, предлагаемые Rentautopark.md, не могут быть арендованы водителями-новичками. Водительские права лица, арендующего автомобиль, должны быть действительными. Подробности в разделе{' '}
            <Link to="/terms" className="text-[#FE5001] hover:text-[#E54801] font-semibold underline">
              Условия и положения
            </Link>
          </>
        ),
        en: (
          <>
            The cars offered by Rentautopark.md cannot be rented by novice drivers. The driver's license of the person renting the car must be valid. Details in the{' '}
            <Link to="/terms" className="text-[#FE5001] hover:text-[#E54801] font-semibold underline">
              Terms and Conditions
            </Link>
            {' '}section
          </>
        )
      }
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-bold text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] leading-[1.2] text-[#222]">
            {language === 'ro' ? 'Întrebări Frecvente' : language === 'ru' ? 'Частые Вопросы' : 'Frequently Asked Questions'}
          </h2>
        </motion.div>

        {/* Simple FAQ Accordion */}
        <div className="max-w-4xl mx-auto space-y-3">
          {allFAQs.map((faq, i) => {
            const isOpen = openFAQ === `faq-${i}`;
            return (
              <motion.div
                key={`faq-${i}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="border border-gray-200 rounded-lg overflow-hidden bg-white"
              >
                <button
                  onClick={() => setOpenFAQ(isOpen ? null : `faq-${i}`)}
                  className="w-full flex items-center justify-between p-5 md:p-6 hover:bg-gray-50 transition-colors text-left"
                >
                  <span className="font-semibold text-[15px] md:text-[16px] lg:text-[17px] text-[#222] pr-4">
                    {faq.q[language]}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 bg-[#FE5001] rounded flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                    <span className="text-white text-[20px] font-light leading-none">+</span>
                  </div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-5 md:px-6 pb-5 md:pb-6 bg-white">
                    <p className="text-[14px] md:text-[15px] lg:text-[16px] text-[#666] leading-relaxed">
                      {faq.a[language]}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12 md:mt-16">
          <Link to="/contact">
            <Button className="bg-[#FE5001] hover:bg-[#E54801] text-white h-[48px] md:h-[52px] px-10 md:px-12 text-[15px] md:text-[16px] font-semibold">
              {language === 'ro' ? 'Mai multe întrebări?' : language === 'ru' ? 'Больше вопросов?' : 'More questions?'}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}