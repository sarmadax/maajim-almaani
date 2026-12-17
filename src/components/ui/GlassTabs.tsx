"use client";

import { forwardRef, HTMLAttributes } from "react";
import { clsx } from "clsx";

interface GlassTabsProps extends HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
}

interface GlassTabsListProps extends HTMLAttributes<HTMLDivElement> {}

interface GlassTabsTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  value: string;
  disabled?: boolean;
}

interface GlassTabsContentProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const GlassTabs = forwardRef<HTMLDivElement, GlassTabsProps>(
  ({ className, defaultValue, value, onValueChange, orientation = "horizontal", children, ...props }, ref) => {
    // This is a simplified version - in production you'd use Radix UI Tabs
    // For now, we'll use a simple state-based approach
    return (
      <div ref={ref} className={clsx("", className)} data-orientation={orientation} {...props}>
        {children}
      </div>
    );
  }
);

GlassTabs.displayName = "GlassTabs";

export const GlassTabsList = forwardRef<HTMLDivElement, GlassTabsListProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(
        "flex gap-1 p-1 bg-bg-surface rounded-xl",
        className
      )}
      role="tablist"
      aria-orientation="horizontal"
      {...props}
    >
      {children}
    </div>
  )
);

GlassTabsList.displayName = "GlassTabsList";

export const GlassTabsTrigger = forwardRef<HTMLButtonElement, GlassTabsTriggerProps>(
  ({ className, value, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      className={clsx(
        "px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        "text-text-muted",
        "data-[state=active]:glass data-[state=active]:text-text-main data-[state=active]:shadow-sm",
        "hover:not([data-state=active]):text-text-main",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      role="tab"
      aria-selected="false"
      aria-disabled={disabled}
      data-value={value}
      {...props}
    >
      {children}
    </button>
  )
);

GlassTabsTrigger.displayName = "GlassTabsTrigger";

export const GlassTabsContent = forwardRef<HTMLDivElement, GlassTabsContentProps>(
  ({ className, value, children, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx("mt-4 animate-fade-in", className)}
      role="tabpanel"
      data-value={value}
      {...props}
    >
      {children}
    </div>
  )
);

GlassTabsContent.displayName = "GlassTabsContent";