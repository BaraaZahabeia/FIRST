import * as React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  label?: string;
}

export function Input({ className, label, id, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-bold text-charcoal mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type="text"
        className={cn(
          'flex h-10 w-full rounded-lg border border-border bg-gray-soft px-4 py-2 text-charcoal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-all',
          className
        )}
        {...props}
      />
    </div>
  );
}
