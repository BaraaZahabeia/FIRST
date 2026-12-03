import * as React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'success';
  className?: string;
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'bg-charcoal text-white',
    secondary: 'bg-gray-soft text-charcoal border border-border',
    success: 'bg-brand-yellow text-charcoal',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
