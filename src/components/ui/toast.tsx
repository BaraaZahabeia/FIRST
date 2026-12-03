import * as React from 'react';
import { cn } from '@/lib/utils';

interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Toast({ className, ...props }: ToastProps) {
  return (
    <div
      className={cn('bg-charcoal text-white rounded-lg p-4 shadow-lg border-none', className)}
      {...props}
    />
  );
}
