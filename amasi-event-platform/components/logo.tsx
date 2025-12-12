'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps extends React.SVGAttributes<SVGElement> {
  variant?: 'full' | 'icon' | 'text';
  theme?: 'light' | 'dark' | 'color';
}

export function Logo({
  className,
  variant = 'full',
  theme = 'color',
  ...props
}: LogoProps) {
  // AMASI colors
  const primaryColor = theme === 'light' ? '#ffffff' : theme === 'dark' ? '#0f172a' : '#0f766e';
  const accentColor = theme === 'light' ? '#ffffff' : theme === 'dark' ? '#0f172a' : '#14b8a6';

  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn('h-8 w-8', className)}
        {...props}
      >
        {/* Stylized medical cross / surgical instrument shape */}
        <rect
          x="8"
          y="18"
          width="32"
          height="12"
          rx="2"
          fill={primaryColor}
        />
        <rect
          x="18"
          y="8"
          width="12"
          height="32"
          rx="2"
          fill={primaryColor}
        />
        <circle cx="24" cy="24" r="6" fill={accentColor} />
        <circle cx="24" cy="24" r="3" fill="white" />
      </svg>
    );
  }

  if (variant === 'text') {
    return (
      <span
        className={cn(
          'font-bold tracking-tight',
          theme === 'color' ? 'text-primary' : theme === 'light' ? 'text-white' : 'text-foreground',
          className
        )}
        {...(props as React.HTMLAttributes<HTMLSpanElement>)}
      >
        AMASI
      </span>
    );
  }

  // Full logo (icon + text)
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10"
        {...props}
      >
        {/* Stylized medical cross / surgical instrument shape */}
        <rect
          x="8"
          y="18"
          width="32"
          height="12"
          rx="2"
          fill={primaryColor}
        />
        <rect
          x="18"
          y="8"
          width="12"
          height="32"
          rx="2"
          fill={primaryColor}
        />
        <circle cx="24" cy="24" r="6" fill={accentColor} />
        <circle cx="24" cy="24" r="3" fill="white" />
      </svg>
      <div className="flex flex-col">
        <span
          className={cn(
            'text-xl font-bold tracking-tight leading-none',
            theme === 'color' ? 'text-primary' : theme === 'light' ? 'text-white' : 'text-foreground'
          )}
        >
          AMASI
        </span>
        <span
          className={cn(
            'text-[10px] tracking-wider uppercase',
            theme === 'color' || theme === 'dark'
              ? 'text-muted-foreground'
              : 'text-white/70'
          )}
        >
          Events Platform
        </span>
      </div>
    </div>
  );
}

// Alternative compact logo for sidebar
export function LogoCompact({
  className,
  theme = 'color',
  ...props
}: Omit<LogoProps, 'variant'>) {
  const primaryColor = theme === 'light' ? '#ffffff' : theme === 'dark' ? '#0f172a' : '#0f766e';
  const accentColor = theme === 'light' ? '#ffffff' : theme === 'dark' ? '#0f172a' : '#14b8a6';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-10 w-10', className)}
      {...props}
    >
      {/* Rounded square with medical symbol */}
      <rect width="40" height="40" rx="10" fill={primaryColor} />
      <rect x="11" y="17" width="18" height="6" rx="1" fill="white" />
      <rect x="17" y="11" width="6" height="18" rx="1" fill="white" />
      <circle cx="20" cy="20" r="3" fill={accentColor} />
    </svg>
  );
}
