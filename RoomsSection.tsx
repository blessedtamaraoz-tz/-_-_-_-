'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView, useAnimation } from 'framer-motion';
import {
  Users,
  Bed,
  Coffee,
  Bath,
  Tv,
  ChefHat,
  Flame,
  DoorOpen,
  Sun,
  Home,
  TreePine,
  ChevronDown,
  X,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import Lightbox from './Lightbox';

const commonAmenities = [
  { icon: ChefHat, label: 'Плита' },
  { icon: Coffee, label: 'Чайник' },
  { icon: Flame, label: 'Микроволновка' },
  { icon: ChefHat, label: 'Холодильник' },
  { icon: ChefHat, label: 'Посуда' },
  { icon: Bath, label: 'Душ / санузел' },
  { icon: Bath, label: 'Горячая вода' },
  { icon: Bed, label: 'Постельное бельё' },
  { icon: Bath, label: 'Полотенца' },
  { icon: Tv, label: 'Телевизор' },
];

interface Room {
  id: string;
  name: string;
  floor: string;
  guests: number;
  features: { icon: typeof Users; label: string }[];
  images: string[];
  description: string;
  isSeparate?: boolean;
}

const rooms: Room[] = [
  {
    id: 'room-1',
    name: 'Номер 1',
    floor: 'Второй этаж',
    guests: 3,
    features: [
      { icon: Sun, label: 'Балкон' },
      { icon: Users, label: 'До 3 гостей' },
      { icon: Bed, label: 'Кровать' },
    ],
    images: [
      'https://i.ibb.co/XxYx5ygG/3.jpg',
    ],
    description:
      'Уютный номер на втором этаже с балконом и панорамным видом на реку Катунь и горы. Идеален для пары или небольшой семьи. В окно — бирюзовая вода и зелёные берега. Утром можно пить чай на балконе, слушая шум реки.',
  },
  {
    id: 'room-2',
    name: 'Номер 2',
    floor: 'Второй этаж',
    guests: 4,
    features: [
      { icon: Sun, label: 'Балкон' },
      { icon: Users, label: 'До 4 гостей' },
      { icon: Bed, label: 'Кровать + диван' },
    ],
    images: [
      'https://i.ibb.co/twy7gqvV/4.jpg',
    ],
    description:
      'Просторный номер на втором этаже с балконом и видом на Катунь и горы. Рассчитан на семью или компанию до 4 человек. Кровать и раскладной диван, полная кухня и всё необходимое для комфортного отдыха.',
  },
  {
    id: 'room-3',
    name: 'Номер 3',
    floor: 'Первый этаж',
    guests: 4,
    features: [
      { icon: DoorOpen, label: 'Отдельный вход' },
      { icon: Users, label: 'До 4 гостей' },
      { icon: Bed, label: 'Кровать + диван' },
    ],
    images: [
      'https://i.ibb.co/k6mCK9bZ/1.jpg',
    ],
    description:
      'Номер на первом этаже с отдельным входом — максимальная автономность. Без балкона, но с полноценным кухонным уголком и всем оборудованием. Подходит для тех, кто ценит приватность и удобство.',
  },
  {
    id: 'separate-house',
    name: 'Отдельный домик',
    floor: 'На территории',
    guests: 4,
    features: [
      { icon: Home, label: 'Отдельное строение' },
      { icon: Users, label: 'До 4 гостей' },
      { icon: TreePine, label: 'Своя беседка' },
    ],
    images: [
      'https://i.ibb.co/XZX24zVK/7000.jpg',
    ],
    description:
      'Отдельный деревянный домик на территории — для тех, кто хочет полного уединения. Своя беседка, свой мангал, свой кусочек тишины. Внутри — всё необходимое для 4 гостей: кухня, санузел, комфортные спальные места. Идеально для пары или семьи, которая хочет отдохнуть по-настоящему далеко от всех.',
    isSeparate: true,
  },
];

function RoomCard({ room, index }: { room: Room; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) controls.start('visible');
  }, [isInView, controls]);

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] } },
        }}
        className={`group relative rounded-2xl overflow-hidden bg-white shadow-[0_4px_30px_rgba(26,60,42,0.08)] hover:shadow-[0_8px_40px_rgba(26,60,42,0.14)] transition-all duration-500 hover:-translate-y-1 flex flex-col ${
          room.isSeparate ? 'md:col-span-2 lg:col-span-1' : ''
        }`}
      >
        {/* Separate house badge */}
        {room.isSeparate && (
          <div className="absolute top-4 left-4 z-10 bg-forest text-white text-xs font-medium px-3 py-1.5 rounded-full tracking-wide">
            Уединённый
          </div>
        )}

        {/* Image */}
        <div
          className="relative aspect-[4/3] overflow-hidden cursor-pointer flex-shrink-0"
          onClick={() => openLightbox(0)}
        >
          <img
            src={room.images[0]}
            alt={room.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-forest text-xs font-medium px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Фото 1/{room.images.length}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-heading text-xl sm:text-2xl text-forest">
                {room.name}
              </h3>
              <p className="text-text-muted text-sm mt-1">{room.floor}</p>
            </div>
            <div className="text-right">
              <p className="text-turquoise font-heading text-xl sm:text-2xl font-semibold">
                7 000 ₽
              </p>
              <p className="text-text-light text-xs">в сутки</p>
            </div>
          </div>

          {/* Feature chips */}
          <div className="flex flex-wrap gap-2 mb-4">
            {room.features.map((f) => (
              <span
                key={f.label}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-forest/5 text-forest"
              >
                <f.icon size={13} />
                {f.label}
              </span>
            ))}
          </div>

          {/* Spacer + Expand/collapse pushed to bottom */}
          <div className="mt-auto">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-turquoise text-sm font-medium hover:text-turquoise-dark transition-colors w-full justify-center py-2"
            >
              {expanded ? 'Свернуть' : 'Подробнее'}
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 border-t border-border-custom">
                    {/* Description */}
                    <p className="text-text-muted text-sm leading-relaxed mb-4">
                      {room.description}
                    </p>

                    {/* Amenities grid */}
                    <p className="text-xs font-medium text-forest uppercase tracking-wider mb-3">
                      Удобства
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {commonAmenities.map((a) => (
                        <div
                          key={a.label}
                          className="flex items-center gap-2 text-sm text-text-muted"
                        >
                          <div className="w-1 h-1 rounded-full bg-turquoise flex-shrink-0" />
                          {a.label}
                        </div>
                      ))}
                    </div>

                    {/* Photo gallery thumbnails */}
                    {room.images.length > 1 && (
                      <div className="mt-4 flex gap-2">
                        {room.images.map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => openLightbox(idx)}
                            className="relative w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden opacity-80 hover:opacity-100 transition-opacity border-2 border-transparent hover:border-turquoise"
                          >
                            <img
                              src={img}
                              alt={`${room.name} фото ${idx + 1}`}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      <Lightbox
        images={room.images}
        isOpen={lightboxOpen}
        initialIndex={lightboxIndex}
        altPrefix={room.name}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}

export default function RoomsSection() {
  return (
    <section id="rooms" className="py-6 sm:py-6 bg-cream-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-16">
          <ScrollReveal>
            <p className="text-turquoise text-sm tracking-[0.2em] uppercase mb-4 font-medium">
              Размещение
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-forest mb-4">
              Наши <span className="text-turquoise">номера</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto">
              Три номера в кедровом коттедже и отдельный домик — выберите то, что подходит именно вам
            </p>
          </ScrollReveal>
        </div>

        {/* Room cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}