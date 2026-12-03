import { cn } from '@/lib/utils';

export function Input({ className, label, id, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-bold text-charcoal mb-1.5 font-playfair">
          {label}
        </label>
      )}
      <input
        id={id}
        type="text"
        className={cn(
          'flex h-11 w-full rounded-full border border-border bg-gray-soft px-5 py-2 text-charcoal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-all',
          className
        )}
        {...props}
      />
    </div>
  );
}
