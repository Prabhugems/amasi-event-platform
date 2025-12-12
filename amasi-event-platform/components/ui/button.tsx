'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium
   transition-all duration-200 ease-out
   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background
   disabled:pointer-events-none disabled:opacity-50
   active:scale-[0.98]`,
  {
    variants: {
      variant: {
        default: `
          bg-primary text-primary-foreground shadow-sm
          hover:bg-primary/90 hover:shadow-md
          active:bg-primary/95
        `,
        destructive: `
          bg-destructive text-destructive-foreground shadow-sm
          hover:bg-destructive/90 hover:shadow-md
        `,
        outline: `
          border-2 border-input bg-background
          hover:bg-accent hover:text-accent-foreground hover:border-accent
        `,
        secondary: `
          bg-secondary text-secondary-foreground shadow-sm
          hover:bg-secondary/80
        `,
        ghost: `
          hover:bg-accent hover:text-accent-foreground
        `,
        link: `
          text-primary underline-offset-4
          hover:underline
        `,
        // Premium variants
        premium: `
          bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800
          text-white shadow-lg shadow-primary/25
          hover:shadow-xl hover:shadow-primary/30
          hover:from-primary-500 hover:via-primary-600 hover:to-primary-700
          active:from-primary-700 active:via-primary-800 active:to-primary-900
        `,
        success: `
          bg-success-600 text-white shadow-sm
          hover:bg-success-700 hover:shadow-md
        `,
        warning: `
          bg-warning-500 text-black shadow-sm
          hover:bg-warning-600 hover:shadow-md
        `,
        // Soft variants (lighter backgrounds)
        'soft-primary': `
          bg-primary/10 text-primary
          hover:bg-primary/20
        `,
        'soft-destructive': `
          bg-destructive/10 text-destructive
          hover:bg-destructive/20
        `,
        'soft-success': `
          bg-success-100 text-success-700
          hover:bg-success-200
        `,
        // Glass variant
        glass: `
          bg-white/10 text-white backdrop-blur-md border border-white/20
          hover:bg-white/20
        `,
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-12 rounded-xl px-6 text-base',
        xl: 'h-14 rounded-xl px-8 text-lg',
        icon: 'h-10 w-10',
        'icon-sm': 'h-8 w-8',
        'icon-lg': 'h-12 w-12',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      asChild = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';
    
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading...</span>
          </>
        ) : (
          <>
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
          </>
        )}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
