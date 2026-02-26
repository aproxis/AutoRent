import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { useState } from 'react';

export function ContactPage() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would integrate with backend/Supabase
    alert(language === 'ro' ? 'Mesaj trimis!' : language === 'ru' ? 'Сообщение отправлено!' : 'Message sent!');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: { ro: 'Adresa', ru: 'Адрес', en: 'Address' },
      content: 'Chișinău, Republica Moldova\nStr. Nicolae Testemițanu 29/5',
    },
    {
      icon: Phone,
      title: { ro: 'Telefon', ru: 'Телефон', en: 'Phone' },
      content: '+373 68001155',
    },
    {
      icon: Mail,
      title: { ro: 'Email', ru: 'Email', en: 'Email' },
      content: 'info@rentautopark.md',
    },
    {
      icon: Clock,
      title: { ro: 'Program', ru: 'Часы работы', en: 'Working Hours' },
      content: { ro: '24/7 NON-STOP\nDisponibili oricând', ru: '24/7 БЕЗ ВЫХОДНЫХ\nДоступны в любое время', en: '24/7 NON-STOP\nAvailable anytime' },
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {language === 'ro' && 'Contactează-ne'}
              {language === 'ru' && 'Свяжитесь с нами'}
              {language === 'en' && 'Contact Us'}
            </h1>
            <p className="text-xl text-gray-300">
              {language === 'ro' && 'Suntem aici să te ajutăm. Disponibili 24/7'}
              {language === 'ru' && 'Мы здесь, чтобы помочь вам. Доступны 24/7'}
              {language === 'en' && "We're here to help you. Available 24/7"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#FE5001] to-[#E54801] rounded-lg flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{info.title[language]}</h3>
                <p className="text-gray-600 text-sm whitespace-pre-line">
                  {typeof info.content === 'string' ? info.content : info.content[language]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              {language === 'ro' && 'Întrebări frecvente'}
              {language === 'ru' && 'Часто задаваемые вопросы'}
              {language === 'en' && 'Frequently Asked Questions'}
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: {
                    ro: 'Cum pot rezerva o mașină?',
                    ru: 'Как я могу забронировать автомобиль?',
                    en: 'How can I book a car?',
                  },
                  a: {
                    ro: 'Poți rezerva online pe site-ul nostru, prin telefon la +373 68001155, sau prin email la info@rentautopark.md.',
                    ru: 'Вы можете забронировать онлайн на нашем сайте, по телефону +373 68001155 или по email info@rentautopark.md.',
                    en: 'You can book online on our website, by phone at +373 68001155, or by email at info@rentautopark.md.',
                  },
                },
                {
                  q: {
                    ro: 'Ce documente sunt necesare?',
                    ru: 'Какие документы необходимы?',
                    en: 'What documents are required?',
                  },
                  a: {
                    ro: 'Ai nevoie de permis de conducere valabil, carte de identitate și card bancar pentru depozit.',
                    ru: 'Вам нужны действительные водительские права, удостоверение личности и банковская карта для депозита.',
                    en: 'You need a valid driving license, ID card and bank card for deposit.',
                  },
                },
                {
                  q: {
                    ro: 'Puteți livra mașina la aeroport?',
                    ru: 'Можете ли вы доставить машину в аэропорт?',
                    en: 'Can you deliver the car to the airport?',
                  },
                  a: {
                    ro: 'Da, oferim servicii de livrare la Aeroportul Internațional Chișinău fără costuri suplimentare.',
                    ru: 'Да, мы предлагаем услуги доставки в Международный аэропорт Кишинева без дополнительных затрат.',
                    en: 'Yes, we offer delivery services to Chisinau International Airport at no extra cost.',
                  },
                },
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-lg p-6"
                >
                  <h3 className="text-lg font-bold text-foreground mb-2">{faq.q[language]}</h3>
                  <p className="text-gray-600">{faq.a[language]}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-[1440px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  {language === 'ro' && 'Trimite-ne un mesaj'}
                  {language === 'ru' && 'Отправьте нам сообщение'}
                  {language === 'en' && 'Send us a message'}
                </h2>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'ro' && 'Nume complet'}
                        {language === 'ru' && 'Полное имя'}
                        {language === 'en' && 'Full Name'}
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                        placeholder={
                          language === 'ro'
                            ? 'Ion Popescu'
                            : language === 'ru'
                            ? 'Иван Попов'
                            : 'John Doe'
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'ro' && 'Telefon'}
                        {language === 'ru' && 'Телефон'}
                        {language === 'en' && 'Phone'}
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent"
                        placeholder="+373 68001155"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'ro' && 'Mesaj'}
                      {language === 'ru' && 'Сообщение'}
                      {language === 'en' && 'Message'}
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5001] focus:border-transparent resize-none"
                      placeholder={
                        language === 'ro'
                          ? 'Cum te putem ajuta?'
                          : language === 'ru'
                          ? 'Как мы можем вам помочь?'
                          : 'How can we help you?'
                      }
                    />
                  </div>

                  <Button type="submit" className="w-full bg-[#FE5001] hover:bg-[#E54801] text-white py-6 gap-2">
                    {language === 'ro' && 'Trimite mesaj'}
                    {language === 'ru' && 'Отправить сообщение'}
                    {language === 'en' && 'Send Message'}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <div className="bg-white rounded-2xl h-full overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d87388.3241920343!2d28.784565399999997!3d47.010453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97c3628b769a1%3A0xb106659da8f41093!2zQ2hpxZ9pbsSDbywgTW9sZG92YQ!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}