'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'default' | 'lg' | 'xl';
  variant?: 'default' | 'primary' | 'white';
}

const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className, size = 'default', variant = 'default', ...props }, ref) => {
    const sizeClasses = {
      sm: 'h-4 w-4 border-2',
      default: 'h-6 w-6 border-2',
      lg: 'h-8 w-8 border-3',
      xl: 'h-12 w-12 border-4',
    };

    const variantClasses = {
      default: 'border-muted-foreground/30 border-t-muted-foreground',
      primary: 'border-primary/30 border-t-primary',
      white: 'border-white/30 border-t-white',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'animate-spin rounded-full',
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Spinner.displayName = 'Spinner';

// Loading overlay for full page or section loading
interface LoadingOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  message?: string;
  variant?: 'page' | 'section' | 'inline';
}

const LoadingOverlay = React.forwardRef<HTMLDivElement, LoadingOverlayProps>(
  ({ className, message, variant = 'section', ...props }, ref) => {
    if (variant === 'inline') {
      return (
        <div
          ref={ref}
          className={cn('flex items-center justify-center gap-3 py-4', className)}
          {...props}
        >
          <Spinner variant="primary" />
          {message && <span className="text-sm text-muted-foreground">{message}</span>}
        </div>
      );
    }

    if (variant === 'page') {
      return (
        <div
          ref={ref}
          className={cn(
            'fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm',
            className
          )}
          {...props}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Spinner size="xl" variant="primary" />
              <div className="absolute inset-0 animate-ping">
                <div className="h-full w-full rounded-full border-4 border-primary/20" />
              </div>
            </div>
            {message && (
              <p className="text-sm font-medium text-muted-foreground animate-pulse">
                {message}
              </p>
            )}
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          'absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/60 backdrop-blur-[2px] rounded-lg',
          className
        )}
        {...props}
      >
        <div className="flex flex-col items-center gap-3">
          <Spinner size="lg" variant="primary" />
          {message && (
            <p className="text-sm font-medium text-muted-foreground">{message}</p>
          )}
        </div>
      </div>
    );
  }
);
LoadingOverlay.displayName = 'LoadingOverlay';

// Skeleton loader for content placeholders
interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = 'rectangular', ...props }, ref) => {
    const variantClasses = {
      text: 'h-4 w-full rounded',
      circular: 'rounded-full',
      rectangular: 'rounded',
      rounded: 'rounded-lg',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'animate-pulse bg-muted',
          variantClasses[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Skeleton.displayName = 'Skeleton';

// Skeleton card for loading states
const SkeletonCard = () => (
  <div className="rounded-xl border bg-card p-6 space-y-4">
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" variant="circular" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-1/3" variant="text" />
        <Skeleton className="h-3 w-1/2" variant="text" />
      </div>
    </div>
    <div className="space-y-2">
      <Skeleton className="h-4 w-full" variant="text" />
      <Skeleton className="h-4 w-4/5" variant="text" />
      <Skeleton className="h-4 w-3/5" variant="text" />
    </div>
  </div>
);

// Skeleton table row for table loading states
const SkeletonTableRow = ({ columns = 5 }: { columns?: number }) => (
  <tr className="border-b">
    {Array.from({ length: columns }).map((_, i) => (
      <td key={i} className="p-4">
        <Skeleton
          className={cn('h-4', i === 0 ? 'w-24' : i === columns - 1 ? 'w-16' : 'w-32')}
          variant="text"
        />
      </td>
    ))}
  </tr>
);

// Dots loading animation
const LoadingDots = ({ className }: { className?: string }) => (
  <span className={cn('inline-flex items-center gap-1', className)}>
    <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: '0ms' }} />
    <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: '150ms' }} />
    <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: '300ms' }} />
  </span>
);

export {
  Spinner,
  LoadingOverlay,
  Skeleton,
  SkeletonCard,
  SkeletonTableRow,
  LoadingDots,
};
