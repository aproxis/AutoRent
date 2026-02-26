import { motion } from 'motion/react';
import { Award, Users, Car, ThumbsUp, Target, Heart, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';

export function AboutPage() {
  const { language } = useLanguage();

  const values = [
    {
      icon: Target,
      title: { ro: 'Misiunea noastră', ru: 'Наша миссия', en: 'Our Mission' },
      desc: {
        ro: 'Oferim automobile fiabile și bine întreținute pentru a te deplasa liber și în siguranță. Fiecare călătorie să fie simplă, confortabilă și fără griji.',
        ru: 'Предоставляем надежные и ухоженные автомобили для свободного и безопасного передвижения. Каждая поездка должна быть простой, комфортной и беззаботной.',
        en: 'We provide reliable, well-maintained cars to help you move freely and safely. Making every journey simple, comfortable, and stress-free.',
      },
    },
    {
      icon: Heart,
      title: { ro: 'Valori', ru: 'Ценности', en: 'Values' },
      desc: {
        ro: 'Onestitate, transparență și respect față de clienți',
        ru: 'Честность, прозрачность и уважение к клиентам',
        en: 'Honesty, transparency and respect for customers',
      },
    },
    {
      icon: Zap,
      title: { ro: 'Inovație', ru: 'Инновации', en: 'Innovation' },
      desc: {
        ro: 'Tehnologii moderne pentru o experiență perfectă',
        ru: 'Современные технологии для идеального опыта',
        en: 'Modern technologies for a perfect experience',
      },
    },
  ];

  const stats = [
    {
      icon: Users,
      value: '5000+',
      label: { ro: 'Clienți fericiți', ru: 'Счастливых клиентов', en: 'Happy Clients' },
    },
    {
      icon: Car,
      value: '150+',
      label: { ro: 'Automobile premium', ru: 'Премиум автомобилей', en: 'Premium Cars' },
    },
    {
      icon: Award,
      value: '10+',
      label: { ro: 'Ani experiență', ru: 'Лет опыта', en: 'Years Experience' },
    },
    {
      icon: ThumbsUp,
      value: '98%',
      label: { ro: 'Satisfacție', ru: 'Удовлетворение', en: 'Satisfaction' },
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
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
              {language === 'ro' && 'Despre Rent AutoPark'}
              {language === 'ru' && 'О Rent AutoPark'}
              {language === 'en' && 'About Rent AutoPark'}
            </h1>
            <p className="text-xl text-gray-300">
              {language === 'ro' &&
                'Lider în domeniul închirierii auto din Moldova. Oferim cele mai bune automobile și servicii premium.'}
              {language === 'ru' &&
                'Лидер в сфере аренды автомобилей в Молдове. Предлагаем лучшие автомобили и премиум услуги.'}
              {language === 'en' &&
                'Leader in car rental in Moldova. We offer the best cars and premium services.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-foreground mb-6">
                {language === 'ro' && 'Povestea noastră'}
                {language === 'ru' && 'Наша история'}
                {language === 'en' && 'Our Story'}
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {language === 'ro' &&
                  'Rent AutoPark a fost fondat în 2015 cu o viziune simplă - să oferim cel mai bun serviciu de închiriere auto din Moldova. De atunci, am crescut până la a deveni liderul pieței, cu peste 150 de automobile premium și o echipă dedicată de profesioniști.'}
                {language === 'ru' &&
                  'Rent AutoPark был основан в 2015 году с простым видением - предложить лучший сервис аренды автомобилей в Молдове. С тех пор мы выросли до лидера рынка, имея более 150 премиум автомобилей и преданную команду профессионалов.'}
                {language === 'en' &&
                  'Rent AutoPark was founded in 2015 with a simple vision - to offer the best car rental service in Moldova. Since then, we have grown to become the market leader, with over 150 premium cars and a dedicated team of professionals.'}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {language === 'ro' &&
                  'Suntem mândri să servim mii de clienți satisfăcuți în fiecare an, oferind nu doar mașini, ci experiențe de neuitat pe drumurile Moldovei.'}
                {language === 'ru' &&
                  'Мы гордимся тем, что обслуживаем тысячи довольных клиентов каждый год, предлагая не только автомобили, но и незабываемый опыт на дорогах Молдовы.'}
                {language === 'en' &&
                  'We are proud to serve thousands of satisfied customers every year, offering not just cars, but unforgettable experiences on the roads of Moldova.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzY2OTcxNTczfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Office"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[#FE5001] rounded-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">
              {language === 'ro' && 'Valorile noastre'}
              {language === 'ru' && 'Наши ценности'}
              {language === 'en' && 'Our Values'}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#FE5001] to-[#E54801] rounded-xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title[language]}</h3>
                <p className="text-gray-600">{value.desc[language]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-[#FE5001] to-[#E54801] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/90">{stat.label[language]}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">
              {language === 'ro' && 'Echipa noastră'}
              {language === 'ru' && 'Наша команда'}
              {language === 'en' && 'Our Team'}
            </h2>
            <p className="text-gray-600 text-lg">
              {language === 'ro' && 'Profesioniști dedicați pentru experiența ta perfectă'}
              {language === 'ru' && 'Преданные профессионалы для вашего идеального опыта'}
              {language === 'en' && 'Dedicated professionals for your perfect experience'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <img
              src="https://images.unsplash.com/photo-1761231448758-d981d9cc88c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjByZW50YWwlMjB0ZWFtfGVufDF8fHx8MTc2NzAxNTU5NXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Team"
              className="rounded-2xl shadow-2xl mb-8"
            />
            <p className="text-gray-600 text-lg">
              {language === 'ro' &&
                'Echipa noastră de specialiști este disponibilă 24/7 pentru a vă asigura cea mai bună experiență de închiriere auto. Cu ani de experiență și pasiune pentru automobil, suntem aici să vă ajutăm la fiecare pas.'}
              {language === 'ru' &&
                'Наша команда специалистов доступна 24/7, чтобы обеспечить вам лучший опыт аренды автомобилей. С годами опыта и страстью к автомобилям, мы здесь, чтобы помочь вам на каждом шагу.'}
              {language === 'en' &&
                'Our team of specialists is available 24/7 to ensure you have the best car rental experience. With years of experience and passion for cars, we are here to help you every step of the way.'}
            </p>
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