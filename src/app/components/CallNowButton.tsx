import { useState } from 'react';
import { Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

export function CallNowButton() {
  const { language } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [showMobileModal, setShowMobileModal] = useState(false);

  const contacts = [
    {
      name: 'Phone',
      label: {
        ro: 'Sună pe Telefon',
        ru: 'Звонок по телефону',
        en: 'Call Phone'
      },
      icon: <Phone className="w-6 h-6" />,
      color: '#000000',
      link: 'tel:+37368123456',
    },
    {
      name: 'WhatsApp',
      label: {
        ro: 'Sună pe WhatsApp',
        ru: 'Звонок в WhatsApp',
        en: 'Call on WhatsApp'
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      ),
      color: '#25D366',
      link: 'https://wa.me/37368123456',
    },
    {
      name: 'Telegram',
      label: {
        ro: 'Sună pe Telegram',
        ru: 'Звонок в Telegram',
        en: 'Call on Telegram'
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
        </svg>
      ),
      color: '#0088cc',
      link: 'https://t.me/rentautopark',
    },
    {
      name: 'Viber',
      label: {
        ro: 'Sună pe Viber',
        ru: 'Звонок в Viber',
        en: 'Call on Viber'
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M11.398.002C9.473.028 5.331.344 3.014 2.467 1.294 4.177.693 6.698.623 9.82c-.06 3.11-.13 8.95 5.5 10.541v2.42s-.038.97.602 1.17c.79.25 1.24-.499 1.99-1.299l1.4-1.58c3.85.32 6.8-.419 7.14-.529.78-.25 5.181-.811 5.901-6.652.74-6.031-.36-9.831-2.34-11.551l-.01-.002c-.6-.55-3-2.3-8.37-2.32 0 0-.396-.025-1.038-.016zm.067 1.697c.545-.003.88.02.88.02 4.54.01 6.711 1.38 7.221 1.84 1.67 1.429 2.528 4.856 1.9 9.892-.6 4.88-4.17 5.19-4.83 5.4-.28.09-2.88.73-6.152.52 0 0-2.439 2.941-3.199 3.701-.12.13-.26.17-.35.15-.13-.03-.17-.19-.16-.41l.02-4.019c-4.771-1.32-4.491-6.302-4.441-8.902.06-2.6.55-4.732 2-6.172 1.957-1.77 5.475-2.01 7.11-2.02zm.36 2.6a.299.299 0 0 0-.3.299.3.3 0 0 0 .3.3 5.631 5.631 0 0 1 4.03 1.59 5.458 5.458 0 0 1 1.591 3.96.3.3 0 0 0 .3.3.3.3 0 0 0 .299-.3 6.014 6.014 0 0 0-1.769-4.34 6.234 6.234 0 0 0-4.451-1.769zm-3.954.69a.955.955 0 0 0-.615.12h-.012c-.41.24-.788.54-1.148.94-.27.32-.421.639-.461.949a1.24 1.24 0 0 0 .05.541l.02.01a13.722 13.722 0 0 0 1.2 2.6 15.383 15.383 0 0 0 2.32 3.171l.03.04.04.03.03.03.03.03a15.603 15.603 0 0 0 3.2 2.33c1.32.72 2.1 1.06 2.65 1.2v.01c.13.04.24.06.33.06a1.25 1.25 0 0 0 .84-.35 1.72 1.72 0 0 0 .16-.14c.39-.41.719-.849.97-1.289v-.01a.571.571 0 0 0-.12-.73l-2.26-1.699a.63.63 0 0 0-.75.06l-1 .75a.301.301 0 0 1-.32.03c-.319-.129-1.229-.58-2.3-1.648-1.068-1.07-1.518-1.98-1.648-2.299a.299.299 0 0 1 .03-.32l.747-.999a.632.632 0 0 0 .061-.751L8.323 5.612a.634.634 0 0 0-.533-.334zm3.613 1.249a.297.297 0 0 0-.299.3.3.3 0 0 0 .3.299 3.734 3.734 0 0 1 2.65 1.05 3.553 3.553 0 0 1 1.06 2.58.3.3 0 0 0 .3.3.3.3 0 0 0 .299-.3 4.105 4.105 0 0 0-1.219-2.98 4.333 4.333 0 0 0-3.061-1.219zm.33 1.989a.299.299 0 0 0-.3.3.3.3 0 0 0 .3.3 1.765 1.765 0 0 1 1.25.53c.33.33.5.73.51 1.2a.3.3 0 0 0 .3.299.3.3 0 0 0 .3-.3 2.264 2.264 0 0 0-.661-1.579 2.326 2.326 0 0 0-1.649-.69z"/>
        </svg>
      ),
      color: '#7360F2',
      link: 'viber://chat?number=%2B37368123456',
    },
  ];

  const callNowText = {
    ro: 'Sună acum',
    ru: 'Позвонить',
    en: 'Call now'
  };

  return (
    <>
      {/* Desktop Version - Hover Expand */}
      <div 
        className="hidden sm:block relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Main Button - Hidden when hovered */}
        <AnimatePresence>
          {!isHovered && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <Button className="bg-white hover:bg-gray-100 text-[#FE5001] border-2 border-white h-[44px] sm:h-[46px] md:h-[48px] w-full sm:w-auto sm:min-w-[150px] px-[28px] sm:px-[32px] text-[15px] sm:text-[15px] md:text-[16px] font-semibold flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {callNowText[language as keyof typeof callNowText]}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expanded Contact Options - Desktop */}
        <AnimatePresence>
          {isHovered && (
            <div className="absolute top-0 left-0 flex flex-row items-center gap-2">
              {contacts.map((contact, index) => (
                <motion.a
                  key={contact.name}
                  href={contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8, x: -10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: -10 }}
                  transition={{ 
                    delay: index * 0.05,
                    duration: 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg"
                    style={{ 
                      backgroundColor: contact.color,
                      boxShadow: `0 4px 20px ${contact.color}40`
                    }}
                  >
                    {contact.icon}
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    {contact.name}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Version - Click to Open Modal */}
      <div className="sm:hidden">
        <Button 
          onClick={() => setShowMobileModal(true)}
          className="bg-white hover:bg-gray-100 text-[#FE5001] border-2 border-white h-[44px] w-full px-[28px] text-[15px] font-semibold flex items-center gap-2 justify-center"
        >
          <Phone className="w-4 h-4" />
          {callNowText[language as keyof typeof callNowText]}
        </Button>
      </div>

      {/* Mobile Modal */}
      <Dialog open={showMobileModal} onOpenChange={setShowMobileModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-xl">
              {callNowText[language as keyof typeof callNowText]}
            </DialogTitle>
          </DialogHeader>
          
          <div className="flex flex-col gap-3 mt-4">
            {contacts.map((contact) => (
              <a
                key={contact.name}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowMobileModal(false)}
                className="flex items-center gap-4 p-4 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{ 
                  backgroundColor: contact.color,
                  boxShadow: `0 2px 10px ${contact.color}40`
                }}
              >
                <div className="text-white">
                  {contact.icon}
                </div>
                <span className="text-white font-medium text-base">
                  {contact.label[language as keyof typeof contact.label]}
                </span>
              </a>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}