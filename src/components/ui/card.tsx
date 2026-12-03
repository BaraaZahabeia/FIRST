import { cn } from '@/lib/utils';

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('bg-white border border-border rounded-[32px] shadow-sm', className)}
      {...props}
    />
  );
}

export function CardImage({ className, ...props }: React.HTMLAttributes<HTMLImageElement>) {
  return (
    <img
      className={cn('w-full h-full object-cover rounded-[28px]', className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6', className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pt-0', className)} {...props} />;
}
