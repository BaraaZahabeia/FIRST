import { cn } from '@/lib/utils';

export function Badge({ className, variant = 'default', ...props }: React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'secondary' | 'success' }) {
  const variants = {
    default: 'bg-charcoal text-white',
    secondary: 'bg-gray-soft text-charcoal border border-border',
    success: 'bg-brand-yellow text-charcoal',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap font-playfair',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
