'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  `inline-flex items-center rounded-full border font-medium transition-colors
   focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2`,
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground',
        outline: 'text-foreground border-border',
        // Soft variants (subtle backgrounds)
        'soft-primary': 'border-primary/20 bg-primary/10 text-primary',
        'soft-secondary': 'border-secondary bg-secondary/50 text-secondary-foreground',
        'soft-destructive': 'border-destructive/20 bg-destructive/10 text-destructive',
        // Status variants
        success: 'border-transparent bg-success-500 text-white',
        'soft-success': 'border-success-200 bg-success-50 text-success-700 dark:border-success-500/20 dark:bg-success-500/10 dark:text-success-400',
        warning: 'border-transparent bg-warning-500 text-black',
        'soft-warning': 'border-warning-200 bg-warning-50 text-warning-700 dark:border-warning-500/20 dark:bg-warning-500/10 dark:text-warning-400',
        error: 'border-transparent bg-error-500 text-white',
        'soft-error': 'border-error-200 bg-error-50 text-error-700 dark:border-error-500/20 dark:bg-error-500/10 dark:text-error-400',
        info: 'border-transparent bg-info-500 text-white',
        'soft-info': 'border-info-200 bg-info-50 text-info-700 dark:border-info-500/20 dark:bg-info-500/10 dark:text-info-400',
        // Premium
        premium: 'border-primary/30 bg-gradient-to-r from-primary/20 to-primary/10 text-primary',
        gold: 'border-amasi-gold-300 bg-gradient-to-r from-amasi-gold-100 to-amasi-gold-50 text-amasi-gold-700',
      },
      size: {
        default: 'px-2.5 py-0.5 text-xs',
        sm: 'px-2 py-0.5 text-2xs',
        lg: 'px-3 py-1 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode;
  dot?: boolean;
  dotColor?: string;
}

function Badge({
  className,
  variant,
  size,
  icon,
  dot,
  dotColor,
  children,
  ...props
}: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            'mr-1.5 h-1.5 w-1.5 rounded-full',
            dotColor || 'bg-current'
          )}
        />
      )}
      {icon && <span className="mr-1">{icon}</span>}
      {children}
    </div>
  );
}

// Status Badge - specialized for common statuses
interface StatusBadgeProps {
  status: string;
  className?: string;
}

function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig: Record<
    string,
    { variant: VariantProps<typeof badgeVariants>['variant']; label: string; dot?: boolean }
  > = {
    // Dispatch statuses
    pending: { variant: 'soft-warning', label: 'Pending', dot: true },
    ready: { variant: 'soft-info', label: 'Ready', dot: true },
    dispatched: { variant: 'soft-primary', label: 'Dispatched', dot: true },
    delivered: { variant: 'soft-success', label: 'Delivered', dot: true },
    rto: { variant: 'soft-error', label: 'RTO', dot: true },
    'in transit': { variant: 'soft-info', label: 'In Transit', dot: true },
    // Event statuses
    draft: { variant: 'secondary', label: 'Draft' },
    published: { variant: 'soft-success', label: 'Published' },
    ongoing: { variant: 'soft-primary', label: 'Ongoing', dot: true },
    completed: { variant: 'soft-success', label: 'Completed' },
    archived: { variant: 'outline', label: 'Archived' },
    // Boolean statuses
    yes: { variant: 'soft-success', label: 'Yes' },
    no: { variant: 'soft-error', label: 'No' },
    true: { variant: 'soft-success', label: 'Yes' },
    false: { variant: 'soft-error', label: 'No' },
    // Generic
    active: { variant: 'soft-success', label: 'Active', dot: true },
    inactive: { variant: 'outline', label: 'Inactive' },
    // Participant roles
    delegate: { variant: 'secondary', label: 'Delegate' },
    faculty: { variant: 'soft-primary', label: 'Faculty' },
    organizer: { variant: 'premium', label: 'Organizer' },
    vip: { variant: 'gold', label: 'VIP' },
    sponsor: { variant: 'gold', label: 'Sponsor' },
    // Check-in
    'checked-in': { variant: 'soft-success', label: 'Checked In', dot: true },
    'not-checked-in': { variant: 'outline', label: 'Not Checked In' },
    // Match status
    matched: { variant: 'soft-success', label: 'Matched' },
    'not matched': { variant: 'soft-error', label: 'Not Matched' },
  };

  const normalizedStatus = status.toLowerCase().trim();
  const config = statusConfig[normalizedStatus] || {
    variant: 'outline' as const,
    label: status,
  };

  return (
    <Badge
      variant={config.variant}
      dot={config.dot}
      className={className}
    >
      {config.label}
    </Badge>
  );
}

export { Badge, StatusBadge, badgeVariants };
