"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label?: string;
  description?: string;
  error?: string;
  indeterminate?: boolean;
}

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, description, error, indeterminate, id, ...props }, ref) => {
  const generatedId = React.useId();
  const checkboxId = id || generatedId;

  const checkbox = (
    <CheckboxPrimitive.Root
      ref={ref}
      id={checkboxId}
      className={cn(
        "peer h-5 w-5 shrink-0 rounded-md border-2 border-slate-300",
        "ring-offset-white focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-teal-500 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600",
        "data-[state=checked]:text-white",
        "data-[state=indeterminate]:bg-teal-600 data-[state=indeterminate]:border-teal-600",
        "data-[state=indeterminate]:text-white",
        "transition-all duration-150",
        "hover:border-teal-400",
        "dark:border-slate-600 dark:ring-offset-slate-950",
        "dark:focus-visible:ring-teal-400",
        "dark:data-[state=checked]:bg-teal-500 dark:data-[state=checked]:border-teal-500",
        error && "border-red-500 focus-visible:ring-red-500",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className={cn(
          "flex items-center justify-center text-current",
          "animate-in zoom-in-50 duration-150"
        )}
      >
        {indeterminate ? (
          <Minus className="h-3.5 w-3.5 stroke-[3]" />
        ) : (
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );

  if (!label && !description) {
    return checkbox;
  }

  return (
    <div className="flex items-start gap-3">
      {checkbox}
      <div className="flex flex-col gap-0.5">
        {label && (
          <label
            htmlFor={checkboxId}
            className={cn(
              "text-sm font-medium leading-tight cursor-pointer",
              "text-slate-700 dark:text-slate-200",
              "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
              error && "text-red-600 dark:text-red-400"
            )}
          >
            {label}
          </label>
        )}
        {description && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {description}
          </span>
        )}
        {error && (
          <span className="text-xs text-red-500 dark:text-red-400">
            {error}
          </span>
        )}
      </div>
    </div>
  );
});
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

// Checkbox Group Component
interface CheckboxGroupProps {
  options: Array<{
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
  }>;
  value: string[];
  onChange: (value: string[]) => void;
  name?: string;
  error?: string;
  className?: string;
  orientation?: "horizontal" | "vertical";
}

const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  (
    {
      options,
      value,
      onChange,
      name,
      error,
      className,
      orientation = "vertical",
    },
    ref
  ) => {
    const handleChange = (optionValue: string, checked: boolean) => {
      if (checked) {
        onChange([...value, optionValue]);
      } else {
        onChange(value.filter((v) => v !== optionValue));
      }
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex gap-3",
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
          className
        )}
        role="group"
        aria-describedby={error ? `${name}-error` : undefined}
      >
        {options.map((option) => (
          <Checkbox
            key={option.value}
            id={`${name}-${option.value}`}
            label={option.label}
            description={option.description}
            checked={value.includes(option.value)}
            onCheckedChange={(checked) =>
              handleChange(option.value, checked === true)
            }
            disabled={option.disabled}
          />
        ))}
        {error && (
          <span
            id={`${name}-error`}
            className="text-xs text-red-500 dark:text-red-400"
          >
            {error}
          </span>
        )}
      </div>
    );
  }
);
CheckboxGroup.displayName = "CheckboxGroup";

export { Checkbox, CheckboxGroup };
