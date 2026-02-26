import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import tireImage from 'figma:asset/32b1aa55adfe6667b1b66f2064776f17779e4f4d.png';

export function HowItWorksSection() {
  const { language } = useLanguage();

  return (
    <section className="relative py-16 sm:py-20 md:py-24 lg:py-28 bg-white overflow-hidden">
      {/* Pink/Orange Gradient Background */}
      <div className="absolute left-0 top-0 w-full h-full pointer-events-none opacity-35">
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1365 820\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(68.25 0 0 41 682.5 410)\\'><stop stop-color=\\'rgba(254,80,1,0.52)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(254,80,1,0)\\' offset=\\'1\\'/></radialGradient></defs></svg>')"
          }} 
        />
      </div>

      {/* Background Text "RENTAUTOPARK" */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none overflow-hidden">
        <p className="text-[180px] sm:text-[240px] md:text-[300px] lg:text-[360px] font-black text-[#222] whitespace-nowrap">
          RENTAUTOPARK
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-[20px] sm:px-[30px] md:px-[40px] relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center mb-16 sm:mb-20 md:mb-24"
        >
          <h2 className="font-bold text-[36px] sm:text-[42px] md:text-[48px] lg:text-[56px] leading-[1.2] text-[#222]">
            {language === 'ro' ? 'Pași Simpli Pentru Mașina Ta' : language === 'ru' ? 'Простые Шаги К Вашей Машине' : 'Simple Steps to Get the Car'}
          </h2>
        </motion.div>

        {/* HORIZONTAL ROAD LAYOUT - ZIGZAG */}
        <div className="relative max-w-[1200px] mx-auto py-12">
          
          {/* Steps Container */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4 relative">
            
            {/* Step 1 - SELECT (TOP) */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative flex flex-col items-center md:pt-0 md:pb-24"
            >
              {/* Tire + Text - TOP */}
              <div className="flex flex-row items-center gap-4 mb-12 order-1 md:order-1">
                <motion.img 
                  src={tireImage} 
                  alt="Tire" 
                  className="w-[60px] sm:w-[70px] h-auto flex-shrink-0"
                  style={{ transformOrigin: "center center" }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 0.34,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <h3 className="font-medium text-[28px] sm:text-[32px] md:text-[36px] leading-tight text-[#222]">
                  {language === 'ro' ? 'Alege' : language === 'ru' ? 'Выбери' : 'Select'}
                </h3>
              </div>

              {/* DOT 1 + LINIE + DOT 2 */}
              <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-[50%] w-[100%] h-[8px]">
                {/* DOT 1 - START (before line) */}
                <motion.div 
                  className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 z-20"
                  animate={{ 
                    opacity: [1, 0.3, 1],
                    scale: [1, 0.9, 1]
                  }}
                  transition={{ 
                    duration: 6.25, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="absolute inset-0 bg-[#FE5001] rounded-full shadow-[0_0_12px_4px_rgba(254,80,1,0.6)]" />
                </motion.div>

                {/* Road Lines - SHORTER */}
                <div className="absolute left-1/2 -translate-x-1/2 w-[70%] h-full flex flex-col justify-center gap-[2px]">
                  <div className="w-full h-[2px] bg-[#222]/30" />
                  <motion.div 
                    className="w-full h-[3px] overflow-hidden"
                    style={{
                      background: 'repeating-linear-gradient(to right, #FE5001 0px, #FE5001 10px, transparent 10px, transparent 20px)',
                      opacity: 0.4
                    }}
                    animate={{ 
                      backgroundPosition: ['0px 0px', '20px 0px']
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                  <div className="w-full h-[2px] bg-[#222]/30" />
                </div>

                {/* DOT 2 - after line (between Step 1 & Step 2) */}
                <motion.div 
                  className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 z-20"
                  animate={{ 
                    opacity: [1, 0.3, 1],
                    scale: [1, 0.9, 1]
                  }}
                  transition={{ 
                    duration: 6.25, 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5
                  }}
                >
                  <div className="absolute inset-0 bg-[#FE5001] rounded-full shadow-[0_0_12px_4px_rgba(254,80,1,0.6)]" />
                </motion.div>
              </div>
            </motion.div>

            {/* Step 2 - BOOK (BOTTOM) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative flex flex-col items-center md:pt-24 md:pb-0"
            >
              {/* Tire + Text - BOTTOM */}
              <div className="flex flex-row items-center gap-4 mt-12 order-2 md:order-2">
                <motion.img 
                  src={tireImage} 
                  alt="Tire" 
                  className="w-[60px] sm:w-[70px] h-auto flex-shrink-0"
                  style={{ transformOrigin: "center center" }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 0.34,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <h3 className="font-medium text-[28px] sm:text-[32px] md:text-[36px] leading-tight text-[#222]">
                  {language === 'ro' ? 'Închiriază' : language === 'ru' ? 'Арендуй' : 'Rent'}
                </h3>
              </div>

              {/* LINIE + DOT 3 */}
              <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-[50%] w-[100%] h-[8px]">
                {/* Road Lines - SHORTER */}
                <div className="absolute left-1/2 -translate-x-1/2 w-[70%] h-full flex flex-col justify-center gap-[2px]">
                  <div className="w-full h-[2px] bg-[#222]/30" />
                  <motion.div 
                    className="w-full h-[3px] overflow-hidden"
                    style={{
                      background: 'repeating-linear-gradient(to right, #FE5001 0px, #FE5001 10px, transparent 10px, transparent 20px)',
                      opacity: 0.4
                    }}
                    animate={{ 
                      backgroundPosition: ['0px 0px', '20px 0px']
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                  <div className="w-full h-[2px] bg-[#222]/30" />
                </div>

                {/* DOT 3 - after line (between Step 2 & Step 3) */}
                <motion.div 
                  className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 z-20"
                  animate={{ 
                    opacity: [1, 0.3, 1],
                    scale: [1, 0.9, 1]
                  }}
                  transition={{ 
                    duration: 6.25, 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 3
                  }}
                >
                  <div className="absolute inset-0 bg-[#FE5001] rounded-full shadow-[0_0_12px_4px_rgba(254,80,1,0.6)]" />
                </motion.div>
              </div>
            </motion.div>

            {/* Step 3 - DRIVE (TOP) */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative flex flex-col items-center md:pt-0 md:pb-24"
            >
              {/* Tire + Text - TOP */}
              <div className="flex flex-row items-center gap-4 mb-12 order-1 md:order-1">
                <motion.img 
                  src={tireImage} 
                  alt="Tire" 
                  className="w-[60px] sm:w-[70px] h-auto flex-shrink-0"
                  style={{ transformOrigin: "center center" }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 0.34,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <h3 className="font-medium text-[28px] sm:text-[32px] md:text-[36px] leading-tight text-[#222]">
                  {language === 'ro' ? 'Condu' : language === 'ru' ? 'Води' : 'Drive'}
                </h3>
              </div>

              {/* LINIE + DOT 4 */}
              <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-[50%] w-[100%] h-[8px]">
                {/* Road Lines - SHORTER */}
                <div className="absolute left-1/2 -translate-x-1/2 w-[70%] h-full flex flex-col justify-center gap-[2px]">
                  <div className="w-full h-[2px] bg-[#222]/30" />
                  <motion.div 
                    className="w-full h-[3px] overflow-hidden"
                    style={{
                      background: 'repeating-linear-gradient(to right, #FE5001 0px, #FE5001 10px, transparent 10px, transparent 20px)',
                      opacity: 0.4
                    }}
                    animate={{ 
                      backgroundPosition: ['0px 0px', '20px 0px']
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                  <div className="w-full h-[2px] bg-[#222]/30" />
                </div>

                {/* DOT 4 - after line (after Step 3) */}
                <motion.div 
                  className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 z-20"
                  animate={{ 
                    opacity: [1, 0.3, 1],
                    scale: [1, 0.9, 1]
                  }}
                  transition={{ 
                    duration: 6.25, 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 4.5
                  }}
                >
                  <div className="absolute inset-0 bg-[#FE5001] rounded-full shadow-[0_0_12px_4px_rgba(254,80,1,0.6)]" />
                </motion.div>
              </div>
            </motion.div>

            {/* Step 4 - RETURN (BOTTOM) - NO LINE */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative flex flex-col items-center md:pt-24 md:pb-0"
            >
              {/* Tire + Text - BOTTOM */}
              <div className="flex flex-row items-center gap-4 mt-12 order-2 md:order-2">
                <motion.img 
                  src={tireImage} 
                  alt="Tire" 
                  className="w-[60px] sm:w-[70px] h-auto flex-shrink-0"
                  style={{ transformOrigin: "center center" }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 0.34,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <h3 className="font-medium text-[28px] sm:text-[32px] md:text-[36px] leading-tight text-[#222]">
                  {language === 'ro' ? 'Returnează' : language === 'ru' ? 'Верни' : 'Return'}
                </h3>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}