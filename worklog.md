---
Task ID: 1
Agent: Super Z (main)
Task: Build a landing page for guest house "На Набережной" in Chemal, Altai

Work Log:
- Initialized fullstack-dev environment (Next.js 16 + Tailwind CSS 4)
- Created custom color theme in globals.css: cream/cream-dark (background), turquoise (Katun accent), forest (taiga green), honey (cedar wood), text (warm dark gray)
- Set up Playfair Display (headings) + Inter (body) with Cyrillic support
- Built Navigation: fixed position, transparent → solid on scroll, mobile hamburger with animated overlay
- Built HeroSection: full-viewport with parallax background, gradient overlay, CTA with smooth scroll
- Built AboutSection: text block + 4-image atmospheric grid with scroll reveal
- Built RoomsSection: 4 room cards (3 in cottage + separate house) with expandable accordion, amenity lists, image lightbox, hover effects
- Built TerritorySection: dark green background, 6 amenity cards with icons, photo + grid layout, quiet promise badge
- Built PricesSection: 4 price cards, "Входит в стоимость" list, rules block, transparency note
- Built BookingSection: Telegram + phone contact buttons, 3-item FAQ accordion
- Built FooterSection: minimal with "Сделано с любовью к Алтаю"
- Built ScrollReveal: IntersectionObserver + Framer Motion wrapper (up/down/left/right)
- Built Lightbox: keyboard navigation, backdrop blur, image counter
- Built SectionDivider: decorative separators (line + wave)
- Applied all animations: parallax on hero, scroll reveal on sections, hover lift on cards, accordion expand/collapse
- Fixed bugs found by Agent Browser: replaced non-existent Balcony icon with Sun, removed stray Chinese characters

Stage Summary:
- All 7 sections render correctly: Hero, About, Rooms, Territory, Prices, Booking, Footer
- Mobile menu, room accordions, FAQ accordions all verified working
- No console errors, clean lint
- Responsive design: 1/2/3 column grid for rooms, mobile hamburger nav
- Stock Unsplash photos used as placeholders (easily replaceable)