import { cn } from '@/lib/utils';

const LogoMark = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="44" height="44" rx="14" fill="#FFD100" />
    <path d="M11 33Q11 9 22 9Q33 9 33 33" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 13L22 29L24 13" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 21L22 23L24 21" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 29Q17 27 19 29M25 29Q23 27 19 29" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17 35Q19 33 21 35Q23 33 25 35" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Logo({ size = 'md', className }: LogoProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className={cn('flex items-center gap-2.5 cursor-pointer select-none', className)}>
      <div className={sizes[size]}>
        <LogoMark />
      </div>
      <div>
        <div className="text-charcoal font-playfair font-bold text-xl tracking-tight leading-none">
          FIRST café
        </div>
        <div className="text-[9px] uppercase tracking-widest text-charcoal font-bold leading-none">
          HIGH STANDARDS
        </div>
      </div>
    </div>
  );
}

export default Logo;
