'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const HERO_IMG =
  'https://i.ibb.co/3yLMQsWJ/image.png';

export default function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      const scrolled = window.scrollY;
      parallaxRef.current.style.transform = `translateY(${scrolled * 0.35}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToRooms = () => {
    document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Parallax background */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 -top-[20%] -bottom-[20%] bg-cover bg-center bg-no-repeat will-change-transform"
        style={{ backgroundImage: `url('${HERO_IMG}')` }}
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest/50 via-forest/30 to-forest/70" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <motion.p
            className="text-white text-sm sm:text-base tracking-[0.3em] uppercase mb-4 sm:mb-6 font-sans font-medium [text-shadow:_0_1px_8px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Чемал, Алтай
          </motion.p>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-4 sm:mb-6 [text-shadow:_0_2px_12px_rgba(0,0,0,0.6),_0_0_40px_rgba(0,0,0,0.3)]">
            <span className="uppercase tracking-wider [-webkit-text-stroke:1px_rgba(255,255,255,0.3)]">Гостевой дом</span>
            <br />
            <span className="text-turquoise-light [text-shadow:_0_2px_12px_rgba(0,0,0,0.6),_0_0_40px_rgba(0,0,0,0.3)]">На Набережной</span>
          </h1>

          <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 font-sans leading-relaxed">
            Кедровый коттедж на первой линии Катуни.
            <br className="hidden sm:block" />
            Тишина, горы и звёзды.
          </p>

          <motion.button
            onClick={scrollToRooms}
            className="group inline-flex items-center gap-3 bg-turquoise hover:bg-turquoise-dark text-white px-8 py-4 rounded-full text-base sm:text-lg font-medium transition-all duration-300 shadow-lg shadow-turquoise/25 hover:shadow-xl hover:shadow-turquoise/30 hover:-translate-y-0.5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            Смотреть номера
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-white/60" />
        </div>
      </motion.div>
    </section>
  );
}