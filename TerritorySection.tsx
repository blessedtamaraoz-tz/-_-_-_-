'use client';

import {
  Flame,
  TreePine,
  Waves,
  Car,
  Shield,
  Baby,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const amenities = [
  { icon: Flame, label: 'Мангал у каждого номера', desc: 'Решётка и угли в наличии' },
  { icon: TreePine, label: 'Беседка у каждого номера', desc: 'Свое укрытие от солнца' },
  { icon: Waves, label: 'Общий бассейн', desc: 'Прохлада в жаркий день' },
  { icon: Baby, label: 'Качели', desc: 'Взрослые и детские' },
  { icon: Car, label: 'Парковка у ворот', desc: 'Бесплатно, для гостей' },
  { icon: Shield, label: 'Охрана', desc: 'Круглосуточная' },
];

export default function TerritorySection() {
  return (
    <section id="territory" className="py-6 sm:py-6 bg-forest-light relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L35 15L30 12L25 15Z' fill='%23ffffff' /%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-1">
          <ScrollReveal>
            <p className="text-turquoise-light text-sm tracking-[0.2em] uppercase mb-4 font-medium">
              Для вашего отдыха
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-white mb-4">
              Территория и удобства
            </h2>
          </ScrollReveal>
        </div>

        {/* Photo + amenities layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Photo */}
          <ScrollReveal direction="left">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src="https://i.ibb.co/dwZSDLJS/image.jpg"
                alt="Беседка и территория гостевого дома"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
            </div>
          </ScrollReveal>

          {/* Amenities grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {amenities.map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.08} direction="right">
                <div className="group flex items-start gap-4 p-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 hover:border-turquoise/40 transition-all duration-300">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-turquoise/20 flex items-center justify-center group-hover:bg-turquoise/30 transition-colors duration-300">
                    <item.icon size={20} className="text-turquoise-light" />
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-semibold mb-0.5">
                      {item.label}
                    </h4>
                    <p className="text-white/70 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Quiet promise */}
        <ScrollReveal delay={0.2}>
          <div className="mt-16 sm:mt-20 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-6 py-3">
              <Flame size={16} className="text-turquoise-light" />
              <p className="text-white/70 text-sm">
                У нас <span className="text-turquoise-light font-medium">тихо</span>. Никаких дискотек до утра.
                Семьи с детьми, пары и друзья, которые умеют отдыхать без шума — вот наши гости.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}