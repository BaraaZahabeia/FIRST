const LogoMark = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="12" fill="#FFD100" />
    <path d="M10 30Q10 8 20 8Q30 8 30 30" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 12L20 26L22 12" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 19L20 21L22 19" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 26Q16 24 18 26M22 26Q20 24 18 26" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 32Q18 30 20 32Q22 30 24 32" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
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
    <div className={`flex items-center gap-2 cursor-pointer select-none ${className ?? ''}`}>
      <div className={sizes[size]}>
        <LogoMark />
      </div>
      <div>
        <div className="text-charcoal font-playfair font-bold text-xl tracking-tight leading-none">
          FIRST café
        </div>
        <div className="text-[10px] uppercase tracking-wider text-charcoal font-bold leading-none">
          HIGH STANDARDS
        </div>
      </div>
    </div>
  );
}

export default Logo;
