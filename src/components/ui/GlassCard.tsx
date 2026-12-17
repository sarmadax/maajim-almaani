"use client";

import { forwardRef, HTMLAttributes } from "react";
import { clsx } from "clsx";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "strong" | "hover";
  padding?: "none" | "sm" | "md" | "lg";
  hoverable?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = "default", padding = "md", hoverable = false, children, ...props }, ref) => {
    const baseClasses = "rounded-xl transition-all duration-300";
    
    const variantClasses = {
      default: "glass",
      strong: "glass-strong",
      hover: "glass hover:glass-strong hover:-translate-y-1",
    };

    const paddingClasses = {
      none: "",
      sm: "p-3 md:p-4",
      md: "p-5 md:p-6",
      lg: "p-6 md:p-8",
    };

    return (
      <div
        ref={ref}
        className={clsx(baseClasses, variantClasses[variant], paddingClasses[padding], hoverable && "cursor-pointer", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";

export const GlassCardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={clsx("border-b border-border pb-4 mb-4", className)} {...props}>
      {children}
    </div>
  )
);

GlassCardHeader.displayName = "GlassCardHeader";

export const GlassCardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={clsx("", className)} {...props}>
      {children}
    </div>
  )
);

GlassCardContent.displayName = "GlassCardContent";

export const GlassCardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={clsx("border-t border-border pt-4 mt-4 flex items-center gap-3", className)} {...props}>
      {children}
    </div>
  )
);

GlassCardFooter.displayName = "GlassCardFooter";