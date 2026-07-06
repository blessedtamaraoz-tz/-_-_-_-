import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Гостевой дом «На Набережной» | Чемал, Алтай",
  description:
    "Кедровый коттедж на первой линии реки Катунь в Чемале. Тишина, горы, звёзды. Три номера в коттедже и отдельный домик для уединённого отдыха.",
  keywords: [
    "гостевой дом Чемал",
    "Алтай",
    "Катунь",
    "кедровый коттедж",
    "отдых на Алтае",
    "Чемал жильё",
    "река Катунь",
  ],
  openGraph: {
    title: "Гостевой дом «На Набережной» | Чемал",
    description:
      "Кедровый коттедж на первой линии Катуни. Тишина, горы и звёзды.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}