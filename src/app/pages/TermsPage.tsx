import { motion } from 'motion/react';
import { FileText, AlertCircle, CreditCard, Shield, Car, Ban, Gavel, Phone, FileCheck, Map } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function TermsPage() {
  const { language } = useLanguage();

  const content = {
    ro: {
      title: 'Termeni și Condiții',
      subtitle: 'Vă rugăm să citiți cu atenție următorii termeni și condiții înainte de a închiria un vehicul de la Rent AutoPark',
      lastUpdated: 'Ultima actualizare: Ianuarie 2026',
      
      section1: {
        title: 'Condiții Generale de Închiriere',
        intro: 'Rentautopark.md oferă servicii de închiriere mașini, din flota proprie de peste 150 autovehicule noi și cu rulaj, din 16 mărci corespunzătoare tuturor claselor de mărime, cu respectarea următorilor termeni și condiții:',
        points: [
          'Clientul care închiriază mașina trebuie să aibă minim 21 de ani împliniți la data încheierii contractului de rent a car (se va prezenta buletin sau pașaport) precum și permis de conducere cu vechime de cel puțin 2 ani.',
          'Autoturismele oferite de Rentautopark.md nu pot fi închiriate de șoferi începători.',
          'Permisul de conducere al persoanei care închiriază mașina trebuie să fie valabil.',
          'Responsabilitatea încălcării legilor de circulație revine în exclusivitate conducătorului auto care a încălcat cu sau fără bună știință norma respectivă, acesta suportând cuantumul amenzii și punctele de amendă corespunzătoare.',
          'Ieșirea din țară cu autoturismele închiriate de la Rentautopark.md se poate face numai după acceptul companiei noastre, în scris.',
          'Se percepe o taxă de administrare de 50 euro pentru instrumentarea oricărei daune și/sau amenzi aferente perioadei de închiriere.',
          'Perioada minimă de închiriere este de 3 zile.',
          'Limita de kilometraj inclusă: 200 km/zi pentru primele 15 zile de închiriere, 150 km/zi pentru zilele peste 15. Kilometrii suplimentari se taxează conform tarifului specific fiecărui vehicul.',
          'Pentru confirmarea rezervării se poate solicita un avans de 50 euro, suma care se va scădea din valoarea totală a zilelor de închiriat. În cazul anulării rezervării sau neprezentării la preluarea mașinii, suma achitată ca avans nu se va restitui.'
        ]
      },
      
      section2: {
        title: 'Documente Necesare pentru Închiriere',
        items: [
          'Buletin sau pașaport valid (original)',
          'Permis de conducere valid cu vechime minimă de 2 ani (original)',
          'Card bancar pentru depozitul de garanție',
          'Dovada de domiciliu (factură utilități, contract chirie)',
          'Pentru persoane juridice: Certificat de înregistrare și Procură notarială'
        ]
      },
      
      section3: {
        title: 'Plata pentru Locațiune și Costurile Adiționale',
        points: [
          'Plata pentru locațiune urmează a fi efectuată în numerar sau la contul bancar indicat în prezentul contract de Locator.',
          'În cazul încheierii prezentului contract la distanță, prin mijloace electronice, cu semnătură electronică sau prin comunicări scrise electronic sau telefonic, din prezentul contract, plata pentru chirie urmează a fi efectuată la contul bancar, card, PayPal sau alt mijloc de plată electronic indicat de Locator, în termen de 24 de ore de la data când Locatarul a confirmat încheierea prezentului contract sau a rezervat autovehiculul închiriat.'
        ]
      },
      
      section4: {
        title: 'Asigurări și Protecție',
        items: [
          {
            title: 'Asigurare RCA (Obligatorie)',
            description: 'Toate vehiculele sunt asigurate RCA conform legislației Republicii Moldova. Această asigurare acoperă daunele cauzate terților.'
          },
          {
            title: 'Asigurare Casco (Opțională)',
            description: 'Asigurarea Casco completă este disponibilă la un cost suplimentar și acoperă daunele aduse vehiculului închiriate în caz de accident, furt sau vandalism. Franșiza standard este de 500 EUR.'
          },
          {
            title: 'Depozit de Garanție',
            description: 'Se reține un depozit de garanție pe card de 300-1000 EUR (în funcție de clasa vehiculului). Depozitul este deblocat în termen de 7-14 zile lucrătoare după returnarea vehiculului fără daune.'
          },
          {
            title: 'Protecție Împotriva Furtului',
            description: 'Toate vehiculele sunt echipate cu sisteme GPS de urmărire. În caz de furt, clientul este responsabil pentru franșiza prevăzută în contract (max 1000 EUR cu Casco).'
          }
        ]
      },
      
      section5: {
        title: 'Combustibil',
        description: 'Locatarul urmează să predea autovehiculul Locatorului, cu cantitatea de combustibil din rezervor cu care a primit în locațiune autovehiculul, iar în cazul în care la returnarea acestuia, cantitatea de combustibil din rezervor va fi mai mică decât la primirea în locațiune, Locatarul urmează să achite costul diferenței de combustibil din momentul transmiterii în locațiune și momentul returnării din locațiune, la prețul mediu al respectivului combustibil, calculat din prețul afișat la ziua predării-primirii din locațiune de cinci rețele de benzinării naționale.'
      },
      
      section6: {
        title: 'Costuri Adiționale pentru Uzură și Deteriorări',
        items: [
          {
            title: 'Vehicul Necurățat',
            description: 'În cazul în care Locatarul returnează autovehiculul necurățat în interior și exterior, atunci acesta achită Locatorului un cost de 500 MDL cu titlu de cheltuieli pentru curățare, deplasare la curățătorie și achitare a personalului care se ocupă de respectivul proces.'
          },
          {
            title: 'Miros Neplăcut sau Pete în Interior',
            description: 'În cazul în care la returnarea mașinii din locațiune, interiorul acesteia va mirosi urât, a tutun ori alt miros neplăcut, care nu a persistat la momentul transmiterii în locațiune și/sau interiorul autovehiculului va avea pete, care nu pot fi îndepărtate prin spălare obișnuită, atunci Locatarul va achita Locatorului un cost adițional pentru reîmprospătarea salonului și curățarea chimică a acestuia în mărime de 2.500 MDL cu titlu de plată pentru uzură suplimentară.'
          },
          {
            title: 'Zgârieturi sau Deteriorări Exterioare',
            description: 'În cazul în care exteriorul mașinii la data returnării din locațiune va avea zgârieturi sau alte deteriorări ce nu existau la data transmiterii în locațiune, iar acestea prin analiza Locatorului pot fi îndepărtate prin polisare, atunci Locatarul va achita Locatorului costul adițional de polișare a caroseriei în mărime de 3.000 MDL cu titlu de plată pentru uzură suplimentară.'
          }
        ]
      },
      
      section7: {
        title: 'Accidente și Procedura în Caz de Avarii',
        items: [
          'Informați imediat Rent AutoPark la numărul de urgență 24/7: +373 68001155',
          'Apelați poliția și obțineți un proces-verbal al accidentului (obligatoriu pentru asigurare)',
          'Fotografiați toate daunele și obțineți datele de contact ale celorlalți participanți',
          'NU părăsiți locul accidentului fără acordul poliției',
          'Completați formularul de constatare amiabilă (dacă este cazul)',
          'NU recunoașteți culpa fără consultarea cu reprezentantul Rent AutoPark',
          'Returnați vehiculul la sediul nostru pentru evaluarea daunelor'
        ]
      },
      
      section8: {
        title: 'Politica de Anulare și Modificare',
        items: [
          {
            title: 'Anulare cu 72+ ore înainte',
            description: 'Anulare gratuită. Avansul de 50 EUR se restituie integral sau poate fi folosit pentru o rezervare viitoare în termen de 6 luni.'
          },
          {
            title: 'Anulare cu 24-72 ore înainte',
            description: 'Se rețin 50% din avans (25 EUR). Restul sumei se restituie sau poate fi transferat.'
          },
          {
            title: 'Anulare sub 24 ore sau neprezentare',
            description: 'Avansul de 50 EUR NU se restituie. Se percepe o taxă suplimentară de 30 EUR pentru prima zi de închiriere rezervată.'
          },
          {
            title: 'Modificarea Rezervării',
            description: 'Modificările de dată/oră sunt gratuite cu 48 ore înainte. Pentru modificări sub 48 ore se percepe o taxă de 20 EUR.'
          }
        ]
      },
      
      section9: {
        title: 'Restricții de Utilizare',
        items: [
          'Este interzisă utilizarea vehiculului pentru curse ilegale, competiții sau teste de viteză',
          'Vehiculul nu poate fi subînchiriat sau împrumutat terților fără acordul scris al Rent AutoPark',
          'Este interzis transportul de materiale periculoase, ilegale sau inflamabile',
          'Fumatul în vehicul este strict interzis (penalitate: 2.500 MDL)',
          'Numărul maxim de pasageri nu poate depăși capacitatea vehiculului',
          'Conducerea sub influența alcoolului sau substanțelor interzise duce la rezilierea imediată a contractului',
          'Vehiculul nu poate fi utilizat pentru învățarea condusului auto',
          'Tracțiunea altor vehicule sau remorci este interzisă'
        ]
      },
      
      section10: {
        title: 'Răspundere și Limitări',
        description: 'Rent AutoPark nu este răspunzător pentru:',
        items: [
          'Bunuri personale lăsate sau pierdute în vehicul',
          'Amenzi de circulație, parcări sau contravenții primite în perioada de închiriere',
          'Daune indirecte sau pierderi de profit',
          'Întârzieri cauzate de probleme tehnice neprevăzute',
          'Imposibilitatea de a utiliza vehiculul din cauza accidentelor sau avariilor cauzate de client'
        ]
      },
      
      section11: {
        title: 'Rezolvarea Litigiilor',
        description: 'Orice neînțelegere sau litigiu rezultat din interpretarea sau executarea prezentului contract se va rezolva pe cale amiabilă între părți. În cazul în care rezolvarea amiabilă nu este posibilă, litigiul va fi soluționat de instanțele judecătorești competente din Republica Moldova, conform legislației în vigoare.'
      },
      
      section12: {
        title: 'Jurisdicție și Legea Aplicabilă',
        description: 'Prezentul contract este guvernat de legislația Republicii Moldova. Orice dispute vor fi rezolvate conform Codului Civil al Republicii Moldova și altor acte normative aplicabile.'
      },
      
      contact: {
        title: 'Contact și Asistență',
        description: 'Pentru întrebări, clarificări sau asistență:',
        items: [
          'Email: info@rentautopark.md',
          'Telefon: +373 68001155',
          'Asistență Rutieră 24/7: +373 68001155',
          'Adresă: Chișinău, Moldova',
          'Program: Luni-Duminică, 08:00 - 20:00'
        ]
      }
    },
    
    ru: {
      title: 'Условия и Положения',
      subtitle: 'Пожалуйста, внимательно прочитайте следующие условия перед арендой автомобиля в Rent AutoPark',
      lastUpdated: 'Последнее обновление: Январь 2026',
      
      section1: {
        title: 'Общие Условия Аренды',
        intro: 'Rentautopark.md предлагает услуги аренды автомобилей из собственного парка более 150 новых и подержанных автомобилей 16 марок, соответствующих всем размерным классам, с соблюдением следующих условий:',
        points: [
          'Клиент, арендующий автомобиль, должен быть не моложе 21 года на дату заключения договора аренды (предъявляется удостоверение личности или паспорт), а также иметь водительское удостоверение со стажем не менее 2 лет.',
          'Автомобили, предлагаемые Rentautopark.md, не могут быть арендованы водителями-новичками.',
          'Водительское удостоверение лица, арендующего автомобиль, должно быть действительным.',
          'Ответственность за нарушение правил дорожного движения несет исключительно водитель, нарушивший с умыслом или без умысла соответствующую норму, неся сумму штрафа и соответствующие штрафные баллы.',
          'Выезд за границу на автомобилях, арендованных у Rentautopark.md, возможен только после письменного согласия нашей компании.',
          'Взимается административный сбор в размере 50 евро за оформление любого ущерба и/или штрафа, относящегося к периоду аренды.',
          'Минимальный срок аренды составляет 3 дня.',
          'Лимит пробега включен: 200 км/день для первых 15 дней аренды, 150 км/день для дней после 15. Дополнительные километры тарифицируются согласно тарифу конкретного автомобиля.',
          'Для подтверждения бронирования может быть запрошен аванс в размере 50 евро, сумма которого будет вычтена из общей стоимости дней аренды. В случае отмены бронирования или неявки для получения автомобиля, сумма, уплаченная в качестве аванса, не возвращается.'
        ]
      },
      
      section2: {
        title: 'Необходимые Документы для Аренды',
        items: [
          'Действительное удостоверение личности или паспорт (оригинал)',
          'Действительные водительские права со стажем не менее 2 лет (оригинал)',
          'Банковская карта для гарантийного депозита',
          'Подтверждение места жительства (счет за коммунальные услуги, договор аренды)',
          'Для юридических лиц: Свидетельство о регистрации и нотариальная доверенность'
        ]
      },
      
      section3: {
        title: 'Оплата Аренды и Дополнительные Расходы',
        points: [
          'Оплата аренды должна быть произведена наличными или на банковский счет, указанный в настоящем договоре Арендодателем.',
          'В случае заключения настоящего договора дистанционно, электронными средствами, с электронной подписью или посредством письменных электронных или телефонных сообщений, оплата аренды должна быть произведена на банковский счет, карту, PayPal или другое электронное платежное средство, указанное Арендодателем, в течение 24 часов с момента подтверждения Арендатором заключения настоящего договора или бронирования арендованного автомобиля.'
        ]
      },
      
      section4: {
        title: 'Страхование и Защита',
        items: [
          {
            title: 'Обязательное Страхование (ГО)',
            description: 'Все транспортные средства застрахованы ГО в соответствии с законодательством Республики Молдова. Эта страховка покрывает ущерб, причиненный третьим лицам.'
          },
          {
            title: 'Страхование Каско (Опционально)',
            description: 'Полное страхование Каско доступно за дополнительную плату и покрывает ущерб арендованному автомобилю в случае аварии, кражи или вандализма. Стандартная франшиза составляет 500 EUR.'
          },
          {
            title: 'Гарантийный Депозит',
            description: 'Удерживается гарантийный депозит на карте 300-1000 EUR (в зависимости от класса автомобиля). Депозит разблокируется в течение 7-14 рабочих дней после возврата автомобиля без повреждений.'
          },
          {
            title: 'Защита от Кражи',
            description: 'Все автомобили оснащены системами GPS-слежения. В случае кражи клиент несет ответственность за франшизу, предусмотренную договором (макс. 1000 EUR с Каско).'
          }
        ]
      },
      
      section5: {
        title: 'Топливо',
        description: 'Арендатор должен вернуть автомобиль Арендодателю с тем количеством топлива в баке, с которым он получил арендованный автомобиль, а в случае, если при возврате количество топлива в баке будет меньше, чем при получении в аренду, Арендатор должен оплатить стоимость разницы в топливе с момента передачи в аренду и момента возврата из аренды, по средней цене соответствующего топлива, рассчитанной из цены, указанной в день передачи-приемки из аренды пяти национальных сетей АЗС.'
      },
      
      section6: {
        title: 'Дополнительные Расходы за Износ и Повреждения',
        items: [
          {
            title: 'Неочищенный Автомобиль',
            description: 'В случае, если Арендатор возвращает автомобиль неочищенным внутри и снаружи, то он оплачивает Арендодателю стоимость в размере 500 MDL в качестве расходов на чистку, поездку в автомойку и оплату персонала, занимающегося соответствующим процессом.'
          },
          {
            title: 'Неприятный Запах или Пятна в Салоне',
            description: 'В случае, если при возврате автомобиля из аренды салон будет иметь неприятный запах, табачный или другой неприятный запах, который не присутствовал при передаче в аренду и/или салон автомобиля будет иметь пятна, которые не могут быть удалены обычной мойкой, то Арендатор оплачивает Арендодателю дополнительную стоимость освежения салона и химической чистки в размере 2.500 MDL в качестве платы за дополнительный износ.'
          },
          {
            title: 'Царапины или Внешние Повреждения',
            description: 'В случае, если внешняя сторона автомобиля на дату возврата из аренды будет иметь царапины или другие повреждения, которых не было на дату передачи в аренду, и они по анализу Арендодателя могут быть устранены полировкой, то Арендатор оплачивает Арендодателю дополнительную стоимость полировки кузова в размере 3.000 MDL в качестве платы за дополнительный износ.'
          }
        ]
      },
      
      section7: {
        title: 'Аварии и Процедура в Случае Поломок',
        items: [
          'Немедленно сообщите в Rent AutoPark по номеру экстренной помощи 24/7: +373 68001155',
          'Вызовите полицию и получите протокол о ДТП (обязательно для страховки)',
          'Сфотографируйте все повреждения и получите контактные данные других участников',
          'НЕ покидайте место происшествия без согласия полиции',
          'Заполните форму дружественного урегулирования (если применимо)',
          'НЕ признавайте вину без консультации с представителем Rent AutoPark',
          'Верните автомобиль в наш офис для оценки повреждений'
        ]
      },
      
      section8: {
        title: 'Политика Отмены и Изменения',
        items: [
          {
            title: 'Отмена за 72+ часа',
            description: 'Бесплатная отмена. Аванс 50 EUR возвращается полностью или может быть использован для будущего бронирования в течение 6 месяцев.'
          },
          {
            title: 'Отмена за 24-72 часа',
            description: 'Удерживается 50% аванса (25 EUR). Остальная сумма возвращается или может быть переведена.'
          },
          {
            title: 'Отмена менее чем за 24 часа или неявка',
            description: 'Аванс 50 EUR НЕ возвращается. Взимается дополнительная плата 30 EUR за первый забронированный день аренды.'
          },
          {
            title: 'Изменение Бронирования',
            description: 'Изменения даты/времени бесплатны за 48 часов. Для изменений менее чем за 48 часов взимается плата 20 EUR.'
          }
        ]
      },
      
      section9: {
        title: 'Ограничения Использования',
        items: [
          'Запрещается использование транспортного средства для незаконных гонок, соревнований или испытаний скорости',
          'Автомобиль не может быть сдан в субаренду или передан третьим лицам без письменного согласия Rent AutoPark',
          'Запрещена перевозка опасных, незаконных или легковоспламеняющихся материалов',
          'Курение в автомобиле строго запрещено (штраф: 2.500 MDL)',
          'Максимальное количество пассажиров не может превышать вместимость автомобиля',
          'Вождение в состоянии алкогольного или наркотического опьянения приводит к немедленному расторжению договора',
          'Автомобиль не может использоваться для обучения вождению',
          'Буксировка других транспортных средств или прицепов запрещена'
        ]
      },
      
      section10: {
        title: 'Ответственность и Ограничения',
        description: 'Rent AutoPark не несет ответственности за:',
        items: [
          'Личные вещи, оставленные или потерянные в автомобиле',
          'Штрафы за нарушение ПДД, парковку или другие правонарушения, полученные в период аренды',
          'Косвенный ущерб или упущенную выгоду',
          'Задержки, вызванные непредвиденными техническими проблемами',
          'Невозможность использования автомобиля из-за аварий или поломок, вызванных клиентом'
        ]
      },
      
      section11: {
        title: 'Разрешение Споров',
        description: 'Любое недоразумение или спор, возникший в результате толкования или исполнения настоящего договора, разрешается путем дружественных переговоров между сторонами. В случае невозможности дружественного урегулирования спор будет разрешен компетентными судебными инстанциями Республики Молдова в соответствии с действующим законодательством.'
      },
      
      section12: {
        title: 'Юрисдикция и Применимое Законодательство',
        description: 'Настоящий договор регулируется законодательством Республики Молдова. Любые споры будут разрешаться в соответствии с Гражданским кодексом Республики Молдова и другими применимыми нормативными актами.'
      },
      
      contact: {
        title: 'Контакты и Помощь',
        description: 'По вопросам, разъяснениям или помощи:',
        items: [
          'Email: info@rentautopark.md',
          'Телефон: +373 68001155',
          'Помощь на дороге 24/7: +373 68001155',
          'Адрес: Кишинев, Молдова',
          'Режим работы: Понедельник-Воскресенье, 08:00 - 20:00'
        ]
      }
    },
    
    en: {
      title: 'Terms and Conditions',
      subtitle: 'Please read the following terms and conditions carefully before renting a vehicle from Rent AutoPark',
      lastUpdated: 'Last updated: January 2026',
      
      section1: {
        title: 'General Rental Conditions',
        intro: 'Rentautopark.md offers car rental services from its own fleet of over 150 new and used vehicles from 16 brands corresponding to all size classes, subject to the following terms and conditions:',
        points: [
          'The customer renting the car must be at least 21 years old at the date of concluding the car rental agreement (ID card or passport will be presented) as well as a driving license with at least 2 years of experience.',
          'Vehicles offered by Rentautopark.md cannot be rented by novice drivers.',
          'The driving license of the person renting the car must be valid.',
          'Responsibility for violating traffic laws rests exclusively with the driver who violated knowingly or unknowingly the respective rule, bearing the amount of the fine and the corresponding penalty points.',
          'Leaving the country with vehicles rented from Rentautopark.md can only be done after written consent from our company.',
          'An administration fee of 50 euros is charged for processing any damage and/or fines related to the rental period.',
          'The minimum rental period is 3 days.',
          'Limit of included mileage: 200 km/day for the first 15 days of rental, 150 km/day for days after 15. Additional kilometers are charged according to the specific vehicle tariff.',
          'To confirm the reservation, an advance of 50 euros may be requested, the amount that will be deducted from the total value of the rental days. In case of cancellation of the reservation or failure to appear to pick up the car, the amount paid as an advance will not be refunded.'
        ]
      },
      
      section2: {
        title: 'Required Documents for Rental',
        items: [
          'Valid ID card or passport (original)',
          'Valid driving license with minimum 2 years experience (original)',
          'Bank card for security deposit',
          'Proof of residence (utility bill, rental contract)',
          'For legal entities: Certificate of registration and notarized Power of Attorney'
        ]
      },
      
      section3: {
        title: 'Payment for Rental and Additional Costs',
        points: [
          'Payment for the rental is to be made in cash or to the bank account indicated in this contract by the Lessor.',
          'In case of concluding this contract remotely, by electronic means, with electronic signature or through written electronic or telephone communications, payment for the rental is to be made to the bank account, card, PayPal or other electronic payment method indicated by the Lessor, within 24 hours from the date when the Lessee confirmed the conclusion of this contract or reserved the rented vehicle.'
        ]
      },
      
      section4: {
        title: 'Insurance and Protection',
        items: [
          {
            title: 'Mandatory Third Party Liability Insurance',
            description: 'All vehicles are insured with TPL according to the legislation of the Republic of Moldova. This insurance covers damages caused to third parties.'
          },
          {
            title: 'Comprehensive Insurance (Optional)',
            description: 'Full Comprehensive insurance is available at an additional cost and covers damage to the rented vehicle in case of accident, theft, or vandalism. Standard deductible is 500 EUR.'
          },
          {
            title: 'Security Deposit',
            description: 'A security deposit of 300-1000 EUR (depending on vehicle class) is held on card. The deposit is released within 7-14 business days after returning the vehicle without damage.'
          },
          {
            title: 'Theft Protection',
            description: 'All vehicles are equipped with GPS tracking systems. In case of theft, the client is responsible for the deductible specified in the contract (max 1000 EUR with Comprehensive).'
          }
        ]
      },
      
      section5: {
        title: 'Fuel',
        description: 'The Lessee shall return the vehicle to the Lessor with the amount of fuel in the tank with which they received the rented vehicle, and if upon return the amount of fuel in the tank is less than upon receipt, the Lessee shall pay the cost of the fuel difference from the moment of transmission for rental and the moment of return from rental, at the average price of the respective fuel, calculated from the price displayed on the day of delivery-receipt from rental of five national gas station networks.'
      },
      
      section6: {
        title: 'Additional Costs for Wear and Damage',
        items: [
          {
            title: 'Uncleaned Vehicle',
            description: 'If the Lessee returns the vehicle uncleaned inside and outside, then they pay the Lessor a cost of 500 MDL as expenses for cleaning, travel to the car wash, and payment of the staff dealing with the respective process.'
          },
          {
            title: 'Unpleasant Smell or Stains in the Interior',
            description: 'If upon return of the car from rental, the interior will smell bad, of tobacco or other unpleasant smell that did not persist at the time of transmission for rental and/or the interior of the vehicle will have stains that cannot be removed by ordinary washing, then the Lessee will pay the Lessor an additional cost for refreshing the cabin and chemical cleaning in the amount of 2,500 MDL as payment for additional wear.'
          },
          {
            title: 'Scratches or External Damage',
            description: 'If the exterior of the car on the date of return from rental will have scratches or other damage that did not exist on the date of transmission for rental, and these through the analysis of the Lessor can be removed by polishing, then the Lessee will pay the Lessor the additional cost of polishing the bodywork in the amount of 3,000 MDL as payment for additional wear.'
          }
        ]
      },
      
      section7: {
        title: 'Accidents and Breakdown Procedure',
        items: [
          'Immediately inform Rent AutoPark at 24/7 emergency number: +373 68001155',
          'Call the police and obtain an accident report (mandatory for insurance)',
          'Photograph all damages and obtain contact details of other participants',
          'DO NOT leave the accident scene without police consent',
          'Complete the friendly settlement form (if applicable)',
          'DO NOT admit fault without consulting with Rent AutoPark representative',
          'Return the vehicle to our office for damage assessment'
        ]
      },
      
      section8: {
        title: 'Cancellation and Modification Policy',
        items: [
          {
            title: 'Cancellation 72+ hours in advance',
            description: 'Free cancellation. The 50 EUR advance is fully refunded or can be used for a future booking within 6 months.'
          },
          {
            title: 'Cancellation 24-72 hours in advance',
            description: '50% of the advance is retained (25 EUR). The remaining amount is refunded or can be transferred.'
          },
          {
            title: 'Cancellation under 24 hours or no-show',
            description: 'The 50 EUR advance is NOT refunded. An additional fee of 30 EUR is charged for the first reserved rental day.'
          },
          {
            title: 'Booking Modification',
            description: 'Date/time changes are free with 48 hours notice. For changes under 48 hours, a fee of 20 EUR is charged.'
          }
        ]
      },
      
      section9: {
        title: 'Usage Restrictions',
        items: [
          'It is forbidden to use the vehicle for illegal racing, competitions or speed tests',
          'The vehicle cannot be subleased or loaned to third parties without written consent from Rent AutoPark',
          'Transport of dangerous, illegal or flammable materials is prohibited',
          'Smoking in the vehicle is strictly prohibited (penalty: 2,500 MDL)',
          'The maximum number of passengers cannot exceed the vehicle capacity',
          'Driving under the influence of alcohol or prohibited substances leads to immediate contract termination',
          'The vehicle cannot be used for driving lessons',
          'Towing other vehicles or trailers is prohibited'
        ]
      },
      
      section10: {
        title: 'Liability and Limitations',
        description: 'Rent AutoPark is not responsible for:',
        items: [
          'Personal belongings left or lost in the vehicle',
          'Traffic fines, parking tickets or violations received during the rental period',
          'Indirect damages or loss of profit',
          'Delays caused by unforeseen technical problems',
          'Inability to use the vehicle due to accidents or breakdowns caused by the client'
        ]
      },
      
      section11: {
        title: 'Dispute Resolution',
        description: 'Any misunderstanding or dispute arising from the interpretation or execution of this contract shall be resolved amicably between the parties. In case amicable resolution is not possible, the dispute will be resolved by the competent courts of the Republic of Moldova, according to the legislation in force.'
      },
      
      section12: {
        title: 'Jurisdiction and Applicable Law',
        description: 'This contract is governed by the legislation of the Republic of Moldova. Any disputes will be resolved in accordance with the Civil Code of the Republic of Moldova and other applicable normative acts.'
      },
      
      contact: {
        title: 'Contact and Assistance',
        description: 'For questions, clarifications or assistance:',
        items: [
          'Email: info@rentautopark.md',
          'Phone: +373 68001155',
          'Roadside Assistance 24/7: +373 68001155',
          'Address: Chisinau, Moldova',
          'Hours: Monday-Sunday, 08:00 - 20:00'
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
            <FileText className="w-16 h-16 md:w-20 md:h-20 text-white mx-auto mb-6" />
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
          
          {/* Section 1: General Conditions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-[#FE5001]" />
              </div>
              <div>
                <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-4">
                  {currentContent.section1.title}
                </h2>
                <p className="text-[15px] md:text-[16px] text-[#666] mb-6 leading-relaxed">
                  {currentContent.section1.intro}
                </p>
              </div>
            </div>
            <ul className="space-y-4">
              {currentContent.section1.points.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#FE5001] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-[12px] font-bold">{index + 1}</span>
                  </div>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed flex-1">
                    {point}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 2: Required Documents */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileCheck className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222]">
                {currentContent.section2.title}
              </h2>
            </div>
            <ul className="space-y-4">
              {currentContent.section2.items.map((item, index) => (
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

          {/* Section 3: Payment */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222]">
                {currentContent.section3.title}
              </h2>
            </div>
            <ul className="space-y-4">
              {currentContent.section3.points.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#FE5001] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-[12px] font-bold">{index + 1}</span>
                  </div>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed flex-1">
                    {point}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 4: Insurance */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-6">
                {currentContent.section4.title}
              </h2>
            </div>
            <div className="space-y-6">
              {currentContent.section4.items.map((item, index) => (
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

          {/* Section 5: Fuel */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16 bg-gray-50 p-6 md:p-8 rounded-2xl"
          >
            <h3 className="font-bold text-[20px] md:text-[24px] text-[#222] mb-4">
              {currentContent.section5.title}
            </h3>
            <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed">
              {currentContent.section5.description}
            </p>
          </motion.div>

          {/* Section 6: Additional Costs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-6">
                {currentContent.section6.title}
              </h2>
            </div>
            <div className="space-y-6">
              {currentContent.section6.items.map((item, index) => (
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

          {/* Section 7: Accidents */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Car className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222]">
                {currentContent.section7.title}
              </h2>
            </div>
            <ul className="space-y-4">
              {currentContent.section7.items.map((item, index) => (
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

          {/* Section 8: Cancellation Policy */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222] mb-6">
                {currentContent.section8.title}
              </h2>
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

          {/* Section 9: Usage Restrictions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Ban className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h2 className="font-bold text-[24px] md:text-[28px] lg:text-[32px] text-[#222]">
                {currentContent.section9.title}
              </h2>
            </div>
            <ul className="space-y-4">
              {currentContent.section9.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Ban className="w-3 h-3 text-white" />
                  </div>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed flex-1">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 10: Liability */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16 bg-gray-50 p-6 md:p-8 rounded-2xl"
          >
            <h3 className="font-bold text-[20px] md:text-[24px] text-[#222] mb-4">
              {currentContent.section10.title}
            </h3>
            <p className="text-[15px] md:text-[16px] text-[#666] mb-6 leading-relaxed">
              {currentContent.section10.description}
            </p>
            <ul className="space-y-3">
              {currentContent.section10.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-[12px] font-bold">{index + 1}</span>
                  </div>
                  <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed flex-1">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 11: Dispute Resolution */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16 bg-gray-50 p-6 md:p-8 rounded-2xl"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Gavel className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h3 className="font-bold text-[20px] md:text-[24px] text-[#222]">
                {currentContent.section11.title}
              </h3>
            </div>
            <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed ml-16">
              {currentContent.section11.description}
            </p>
          </motion.div>

          {/* Section 12: Jurisdiction */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="mb-12 md:mb-16 bg-gray-50 p-6 md:p-8 rounded-2xl"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-[#FE5001] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Map className="w-6 h-6 text-[#FE5001]" />
              </div>
              <h3 className="font-bold text-[20px] md:text-[24px] text-[#222]">
                {currentContent.section12.title}
              </h3>
            </div>
            <p className="text-[14px] md:text-[15px] text-[#444] leading-relaxed ml-16">
              {currentContent.section12.description}
            </p>
          </motion.div>

          {/* Contact Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="bg-[#0a0a0a] p-6 md:p-8 rounded-2xl border-2 border-[#FE5001]"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#FE5001] rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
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