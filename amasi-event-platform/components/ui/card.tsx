'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const cardVariants = cva(
  'rounded-xl border bg-card text-card-foreground transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'border-border shadow-sm',
        elevated: 'border-border/50 shadow-soft hover:shadow-elevated',
        outline: 'border-2 border-border bg-transparent',
        filled: 'border-transparent bg-muted',
        glass: 'border-white/10 bg-white/5 backdrop-blur-xl',
        premium: `
          border-border/50 shadow-soft
          hover:shadow-elevated hover:border-primary/20
          relative overflow-hidden
          before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/5 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300
          hover:before:opacity-100
        `,
        interactive: `
          border-border/50 shadow-sm cursor-pointer
          hover:shadow-md hover:border-primary/30 hover:scale-[1.01]
          active:scale-[0.99]
        `,
      },
      padding: {
        none: 'p-0',
        sm: 'p-4',
        default: 'p-6',
        lg: 'p-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'default',
    },
  }
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padding, className }))}
      {...props}
    />
  )
);
Card.displayName = 'Card';

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-xl font-semibold leading-none tracking-tight', className)}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('', className)} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center pt-4', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

// Stats Card - specialized for dashboard stats
interface StatsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
}

const StatsCard = React.forwardRef<HTMLDivElement, StatsCardProps>(
  ({ className, title, value, description, icon, trend, variant = 'default', ...props }, ref) => {
    const variantStyles = {
      default: 'bg-card',
      primary: 'bg-primary/5 border-primary/20',
      success: 'bg-success-50 border-success-200 dark:bg-success-500/10 dark:border-success-500/20',
      warning: 'bg-warning-50 border-warning-200 dark:bg-warning-500/10 dark:border-warning-500/20',
      error: 'bg-error-50 border-error-200 dark:bg-error-500/10 dark:border-error-500/20',
    };

    const iconStyles = {
      default: 'bg-muted text-muted-foreground',
      primary: 'bg-primary/10 text-primary',
      success: 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400',
      warning: 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400',
      error: 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'relative rounded-xl border p-6 transition-all duration-300 hover:shadow-md',
          variantStyles[variant],
          className
        )}
        {...props}
      >
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight">{value}</span>
              {trend && (
                <span
                  className={cn(
                    'flex items-center text-xs font-medium',
                    trend.isPositive ? 'text-success-600' : 'text-error-600'
                  )}
                >
                  {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
                </span>
              )}
            </div>
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
          {icon && (
            <div className={cn('rounded-lg p-2.5', iconStyles[variant])}>
              {icon}
            </div>
          )}
        </div>
      </div>
    );
  }
);
StatsCard.displayName = 'StatsCard';

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  StatsCard,
  cardVariants,
};
