'use client';

export default function SectionDivider({ variant = 'turquoise' }: { variant?: 'turquoise' | 'honey' | 'wave' }) {
  if (variant === 'wave') {
    return (
      <div className="relative h-12 sm:h-16 -mt-1">
        <svg
          className="absolute bottom-0 w-full"
          viewBox="0 0 1440 60"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0Z"
            className="fill-cream"
          />
        </svg>
      </div>
    );
  }

  const color = variant === 'turquoise' ? 'bg-turquoise/20' : 'bg-honey/20';

  return (
    <div className="flex items-center justify-center py-2">
      <div className={`h-px w-16 sm:w-24 ${color} rounded-full`} />
      <div className={`w-2 h-2 rounded-full ${color} mx-3 sm:mx-4`} />
      <div className={`h-px w-16 sm:w-24 ${color} rounded-full`} />
    </div>
  );
}