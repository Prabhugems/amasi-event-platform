"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  value?: number;
  max?: number;
  variant?: "default" | "success" | "warning" | "error" | "premium";
  size?: "sm" | "default" | "lg";
  showValue?: boolean;
  animated?: boolean;
  label?: string;
}

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(
  (
    {
      className,
      value = 0,
      max = 100,
      variant = "default",
      size = "default",
      showValue = false,
      animated = false,
      label,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const sizeClasses = {
      sm: "h-1.5",
      default: "h-2.5",
      lg: "h-4",
    };

    const variantClasses = {
      default: "bg-teal-600 dark:bg-teal-500",
      success: "bg-emerald-500 dark:bg-emerald-400",
      warning: "bg-amber-500 dark:bg-amber-400",
      error: "bg-red-500 dark:bg-red-400",
      premium: "bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500",
    };

    return (
      <div className={cn("w-full", className)}>
        {(label || showValue) && (
          <div className="flex justify-between mb-2 text-sm">
            {label && (
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {label}
              </span>
            )}
            {showValue && (
              <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                {Math.round(percentage)}%
              </span>
            )}
          </div>
        )}
        <ProgressPrimitive.Root
          ref={ref}
          className={cn(
            "relative overflow-hidden rounded-full",
            "bg-slate-200 dark:bg-slate-700",
            sizeClasses[size]
          )}
          {...props}
        >
          <ProgressPrimitive.Indicator
            className={cn(
              "h-full w-full flex-1 rounded-full transition-all duration-500 ease-out",
              variantClasses[variant],
              animated && "animate-pulse"
            )}
            style={{ transform: `translateX(-${100 - percentage}%)` }}
          />
        </ProgressPrimitive.Root>
      </div>
    );
  }
);
Progress.displayName = ProgressPrimitive.Root.displayName;

// Circular Progress Component
interface CircularProgressProps {
  value?: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  variant?: "default" | "success" | "warning" | "error" | "premium";
  showValue?: boolean;
  label?: string;
  className?: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  value = 0,
  max = 100,
  size = 80,
  strokeWidth = 8,
  variant = "default",
  showValue = true,
  label,
  className,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  const variantColors = {
    default: "stroke-teal-600 dark:stroke-teal-500",
    success: "stroke-emerald-500 dark:stroke-emerald-400",
    warning: "stroke-amber-500 dark:stroke-amber-400",
    error: "stroke-red-500 dark:stroke-red-400",
    premium: "stroke-teal-600 dark:stroke-teal-400",
  };

  return (
    <div className={cn("relative inline-flex flex-col items-center", className)}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
        style={{ filter: variant === "premium" ? "drop-shadow(0 0 8px rgba(20, 184, 166, 0.3))" : undefined }}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          fill="none"
          className="stroke-slate-200 dark:stroke-slate-700"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          className={cn(
            "transition-all duration-500 ease-out",
            variantColors[variant]
          )}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: offset,
          }}
        />
      </svg>
      {showValue && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ fontSize: size * 0.25 }}
        >
          <span className="font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      {label && (
        <span className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {label}
        </span>
      )}
    </div>
  );
};

// Step Progress Component
interface Step {
  label: string;
  description?: string;
  completed?: boolean;
  current?: boolean;
}

interface StepProgressProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

const StepProgress: React.FC<StepProgressProps> = ({
  steps,
  currentStep,
  className,
}) => {
  return (
    <div className={cn("flex items-center", className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;

        return (
          <React.Fragment key={index}>
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full",
                  "text-sm font-semibold transition-all duration-300",
                  "border-2",
                  isCompleted
                    ? "bg-teal-600 border-teal-600 text-white"
                    : isCurrent
                    ? "bg-white border-teal-600 text-teal-600 dark:bg-slate-950"
                    : "bg-white border-slate-300 text-slate-400 dark:bg-slate-950 dark:border-slate-600"
                )}
              >
                {isCompleted ? (
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <div className="mt-2 text-center">
                <span
                  className={cn(
                    "block text-sm font-medium",
                    isCompleted || isCurrent
                      ? "text-slate-900 dark:text-slate-100"
                      : "text-slate-500 dark:text-slate-400"
                  )}
                >
                  {step.label}
                </span>
                {step.description && (
                  <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {step.description}
                  </span>
                )}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-0.5 mx-4",
                  isCompleted
                    ? "bg-teal-600"
                    : "bg-slate-200 dark:bg-slate-700"
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export { Progress, CircularProgress, StepProgress };
