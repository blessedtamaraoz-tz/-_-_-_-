'use client';

import { useState } from 'react';
import { Phone, MessageCircle, ChevronDown, Fish, Baby, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const faqItems = [
  {
    question: 'Есть ли места для рыбалки рядом?',
    answer:
      'Да! Река Катунь — одно из лучших мест для рыбалки на Алтае. От нашего дома до берега буквально минута ходьбы. Хариус, таймён, ленок — всё это можно поймать прямо здесь. Макс подскажет удачные места и может посоветовать снасти.',
    icon: Fish,
  },
  {
    question: 'Можно ли с детьми?',
    answer:
      'Конечно! У нас качели (и детские, и взрослые), бассейн, безопасная территория с охраной. Многие гости приезжают с детьми — и возвращаются снова. Река рядом, но территория огорожена.',
    icon: Baby,
  },
  {
    question: 'Как добраться?',
    answer:
      'Чемал находится в 260 км от Горно-Алтайска. Можно доехать на машине по Чуйскому тракту (дорога отличная, асфальт). Есть рейсовые автобусы от Горно-Алтайска и Бийска. Макс отправит точные координаты и подскажет маршрут.',
    icon: MapPin,
  },
];

function FAQItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof faqItems)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border-custom last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 py-5 text-left group"
      >
        <div className="w-10 h-10 rounded-xl bg-turquoise-glow flex items-center justify-center flex-shrink-0 group-hover:bg-turquoise/20 transition-colors duration-300">
          <item.icon size={18} className="text-turquoise" />
        </div>
        <span className="flex-1 font-heading text-lg text-forest group-hover:text-turquoise transition-colors duration-300">
          {item.question}
        </span>
        <ChevronDown
          size={20}
          className={`text-text-light transition-transform duration-300 flex-shrink-0 ${
            isOpen ? 'rotate-180 text-turquoise' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-text-muted text-sm leading-relaxed pb-5 pl-14 pr-4">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BookingSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="booking" className="py-6 sm:py-6 bg-cream-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Contact info */}
          <div>
            <ScrollReveal>
              <p className="text-turquoise text-sm tracking-[0.2em] uppercase mb-4 font-medium">
                Бронирование
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-forest mb-6 leading-snug">
                Как <span className="text-turquoise">забронировать</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-text-muted text-base sm:text-lg leading-relaxed mb-8">
                Отвечу в течение дня. Макс — хозяин, отвечу на все вопросы,
                помогу выбрать номер, расскажу про маршруты.
              </p>
            </ScrollReveal>

            {/* Contact buttons */}
            <ScrollReveal delay={0.2}>
              <div className="space-y-4">
                <a
                  href="https://t.me/+79133140199"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-border-custom hover:border-turquoise/30 shadow-[0_2px_20px_rgba(26,60,42,0.06)] hover:shadow-[0_4px_30px_rgba(26,60,42,0.1)] transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-turquoise/10 flex items-center justify-center group-hover:bg-turquoise/20 transition-colors duration-300">
                    <MessageCircle size={24} className="text-turquoise" />
                  </div>
                  <div>
                    <p className="text-forest font-medium text-base">
                      Написать в Telegram
                    </p>
                    <p className="text-text-muted text-sm">
                      Быстрый ответ, можно прислать фото номеров
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+79133140199"
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-border-custom hover:border-turquoise/30 shadow-[0_2px_20px_rgba(26,60,42,0.06)] hover:shadow-[0_4px_30px_rgba(26,60,42,0.1)] transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-forest/5 flex items-center justify-center group-hover:bg-forest/10 transition-colors duration-300">
                    <Phone size={24} className="text-forest" />
                  </div>
                  <div>
                    <p className="text-forest font-heading text-2xl font-semibold tracking-wide">
                      +7 (913) 314-01-99
                    </p>
                    <p className="text-text-muted text-sm">
                      Позвонить (кликабельно на мобильных)
                    </p>
                  </div>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: FAQ */}
          <div>
            <ScrollReveal direction="right" delay={0.1}>
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-border-custom shadow-[0_2px_20px_rgba(26,60,42,0.06)]">
                <h3 className="font-heading text-2xl text-forest mb-6">
                  Частые вопросы
                </h3>
                <div>
                  {faqItems.map((item, i) => (
                    <FAQItem
                      key={i}
                      item={item}
                      isOpen={openFaq === i}
                      onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}