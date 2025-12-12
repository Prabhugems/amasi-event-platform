"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  AlertTriangle,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  cn(
    "relative w-full rounded-xl border p-4",
    "[&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4",
    "[&>svg+div]:translate-y-[-3px] [&:has(svg)]:pl-12"
  ),
  {
    variants: {
      variant: {
        default: cn(
          "bg-slate-50 border-slate-200 text-slate-800",
          "dark:bg-slate-900/50 dark:border-slate-800 dark:text-slate-200",
          "[&>svg]:text-slate-500 dark:[&>svg]:text-slate-400"
        ),
        info: cn(
          "bg-blue-50 border-blue-200 text-blue-800",
          "dark:bg-blue-950/30 dark:border-blue-900 dark:text-blue-200",
          "[&>svg]:text-blue-500 dark:[&>svg]:text-blue-400"
        ),
        success: cn(
          "bg-emerald-50 border-emerald-200 text-emerald-800",
          "dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-200",
          "[&>svg]:text-emerald-500 dark:[&>svg]:text-emerald-400"
        ),
        warning: cn(
          "bg-amber-50 border-amber-200 text-amber-800",
          "dark:bg-amber-950/30 dark:border-amber-900 dark:text-amber-200",
          "[&>svg]:text-amber-500 dark:[&>svg]:text-amber-400"
        ),
        error: cn(
          "bg-red-50 border-red-200 text-red-800",
          "dark:bg-red-950/30 dark:border-red-900 dark:text-red-200",
          "[&>svg]:text-red-500 dark:[&>svg]:text-red-400"
        ),
        premium: cn(
          "bg-gradient-to-r from-teal-50 to-cyan-50 border-teal-200 text-teal-800",
          "dark:from-teal-950/30 dark:to-cyan-950/30 dark:border-teal-800 dark:text-teal-200",
          "[&>svg]:text-teal-500 dark:[&>svg]:text-teal-400"
        ),
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const iconMap = {
  default: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
  premium: Info,
};

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  dismissible?: boolean;
  onDismiss?: () => void;
  icon?: React.ReactNode;
  showIcon?: boolean;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      variant = "default",
      dismissible,
      onDismiss,
      icon,
      showIcon = true,
      children,
      ...props
    },
    ref
  ) => {
    const [dismissed, setDismissed] = React.useState(false);

    if (dismissed) return null;

    const IconComponent = iconMap[variant || "default"];

    const handleDismiss = () => {
      setDismissed(true);
      onDismiss?.();
    };

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        {showIcon && (icon || <IconComponent className="h-5 w-5" />)}
        {children}
        {dismissible && (
          <button
            onClick={handleDismiss}
            className={cn(
              "absolute right-3 top-3 rounded-lg p-1.5",
              "text-current opacity-60 transition-opacity",
              "hover:opacity-100 focus:outline-none focus:ring-2",
              "focus:ring-current focus:ring-offset-2"
            )}
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
);
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn(
      "mb-1 font-semibold leading-tight tracking-tight",
      className
    )}
    {...props}
  />
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm [&_p]:leading-relaxed opacity-90", className)}
    {...props}
  />
));
AlertDescription.displayName = "AlertDescription";

// Inline Alert for form validation
interface InlineAlertProps {
  variant?: "error" | "warning" | "success" | "info";
  message: string;
  className?: string;
}

const InlineAlert: React.FC<InlineAlertProps> = ({
  variant = "error",
  message,
  className,
}) => {
  const colors = {
    error: "text-red-600 dark:text-red-400",
    warning: "text-amber-600 dark:text-amber-400",
    success: "text-emerald-600 dark:text-emerald-400",
    info: "text-blue-600 dark:text-blue-400",
  };

  const icons = {
    error: AlertCircle,
    warning: AlertTriangle,
    success: CheckCircle2,
    info: Info,
  };

  const Icon = icons[variant];

  return (
    <div className={cn("flex items-center gap-1.5 text-sm", colors[variant], className)}>
      <Icon className="h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
};

export { Alert, AlertTitle, AlertDescription, InlineAlert };
