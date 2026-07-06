'use client';

import { Heart } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer className="bg-forest-dark py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Heart size={14} className="text-turquoise-light" />
            <p className="text-white/50 text-sm">
              Сделано с любовью к Алтаю
            </p>
          </div>

          <p className="text-white/30 text-sm">
            Гостевой дом «На Набережной» · Чемал, Алтай
          </p>

          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}