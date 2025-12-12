"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> & {
    variant?: "default" | "pills" | "underline" | "outline";
  }
>(({ className, variant = "default", ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center",
      {
        // Default variant - contained with background
        default: cn(
          "h-11 rounded-xl bg-slate-100 p-1.5",
          "dark:bg-slate-800/50"
        ),
        // Pills variant
        pills: "gap-2",
        // Underline variant
        underline: cn(
          "w-full justify-start gap-0 border-b border-slate-200",
          "dark:border-slate-700"
        ),
        // Outline variant
        outline: cn(
          "gap-0 border rounded-lg border-slate-200 p-1",
          "dark:border-slate-700"
        ),
      }[variant],
      className
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> & {
    variant?: "default" | "pills" | "underline" | "outline";
    badge?: string | number;
  }
>(({ className, variant = "default", badge, children, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap",
      "text-sm font-medium transition-all duration-200",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500",
      "focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      {
        // Default variant
        default: cn(
          "px-4 py-1.5 rounded-lg",
          "text-slate-600 dark:text-slate-400",
          "data-[state=active]:bg-white data-[state=active]:text-slate-900",
          "data-[state=active]:shadow-sm",
          "dark:data-[state=active]:bg-slate-900 dark:data-[state=active]:text-slate-50"
        ),
        // Pills variant
        pills: cn(
          "px-4 py-2 rounded-full",
          "text-slate-600 bg-slate-100",
          "hover:bg-slate-200 dark:text-slate-400 dark:bg-slate-800",
          "dark:hover:bg-slate-700",
          "data-[state=active]:bg-teal-600 data-[state=active]:text-white",
          "dark:data-[state=active]:bg-teal-500"
        ),
        // Underline variant
        underline: cn(
          "px-4 py-3 rounded-none border-b-2 border-transparent",
          "text-slate-600 dark:text-slate-400",
          "hover:text-slate-900 dark:hover:text-slate-200",
          "data-[state=active]:border-teal-600 data-[state=active]:text-teal-600",
          "dark:data-[state=active]:border-teal-400 dark:data-[state=active]:text-teal-400",
          "-mb-[2px]"
        ),
        // Outline variant
        outline: cn(
          "px-4 py-2 rounded-md",
          "text-slate-600 dark:text-slate-400",
          "data-[state=active]:bg-teal-50 data-[state=active]:text-teal-700",
          "data-[state=active]:border data-[state=active]:border-teal-200",
          "dark:data-[state=active]:bg-teal-900/20 dark:data-[state=active]:text-teal-400",
          "dark:data-[state=active]:border-teal-800"
        ),
      }[variant],
      className
    )}
    {...props}
  >
    {children}
    {badge !== undefined && (
      <span
        className={cn(
          "ml-2 min-w-[1.25rem] h-5 px-1.5 rounded-full text-xs font-semibold",
          "inline-flex items-center justify-center",
          "bg-slate-200 text-slate-700",
          "dark:bg-slate-700 dark:text-slate-300",
          "data-[state=active]:bg-teal-100 data-[state=active]:text-teal-700",
          "dark:data-[state=active]:bg-teal-900/30 dark:data-[state=active]:text-teal-300"
        )}
      >
        {badge}
      </span>
    )}
  </TabsPrimitive.Trigger>
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-4 ring-offset-white focus-visible:outline-none",
      "focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2",
      "dark:ring-offset-slate-950",
      "data-[state=inactive]:hidden",
      "animate-in fade-in-50 duration-200",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
