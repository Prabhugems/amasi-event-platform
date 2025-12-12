'use client';

import { Toaster as Sonner } from 'sonner';
import { useTheme } from 'next-themes';

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            'group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg group-[.toaster]:rounded-xl',
          description: 'group-[.toast]:text-muted-foreground',
          actionButton:
            'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:rounded-lg',
          cancelButton:
            'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground group-[.toast]:rounded-lg',
          success:
            'group-[.toaster]:bg-success-50 group-[.toaster]:text-success-900 group-[.toaster]:border-success-200 dark:group-[.toaster]:bg-success-500/10 dark:group-[.toaster]:text-success-400 dark:group-[.toaster]:border-success-500/20',
          error:
            'group-[.toaster]:bg-error-50 group-[.toaster]:text-error-900 group-[.toaster]:border-error-200 dark:group-[.toaster]:bg-error-500/10 dark:group-[.toaster]:text-error-400 dark:group-[.toaster]:border-error-500/20',
          warning:
            'group-[.toaster]:bg-warning-50 group-[.toaster]:text-warning-900 group-[.toaster]:border-warning-200 dark:group-[.toaster]:bg-warning-500/10 dark:group-[.toaster]:text-warning-400 dark:group-[.toaster]:border-warning-500/20',
          info:
            'group-[.toaster]:bg-info-50 group-[.toaster]:text-info-900 group-[.toaster]:border-info-200 dark:group-[.toaster]:bg-info-500/10 dark:group-[.toaster]:text-info-400 dark:group-[.toaster]:border-info-500/20',
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
