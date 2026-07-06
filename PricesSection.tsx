'use client';

import { Check, AlertCircle, Clock, CigaretteOff, Dog } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const includedItems = [
  'Постельное бельё',
  'Полотенца',
  'Посуда (полный набор)',
  'Мангал с решёткой и углями',
  'Беседка у номера',
  'Парковка у ворот',
  'Wi-Fi',
  'Бассейн (общий)',
];

const rules = [
  { icon: Clock, label: 'Заезд — с 14:00', detail: 'Выезд — до 12:00' },
  { icon: CigaretteOff, label: 'Курение', detail: 'Только на улице' },
  { icon: Dog, label: 'Животные', detail: 'По согласованию' },
];

const priceItems = [
  { name: 'Номер 1 (2 этаж, балкон)', guests: 'до 3', price: '7 000' },
  { name: 'Номер 2 (2 этаж, балкон)', guests: 'до 4', price: '7 000' },
  { name: 'Номер 3 (1 этаж, отд. вход)', guests: 'до 4', price: '7 000' },
  { name: 'Отдельный домик', guests: 'до 4', price: '7 000' },
];

export default function PricesSection() {
  return (
    <section id="prices" className="py-6 sm:py-6 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-16">
          <ScrollReveal>
            <p className="text-turquoise text-sm tracking-[0.2em] uppercase mb-4 font-medium">
              Прозрачные цены
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-forest mb-4">
              Цены и <span className="text-turquoise">условия</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto">
              Никаких скрытых платежей. Вы платите за номер — всё остальное уже включено.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Price cards */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {priceItems.map((item, i) => (
                <ScrollReveal key={item.name} delay={i * 0.08}>
                  <div className="group relative p-5 sm:p-6 rounded-2xl bg-white border border-border-custom hover:border-turquoise/30 shadow-[0_2px_20px_rgba(26,60,42,0.06)] hover:shadow-[0_4px_30px_rgba(26,60,42,0.1)] transition-all duration-300">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-heading text-lg text-forest leading-snug pr-2">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-text-light text-sm mb-3">до {item.guests} гостей</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-turquoise font-heading text-3xl font-semibold">
                        {item.price}
                      </span>
                      <span className="text-text-muted text-sm">₽ / сутки</span>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Included & Rules */}
          <div className="lg:col-span-2 space-y-6">
            {/* Included */}
            <ScrollReveal direction="right" delay={0.2}>
              <div className="p-6 rounded-2xl bg-forest text-white">
                <h3 className="font-heading text-xl mb-5 text-turquoise-light">
                  Входит в стоимость
                </h3>
                <div className="space-y-3">
                  {includedItems.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Check size={16} className="text-turquoise-light flex-shrink-0" />
                      <span className="text-white/80 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Rules */}
            <ScrollReveal direction="right" delay={0.3}>
              <div className="p-6 rounded-2xl bg-white border border-border-custom">
                <h3 className="font-heading text-xl mb-5 text-forest">
                  Правила проживания
                </h3>
                <div className="space-y-4">
                  {rules.map((rule) => (
                    <div key={rule.label} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-forest/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <rule.icon size={16} className="text-forest" />
                      </div>
                      <div>
                        <p className="text-forest text-sm font-medium">{rule.label}</p>
                        <p className="text-text-muted text-xs mt-0.5">{rule.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Transparency note */}
            <ScrollReveal direction="right" delay={0.4}>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-turquoise-glow border border-turquoise/20">
                <AlertCircle size={18} className="text-turquoise flex-shrink-0 mt-0.5" />
                <p className="text-forest text-sm leading-relaxed">
                  Дополнительных услуг, требующих оплаты, нет. Цена окончательная.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}