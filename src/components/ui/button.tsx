import * as React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : 'button';

    const variants = {
      primary: 'bg-brand-yellow text-charcoal font-bold rounded-full px-6 py-3 hover:opacity-90 transition-all active:scale-95 shadow-[0_4px_0_#0A0A0A]',
      secondary: 'bg-charcoal text-brand-yellow font-bold rounded-full px-6 py-3 hover:bg-brand-yellow hover:text-charcoal transition-all active:scale-95',
      outline: 'border-2 border-charcoal text-charcoal font-bold rounded-full px-6 py-3 hover:bg-charcoal hover:text-white transition-all active:scale-95',
      ghost: 'text-charcoal font-bold rounded-full px-6 py-3 hover:bg-gray-soft transition-all active:scale-95',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    return (
      <Comp
        className={cn(
          variants[variant],
          sizes[size],
          'flex items-center justify-center gap-2 whitespace-nowrap font-playfair',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
