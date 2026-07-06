'use client';

import ScrollReveal from './ScrollReveal';

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80&auto=format&fit=crop',
    alt: 'Горные вершины Алтая',
  },
  {
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80&auto=format&fit=crop',
    alt: 'Закат над рекой',
  },
  {
    src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80&auto=format&fit=crop',
    alt: 'Катунь в окружении леса',
  },
  {
    src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80&auto=format&fit=crop',
    alt: 'Вечер у костра',
  },
];

export default function AboutSection() {
  return (
    <section className="py-6 sm:py-6 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
          <ScrollReveal>
            <p className="text-turquoise text-sm tracking-[0.2em] uppercase mb-4 font-medium">
              Добро пожаловать
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-forest mb-6 leading-snug">
              Место, где <span className="text-turquoise">Катунь</span> встречает тайгу
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-text-muted text-base sm:text-lg leading-relaxed font-sans">
              Мы в Чемале — прямо у реки. Первая линия: выходишь из калитки и через
              минуту уже берег. Наш коттедж построен из кедра — внутри пахнет хвоей,
              дышится легко. Здесь нет городской суеты: только горы, вода и тишина,
              которую хочется слушать бесконечно.
            </p>
          </ScrollReveal>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {photos.map((photo, i) => (
            <ScrollReveal
              key={photo.src}
              delay={i * 0.1}
              direction={i % 2 === 0 ? 'up' : 'up'}
            >
              <div className="group relative aspect-[4/5] sm:aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/10 transition-colors duration-500" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}