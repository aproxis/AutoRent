import { motion } from 'motion/react';
import { Shield, Lock, Eye, Database, Cookie, FileText, Users, Globe, Clock, Baby, Mail, Link as LinkIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function PrivacyPage() {
  const { language } = useLanguage();

  const content = {
    ro: {
      title: 'Politica de Confidențialitate',
      subtitle: 'Protecția datelor dumneavoastră personale este o prioritate pentru Rent AutoPark',
      lastUpdated: 'Ultima actualizare: Ianuarie 2026',
      
      section1: {
        title: 'Ce Informații Colectăm',
        description: 'Putem colecta următoarele informații:',
        items: [
          {
            title: 'Date de Identificare',
            description: 'Nume, prenume, CNP, seria și numărul actului de identitate sau permis de conducere.'
          },
          {
            title: 'Date de Contact',
            description: 'Adresă de e-mail, număr de telefon, adresă de domiciliu/reședință.'
          },
          {
            title: 'Date privind Rezervările',
            description: 'Datele rezervării, locul livrării și returnării, tipul vehiculului, durata închirierii.'
          },
          {
            title: 'Date de Plată',
            description: 'Informații necesare pentru procesarea plății (date parțiale ale cardului bancar, metoda de plată).'
          },
          {
            title: 'Date de Navigare',
            description: 'Adresa IP, tipul de dispozitiv, browser-ul, paginile vizitate, locație aproximativă.'
          }
        ]
      },
      
      section2: {
        title: 'Baza Legală pentru Prelucrarea Datelor',
        items: [
          {
            title: 'Executarea Contractului',
            description: 'Prelucrăm datele dumneavoastră pentru a executa contractul de închiriere auto și pentru a furniza serviciile solicitate.'
          },
          {
            title: 'Obligații Legale',
            description: 'Prelucrăm datele pentru a respecta obligațiile legale în domeniul fiscal, contabil și al asigurărilor.'
          },
          {
            title: 'Consimțământul Dumneavoastră',
            description: 'Pentru anumite activități de marketing și comunicare, vom solicita consimțământul dumneavoastră explicit.'
          },
          {
            title: 'Interese Legitime',
            description: 'Prelucrăm datele pentru îmbunătățirea serviciilor, prevenirea fraudelor și asigurarea securității.'
          }
        ]
      },
      
      section3: {
        title: 'Cum Folosim Aceste Date',
        items: [
          'Procesarea rezervărilor și livrarea serviciilor solicitate',
          'Comunicarea cu clienții privind rezervările, modificările sau ofertele',
          'Îmbunătățirea serviciilor și experienței de utilizare a site-ului',
          'Respectarea obligațiilor legale și fiscale',
          'Prevenirea fraudelor și asigurarea securității tranzacțiilor',
          'Trimiterea de oferte și promoții (doar cu consimțământul dumneavoastră)'
        ]
      },
      
      section4: {
        title: 'Cum Protejăm Datele',
        description: 'Implementăm măsuri tehnice și organizatorice adecvate pentru a proteja datele personale împotriva accesului neautorizat, pierderii, divulgării sau modificării, inclusiv:',
        items: [
          'Criptare SSL/TLS pentru toate transmisiile de date sensibile',
          'Stocare securizată a datelor pe servere protejate cu firewall',
          'Acces limitat doar personalului autorizat cu autentificare în doi factori',
          'Monitorizarea constantă a activităților de securitate și detectarea anomaliilor',
          'Backup-uri regulate și planuri de recuperare în caz de dezastru',
          'Audituri de securitate periodice și testare de penetrare'
        ]
      },
      
      section5: {
        title: 'Partajarea Datelor cu Terți',
        description: 'Rent AutoPark poate partaja datele dumneavoastră personale cu următoarele categorii de terți:',
        items: [
          {
            title: 'Companii de Asigurări',
            description: 'Pentru procesarea cererilor de asigurare și evaluarea riscurilor (RCA, Casco).'
          },
          {
            title: 'Procesatori de Plăți',
            description: 'Pentru procesarea plăților cu cardul bancar (PayPal, Stripe, procesatori bancari locali).'
          },
          {
            title: 'Autorități Publice',
            description: 'Când este cerut de lege (poliție, FISC, instanțe judecătorești).'
          },
          {
            title: 'Furnizori de Servicii IT',
            description: 'Pentru mentenanța site-ului, hosting și servicii cloud (cu contracte de confidențialitate).'
          },
          {
            title: 'Parteneri de Marketing',
            description: 'Doar cu consimțământul dumneavoastră explicit pentru campanii promoționale.'
          }
        ]
      },
      
      section6: {
        title: 'Transferuri Internaționale de Date',
        description: 'Datele dumneavoastră sunt stocate și procesate în principal pe teritoriul Republicii Moldova. În anumite cazuri, datele pot fi transferate în Uniunea Europeană sau în țări care asigură un nivel adecvat de protecție a datelor, conform standardelor europene GDPR. Orice transfer internațional este efectuat cu garanții adecvate (clauze contractuale standard).'
      },
      
      section7: {
        title: 'Perioada de Păstrare a Datelor',
        items: [
          {
            title: 'Date de Contract și Facturare',
            description: 'Păstrate 5 ani conform legislației fiscale și contabile a Republicii Moldova.'
          },
          {
            title: 'Date de Rezervare',
            description: 'Păstrate 3 ani după finalizarea închirierii pentru rezolvarea eventualelor dispute.'
          },
          {
            title: 'Date de Navigare și Cookie-uri',
            description: 'Păstrate maximum 12 luni, apoi șterse sau anonimizate automat.'
          },
          {
            title: 'Date de Marketing',
            description: 'Păstrate până la retragerea consimțământului sau maximum 2 ani de inactivitate.'
          },
          {
            title: 'Înregistrări Video (CCTV)',
            description: 'Păstrate maximum 30 zile, cu excepția cazurilor de investigații în curs.'
          }
        ]
      },
      
      section8: {
        title: 'Drepturile Dumneavoastră',
        description: 'Conform Legii nr. 133/2011 privind protecția datelor cu caracter personal, aveți următoarele drepturi:',
        items: [
          {
            title: 'Dreptul de Acces',
            description: 'Puteți solicita o copie a datelor personale pe care le deținem despre dumneavoastră.'
          },
          {
            title: 'Dreptul de Rectificare',
            description: 'Puteți cere corectarea datelor incorecte sau incomplete.'
          },
          {
            title: 'Dreptul de Ștergere ("Dreptul de a fi uitat")',
            description: 'Puteți solicita ștergerea datelor în anumite condiții (nu există obligații legale de păstrare).'
          },
          {
            title: 'Dreptul de Opoziție',
            description: 'Vă puteți opune prelucrării datelor pentru marketing direct sau profilare.'
          },
          {
            title: 'Dreptul la Portabilitatea Datelor',
            description: 'Puteți primi datele într-un format structurat pentru transfer către alt operator.'
          },
          {
            title: 'Dreptul de Restricționare',
            description: 'Puteți solicita limitarea prelucrării în anumite circumstanțe.'
          },
          {
            title: 'Dreptul de a Depune Plângere',
            description: 'Aveți dreptul de a depune o plângere la Centrul Național pentru Protecția Datelor cu Caracter Personal.'
          }
        ]
      },
      
      section9: {
        title: 'Procedura de Exercitare a Drepturilor',
        description: 'Pentru a vă exercita drepturile, vă rugăm să:',
        items: [
          'Trimiteți o cerere scrisă la adresa de email: info@rentautopark.md',
          'Includeți o copie a actului de identitate pentru verificarea identității',
          'Specificați clar ce drept doriți să exercitați și motivația (dacă este cazul)',
          'Veți primi un răspuns în termen de maximum 30 zile calendaristice',
          'Serviciul de exercitare a drepturilor este gratuit (excepții: cereri manifestă nefondate sau excesive)'
        ]
      },
      
      section10: {
        title: 'Protecția Datelor Minorilor',
        description: 'Serviciile Rent AutoPark sunt destinate exclusiv persoanelor cu vârsta de minimum 21 de ani. Nu colectăm în mod deliberat date personale de la minori. Dacă descoperiți că un minor a furnizat date personale, vă rugăm să ne contactați imediat la info@rentautopark.md pentru ștergerea acestora.'
      },
      
      section11: {
        title: 'Cookie-uri și Tehnologii Similare',
        description: 'Site-ul nostru utilizează cookie-uri pentru a îmbunătăți funcționalitatea și experiența de navigare. Tipuri de cookie-uri utilizate:',
        items: [
          {
            title: 'Cookie-uri Esențiale',
            description: 'Necesare pentru funcționarea site-ului (autentificare, coș de rezervare). Nu pot fi dezactivate.'
          },
          {
            title: 'Cookie-uri de Performanță',
            description: 'Colectează informații anonime despre modul de utilizare a site-ului (Google Analytics).'
          },
          {
            title: 'Cookie-uri de Funcționalitate',
            description: 'Memorează preferințele dumneavoastră (limba, locația, filtrele aplicate).'
          },
          {
            title: 'Cookie-uri de Marketing',
            description: 'Utilizate pentru afișarea de reclame relevante (Facebook Pixel, Google Ads). Necesită consimțământ.'
          }
        ],
        management: 'Puteți gestiona preferințele cookie-urilor prin setările browserului dumneavoastră sau prin panoul nostru de consimțământ disponibil pe site.'
      },
      
      section12: {
        title: 'Link-uri către Site-uri Terțe',
        description: 'Site-ul nostru poate conține link-uri către site-uri web ale partenerilor sau furnizorilor terți. Rent AutoPark nu este responsabil pentru politicile de confidențialitate ale acestor site-uri externe. Vă recomandăm să citiți politicile de confidențialitate ale fiecărui site pe care îl vizitați.'
      },
      
      section13: {
        title: 'Modificări ale Politicii de Confidențialitate',
        description: 'Ne rezervăm dreptul de a actualiza această politică pentru a reflecta schimbările legislative sau ale practicilor noastre de afaceri. Orice modificare majoră va fi comunicată prin email sau notificare vizibilă pe site cu minimum 30 de zile înainte de intrarea în vigoare. Ultima actualizare este menționată în partea de sus a acestei pagini.'
      },
      
      contact: {
        title: 'Ofițer Protecția Datelor (DPO)',
        description: 'Pentru orice întrebări legate de protecția datelor personale:',
        items: [
          'Email: info@rentautopark.md',
          'Telefon: +373 68001155',
          'Adresă: Rent AutoPark, Chișinău, Moldova',
          'Program: Luni-Vineri, 09:00 - 18:00'
        ]
      }
    },
    
    ru: {
      title: 'Политика Конфиденциальности',
      subtitle: 'Защита ваших персональных данных является приоритетом для Rent AutoPark',
      lastUpdated: 'Последнее обновление: Январь 2026',
      
      section1: {
        title: 'Какую Информацию Мы Собираем',
        description: 'Мы можем собирать следующую информацию:',
        items: [
          {
            title: 'Идентификационные Данные',
            description: 'Имя, фамилия, персональный код, серия и номер удостоверения личности или водительских прав.'
          },
          {
            title: 'Контактные Данные',
            description: 'Адрес электронной почты, номер телефона, адрес проживания/регистрации.'
          },
          {
            title: 'Данные о Бронированиях',
            description: 'Данные бронирования, место доставки и возврата, тип транспортного средства, продолжительность аренды.'
          },
          {
            title: 'Платежные Данные',
            description: 'Информация, необходимая для обработки платежа (частичные данные банковской карты, способ оплаты).'
          },
          {
            title: 'Данные о Навигации',
            description: 'IP-адрес, тип устройства, браузер, посещенные страницы, приблизительное местоположение.'
          }
        ]
      },
      
      section2: {
        title: 'Правовая Основа для Обработки Данных',
        items: [
          {
            title: 'Исполнение Договора',
            description: 'Мы обрабатываем ваши данные для исполнения договора аренды автомобиля и предоставления запрашиваемых услуг.'
          },
          {
            title: 'Юридические Обязательства',
            description: 'Мы обрабатываем данные для соблюдения юридических обязательств в области налогообложения, бухгалтерского учета и страхования.'
          },
          {
            title: 'Ваше Согласие',
            description: 'Для определенных маркетинговых и коммуникационных активностей мы запросим ваше явное согласие.'
          },
          {
            title: 'Законные Интересы',
            description: 'Мы обрабатываем данные для улучшения услуг, предотвращения мошенничества и обеспечения безопасности.'
          }
        ]
      },
      
      section3: {
        title: 'Как Мы Используем Эти Данные',
        items: [
          'Обработка бронирований и предоставление запрашиваемых услуг',
          'Общение с клиентами по поводу бронирований, изменений или предложений',
          'Улучшение услуг и пользовательского опыта на сайте',
          'Соблюдение юридических и налоговых обязательств',
          'Предотвращение мошенничества и обеспечение безопасности транзакций',
          'Отправка предложений и акций (только с вашего согласия)'
        ]
      },
      
      section4: {
        title: 'Как Мы Защищаем Данные',
        description: 'Мы внедряем соответствующие технические и организационные меры для защиты персональных данных от несанкционированного доступа, потери, раскрытия или изменения, включая:',
        items: [
          'Шифрование SSL/TLS для всех передач конфиденциальных данных',
          'Безопасное хранение данных на серверах, защищенных брандмауэром',
          'Ограниченный доступ только для уполномоченного персонала с двухфакторной аутентификацией',
          'Постоянный мониторинг деятельности по безопасности и обнаружение аномалий',
          'Регулярное резервное копирование и планы восстановления после сбоев',
          'Периодические аудиты безопасности и тестирование на проникновение'
        ]
      },
      
      section5: {
        title: 'Обмен Данными с Третьими Лицами',
        description: 'Rent AutoPark может делиться вашими персональными данными со следующими категориями третьих лиц:',
        items: [
          {
            title: 'Страховые Компании',
            description: 'Для обработки страховых требований и оценки рисков (ГО, Каско).'
          },
          {
            title: 'Платежные Процессоры',
            description: 'Для обработки платежей банковскими картами (PayPal, Stripe, местные банковские процессоры).'
          },
          {
            title: 'Государственные Органы',
            description: 'Когда это требуется по закону (полиция, налоговая, судебные инстанции).'
          },
          {
            title: 'Поставщики IT-услуг',
            description: 'Для обслуживания сайта, хостинга и облачных сервисов (с договорами конфиденциальности).'
          },
          {
            title: 'Маркетинговые Партнеры',
            description: 'Только с вашего явного согласия для рекламных кампаний.'
          }
        ]
      },
      
      section6: {
        title: 'Международные Передачи Данных',
        description: 'Ваши данные хранятся и обрабатываются в основном на территории Республики Молдова. В некоторых случаях данные могут передаваться в Европейский Союз или в страны, обеспечивающие адекватный уровень защиты данных согласно европейским стандартам GDPR. Любая международная передача осуществляется с соответствующими гарантиями (стандартные договорные оговорки).'
      },
      
      section7: {
        title: 'Период Хранения Данных',
        items: [
          {
            title: 'Договорные и Счетные Данные',
            description: 'Хранятся 5 лет согласно налоговому и бухгалтерскому законодательству Республики Молдова.'
          },
          {
            title: 'Данные о Бронировании',
            description: 'Хранятся 3 года после завершения аренды для разрешения возможных споров.'
          },
          {
            title: 'Данные Навигации и Cookie',
            description: 'Хранятся максимум 12 месяцев, затем автоматически удаляются или анонимизируются.'
          },
          {
            title: 'Маркетинговые Данные',
            description: 'Хранятся до отзыва согласия или максимум 2 года бездействия.'
          },
          {
            title: 'Видеозаписи (CCTV)',
            description: 'Хранятся максимум 30 дней, за исключением случаев текущих расследований.'
          }
        ]
      },
      
      section8: {
        title: 'Ваши Права',
        description: 'В соответствии с Законом № 133/2011 о защите персональных данных, вы имеете следующие права:',
        items: [
          {
            title: 'Право на Доступ',
            description: 'Вы можете запросить копию персональных данных, которые мы храним о вас.'
          },
          {
            title: 'Право на Исправление',
            description: 'Вы можете запросить исправление неточных или неполных данных.'
          },
          {
            title: 'Право на Удаление ("Право быть забытым")',
            description: 'Вы можете запросить удаление данных при определенных условиях (нет юридических обязательств по хранению).'
          },
          {
            title: 'Право на Возражение',
            description: 'Вы можете возразить против обработки данных для прямого маркетинга или профилирования.'
          },
          {
            title: 'Право на Переносимость Данных',
            description: 'Вы можете получить данные в структурированном формате для передачи другому оператору.'
          },
          {
            title: 'Право на Ограничение',
            description: 'Вы можете запросить ограничение обработки при определенных обстоятельствах.'
          },
          {
            title: 'Право на Подачу Жалобы',
            description: 'Вы имеете право подать жалобу в Национальный центр по защите персональных данных.'
          }
        ]
      },
      
      section9: {
        title: 'Процедура Осуществления Прав',
        description: 'Чтобы воспользоваться своими правами, просим вас:',
        items: [
          'Отправить письменный запрос на адрес электронной почты: info@rentautopark.md',
          'Приложить копию удостоверения личности для проверки личности',
          'Четко указать, какое право вы хотите осуществить и мотивацию (если применимо)',
          'Вы получите ответ в течение максимум 30 календарных дней',
          'Услуга осуществления прав бесплатна (исключения: явно необоснованные или чрезмерные запросы)'
        ]
      },
      
      section10: {
        title: 'Защита Данных Несовершеннолетних',
        description: 'Услуги Rent AutoPark предназначены исключительно для лиц в возрасте от 21 года. Мы сознательно не собираем персональные данные несовершеннолетних. Если вы обнаружите, что несовершеннолетний предоставил персональные данные, просим немедленно связаться с нами по адресу info@rentautopark.md для их удаления.'
      },
      
      section11: {
        title: 'Cookie и Аналогичные Технологии',
        description: 'Наш сайт использует файлы cookie для улучшения функциональности и опыта навигации. Типы используемых cookie:',
        items: [
          {
            title: 'Необходимые Cookie',
            description: 'Необходимы для работы сайта (аутентификация, корзина бронирования). Не могут быть отключены.'
          },
          {
            title: 'Cookie Производительности',
            description: 'Собирают анонимную информацию об использовании сайта (Google Analytics).'
          },
          {
            title: 'Функциональные Cookie',
            description: 'Запоминают ваши предпочтения (язык, местоположение, примененные фильтры).'
          },
          {
            title: 'Маркетинговые Cookie',
            description: 'Используются для показа релевантной рекламы (Facebook Pixel, Google Ads). Требуют согласия.'
          }
        ],
        management: 'Вы можете управлять предпочтениями cookie через настройки вашего браузера или через нашу панель согласия, доступную на сайте.'
      },
      
      section12: {
        title: 'Ссылки на Сторонние Сайты',
        description: 'Наш сайт может содержать ссылки на сайты партнеров или сторонних поставщиков. Rent AutoPark не несет ответственности за политику конфиденциальности этих внешних сайтов. Рекомендуем ознакомиться с политикой конфиденциальности каждого посещаемого вами сайта.'
      },
      
      section13: {
        title: 'Изменения в Политике Конфиденциальности',
        description: 'Мы оставляем за собой право обновлять эту политику для отражения законодательных изменений или наших деловых практик. Любые существенные изменения будут сообщены по электронной почте или через видимое уведомление на сайте минимум за 30 дней до вступления в силу. Дата последнего обновления указана вверху этой страницы.'
      },
      
      contact: {
        title: 'Ответственный за Защиту Данных (DPO)',
        description: 'По любым вопросам, касающимся защиты персональных данных:',
        items: [
          'Email: info@rentautopark.md',
          'Телефон: +373 68001155',
          'Адрес: Rent AutoPark, Кишинев, Молдова',
          'Режим работы: Понедельник-Пятница, 09:00 - 18:00'
        ]
      }
    },
    
    en: {
      title: 'Privacy Policy',
      subtitle: 'Protecting your personal data is a priority for Rent AutoPark',
      lastUpdated: 'Last updated: January 2026',
      
      section1: {
        title: 'What Information We Collect',
        description: 'We may collect the following information:',
        items: [
          {
            title: 'Identification Data',
            description: 'First name, last name, personal code, series and number of identity document or driver\'s license.'
          },
          {
            title: 'Contact Data',
            description: 'Email address, phone number, home/residence address.'
          },
          {
            title: 'Booking Data',
            description: 'Booking dates, delivery and return location, vehicle type, rental duration.'
          },
          {
            title: 'Payment Data',
            description: 'Information necessary for payment processing (partial bank card data, payment method).'
          },
          {
            title: 'Navigation Data',
            description: 'IP address, device type, browser, pages visited, approximate location.'
          }
        ]
      },
      
      section2: {
        title: 'Legal Basis for Data Processing',
        items: [
          {
            title: 'Contract Performance',
            description: 'We process your data to execute the car rental contract and provide the requested services.'
          },
          {
            title: 'Legal Obligations',
            description: 'We process data to comply with legal obligations in tax, accounting, and insurance matters.'
          },
          {
            title: 'Your Consent',
            description: 'For certain marketing and communication activities, we will request your explicit consent.'
          },
          {
            title: 'Legitimate Interests',
            description: 'We process data to improve services, prevent fraud, and ensure security.'
          }
        ]
      },
      
      section3: {
        title: 'How We Use This Data',
        items: [
          'Processing bookings and delivering requested services',
          'Communicating with customers regarding bookings, changes, or offers',
          'Improving services and user experience on the site',
          'Complying with legal and tax obligations',
          'Preventing fraud and ensuring transaction security',
          'Sending offers and promotions (only with your consent)'
        ]
      },
      
      section4: {
        title: 'How We Protect Data',
        description: 'We implement appropriate technical and organizational measures to protect personal data against unauthorized access, loss, disclosure, or modification, including:',
        items: [
          'SSL/TLS encryption for all sensitive data transmissions',
          'Secure data storage on firewall-protected servers',
          'Limited access to authorized personnel only with two-factor authentication',
          'Constant monitoring of security activities and anomaly detection',
          'Regular backups and disaster recovery plans',
          'Periodic security audits and penetration testing'
        ]
      },
      
      section5: {
        title: 'Data Sharing with Third Parties',
        description: 'Rent AutoPark may share your personal data with the following categories of third parties:',
        items: [
          {
            title: 'Insurance Companies',
            description: 'For processing insurance claims and risk assessment (TPL, Comprehensive).'
          },
          {
            title: 'Payment Processors',
            description: 'For processing bank card payments (PayPal, Stripe, local bank processors).'
          },
          {
            title: 'Public Authorities',
            description: 'When required by law (police, tax authorities, courts).'
          },
          {
            title: 'IT Service Providers',
            description: 'For website maintenance, hosting, and cloud services (with confidentiality agreements).'
          },
          {
            title: 'Marketing Partners',
            description: 'Only with your explicit consent for promotional campaigns.'
          }
        ]
      },
      
      section6: {
        title: 'International Data Transfers',
        description: 'Your data is primarily stored and processed in the Republic of Moldova. In certain cases, data may be transferred to the European Union or countries that ensure an adequate level of data protection according to European GDPR standards. Any international transfer is carried out with appropriate safeguards (standard contractual clauses).'
      },
      
      section7: {
        title: 'Data Retention Period',
        items: [
          {
            title: 'Contract and Billing Data',
            description: 'Retained for 5 years according to tax and accounting legislation of the Republic of Moldova.'
          },
          {
            title: 'Booking Data',
            description: 'Retained for 3 years after rental completion for resolving potential disputes.'
          },
          {
            title: 'Navigation Data and Cookies',
            description: 'Retained for a maximum of 12 months, then automatically deleted or anonymized.'
          },
          {
            title: 'Marketing Data',
            description: 'Retained until consent withdrawal or maximum 2 years of inactivity.'
          },
          {
            title: 'Video Recordings (CCTV)',
            description: 'Retained for a maximum of 30 days, except in cases of ongoing investigations.'
          }
        ]
      },
      
      section8: {
        title: 'Your Rights',
        description: 'In accordance with Law No. 133/2011 on the protection of personal data, you have the following rights:',
        items: [
          {
            title: 'Right of Access',
            description: 'You can request a copy of the personal data we hold about you.'
          },
          {
            title: 'Right to Rectification',
            description: 'You can request correction of inaccurate or incomplete data.'
          },
          {
            title: 'Right to Erasure ("Right to be forgotten")',
            description: 'You can request deletion of data under certain conditions (no legal retention obligations).'
          },
          {
            title: 'Right to Object',
            description: 'You can object to data processing for direct marketing or profiling.'
          },
          {
            title: 'Right to Data Portability',
            description: 'You can receive data in a structured format for transfer to another operator.'
          },
          {
            title: 'Right to Restriction',
            description: 'You can request limitation of processing under certain circumstances.'
          },
          {
            title: 'Right to Lodge a Complaint',
            description: 'You have the right to file a complaint with the National Center for Personal Data Protection.'
          }
        ]
      },
      
      section9: {
        title: 'Procedure for Exercising Rights',
        description: 'To exercise your rights, please:',
        items: [
          'Send a written request to the email address: info@rentautopark.md',
          'Include a copy of your identity document for identity verification',
          'Clearly specify which right you wish to exercise and motivation (if applicable)',
          'You will receive a response within a maximum of 30 calendar days',
          'The service for exercising rights is free (exceptions: manifestly unfounded or excessive requests)'
        ]
      },
      
      section10: {
        title: 'Protection of Minors\' Data',
        description: 'Rent AutoPark services are exclusively intended for persons aged 21 and over. We do not knowingly collect personal data from minors. If you discover that a minor has provided personal data, please contact us immediately at info@rentautopark.md for deletion.'
      },
      
      section11: {
        title: 'Cookies and Similar Technologies',
        description: 'Our site uses cookies to improve functionality and browsing experience. Types of cookies used:',
        items: [
          {
            title: 'Essential Cookies',
            description: 'Required for site operation (authentication, booking cart). Cannot be disabled.'
          },
          {
            title: 'Performance Cookies',
            description: 'Collect anonymous information about site usage (Google Analytics).'
          },
          {
            title: 'Functionality Cookies',
            description: 'Remember your preferences (language, location, applied filters).'
          },
          {
            title: 'Marketing Cookies',
            description: 'Used to display relevant ads (Facebook Pixel, Google Ads). Require consent.'
          }
        ],
        management: 'You can manage cookie preferences through your browser settings or through our consent panel available on the site.'
      },
      
      section12: {
        title: 'Links to Third-Party Sites',
        description: 'Our site may contain links to partner or third-party provider websites. Rent AutoPark is not responsible for the privacy policies of these external sites. We recommend reading the privacy policies of each site you visit.'
      },
      
      section13: {
        title: 'Changes to Privacy Policy',
        description: 'We reserve the right to update this policy to reflect legislative changes or our business practices. Any major changes will be communicated via email or visible notification on the site at least 30 days before taking effect. The date of the last update is mentioned at the top of this page.'
      },
      
      contact: {
        title: 'Data Protection Officer (DPO)',
        description: 'For any questions related to personal data protection:',
        items: [
          'Email: info@rentautopark.md',
          'Phone: +373 68001155',
          'Address: Rent AutoPark, Chisinau, Moldova',
          'Hours: Monday-Friday, 09:00 - 18:00'
        ]
      }
    }
  };

  const currentContent = content[language];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#FE5001] to-[#E54801] py-16 sm:py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Shield className="w-16 h-16 md:w-20 md:h-20 text-white mx-auto mb-6" />
            <h1 className="font-bold text-[32px] sm:text-[36px] md:text-[40px] lg:text-[48px] text-white mb-4">
              {currentContent.title}
            </h1>
            <p className="text-white text-[16px] md:text-[18px] lg:text-[20px] max-w-3xl mx-auto opacity-90">
              {currentContent.subtitle}
            </p>
            <p className="text-white text-[14px] md:text-[15px] mt-6 opacity-75">
              {currentContent.lastUpdated}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
          
          {/* Section 1: What Information We Collect */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Database className="w-6 h-6 text-[#FE5001]" />
              </div>
              <div>
                <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-4">
                  {currentContent.section1.title}
                </h2>
                <p className="text-[15px] md:text-[16px] text-[#666] mb-6 leading-relaxed">
                  {currentContent.section1.description}
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {currentContent.section1.items.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6">
                  <h3 className="font-bold text-[18px] md:text-[20px] text-[#222] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Section 2: Legal Basis */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-6">
                {currentContent.section2.title}
              </h2>
            </div>
            <div className="space-y-6">
              {currentContent.section2.items.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6">
                  <h3 className="font-bold text-[18px] md:text-[20px] text-[#222] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Section 3: How We Use This Data */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Eye className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222]">
                {currentContent.section3.title}
              </h2>
            </div>
            <ul className="space-y-4">
              {currentContent.section3.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#FE5001] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-[12px] font-bold">{index + 1}</span>
                  </div>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed flex-1">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 4: How We Protect Data */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Lock className="w-6 h-6 text-[#FE5001]" />
              </div>
              <div>
                <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-4">
                  {currentContent.section4.title}
                </h2>
                <p className="text-[15px] md:text-[16px] text-[#666] mb-6 leading-relaxed">
                  {currentContent.section4.description}
                </p>
              </div>
            </div>
            <ul className="space-y-4">
              {currentContent.section4.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#FE5001] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-[12px] font-bold">{index + 1}</span>
                  </div>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed flex-1">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 5: Data Sharing with Third Parties */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-[#FE5001]" />
              </div>
              <div>
                <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-4">
                  {currentContent.section5.title}
                </h2>
                <p className="text-[15px] md:text-[16px] text-[#666] mb-6 leading-relaxed">
                  {currentContent.section5.description}
                </p>
              </div>
            </div>
            <div className="space-y-6">
              {currentContent.section5.items.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6">
                  <h3 className="font-bold text-[18px] md:text-[20px] text-[#222] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Section 6: International Data Transfers */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16 bg-gray-50 p-6 md:p-8 rounded-2xl"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h3 className="font-bold text-[20px] md:text-[24px] text-[#222]">
                {currentContent.section6.title}
              </h3>
            </div>
            <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed ml-16">
              {currentContent.section6.description}
            </p>
          </motion.div>

          {/* Section 7: Data Retention Period */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-6">
                {currentContent.section7.title}
              </h2>
            </div>
            <div className="space-y-6">
              {currentContent.section7.items.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6">
                  <h3 className="font-bold text-[18px] md:text-[20px] text-[#222] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Section 8: Your Rights */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-[#FE5001]" />
              </div>
              <div>
                <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-4">
                  {currentContent.section8.title}
                </h2>
                <p className="text-[15px] md:text-[16px] text-[#666] mb-6 leading-relaxed">
                  {currentContent.section8.description}
                </p>
              </div>
            </div>
            <div className="space-y-6">
              {currentContent.section8.items.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6">
                  <h3 className="font-bold text-[18px] md:text-[20px] text-[#222] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Section 9: Procedure for Exercising Rights */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16 bg-blue-50 p-6 md:p-8 rounded-2xl"
          >
            <h3 className="font-bold text-[20px] md:text-[24px] text-[#222] mb-4">
              {currentContent.section9.title}
            </h3>
            <p className="text-[15px] md:text-[16px] text-[#666] mb-6 leading-relaxed">
              {currentContent.section9.description}
            </p>
            <ul className="space-y-3">
              {currentContent.section9.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-[12px] font-bold">{index + 1}</span>
                  </div>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed flex-1">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 10: Protection of Minors' Data */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16 bg-gray-50 p-6 md:p-8 rounded-2xl"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Baby className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h3 className="font-bold text-[20px] md:text-[24px] text-[#222]">
                {currentContent.section10.title}
              </h3>
            </div>
            <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed ml-16">
              {currentContent.section10.description}
            </p>
          </motion.div>

          {/* Section 11: Cookies */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Cookie className="w-6 h-6 text-[#FE5001]" />
              </div>
              <div>
                <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-4">
                  {currentContent.section11.title}
                </h2>
                <p className="text-[15px] md:text-[16px] text-[#666] mb-6 leading-relaxed">
                  {currentContent.section11.description}
                </p>
              </div>
            </div>
            <div className="space-y-6 mb-6">
              {currentContent.section11.items.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6">
                  <h3 className="font-bold text-[18px] md:text-[20px] text-[#222] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-[14px] md:text-[15px] text-[#666] leading-relaxed italic">
              {currentContent.section11.management}
            </p>
          </motion.div>

          {/* Section 12: Links to Third-Party Sites */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16 bg-gray-50 p-6 md:p-8 rounded-2xl"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <LinkIcon className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h3 className="font-bold text-[20px] md:text-[24px] text-[#222]">
                {currentContent.section12.title}
              </h3>
            </div>
            <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed ml-16">
              {currentContent.section12.description}
            </p>
          </motion.div>

          {/* Section 13: Policy Changes */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16 bg-gray-50 p-6 md:p-8 rounded-2xl"
          >
            <h3 className="font-bold text-[20px] md:text-[24px] text-[#222] mb-4">
              {currentContent.section13.title}
            </h3>
            <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed">
              {currentContent.section13.description}
            </p>
          </motion.div>

          {/* Contact Section - DPO */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="bg-[#0a0a0a] p-6 md:p-8 rounded-2xl border-2 border-[#FE5001]"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-[20px] md:text-[24px] text-white mb-3">
                  {currentContent.contact.title}
                </h3>
                <p className="text-[15px] md:text-[16px] text-white opacity-80 mb-6">
                  {currentContent.contact.description}
                </p>
              </div>
            </div>
            <ul className="space-y-3 ml-16">
              {currentContent.contact.items.map((item, index) => (
                <li key={index} className="text-[14px] md:text-[15px] text-white opacity-90">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </section>
    </div>
  );
}