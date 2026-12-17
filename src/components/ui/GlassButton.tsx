"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { clsx } from "clsx";
import { Loader2 } from "lucide-react";

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "destructive" | "glass";
  size?: "sm" | "md" | "lg" | "icon";
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({
    className,
    variant = "primary",
    size = "md",
    loading = false,
    iconLeft,
    iconRight,
    fullWidth = false,
    disabled,
    children,
    ...props
  }, ref) => {
    const baseClasses = "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variantClasses = {
      primary: "bg-primary text-white hover:bg-accent focus-visible:ring-accent",
      secondary: "bg-bg-surface text-text-main border border-border hover:bg-border focus-visible:ring-primary",
      ghost: "bg-transparent text-primary hover:bg-glass-bg focus-visible:ring-primary",
      destructive: "bg-destructive text-white hover:opacity-90 focus-visible:ring-destructive",
      glass: "glass text-text-main hover:glass-strong focus-visible:ring-accent",
    };

    const sizeClasses = {
      sm: "px-3 py-2 text-sm gap-1.5",
      md: "px-5 py-3 text-base gap-2",
      lg: "px-7 py-4 text-lg gap-2.5",
      icon: "p-3 rounded-xl",
    };

    const widthClass = fullWidth ? "w-full" : "";

    return (
      <button
        ref={ref}
        className={clsx(baseClasses, variantClasses[variant], sizeClasses[size], widthClass, className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <>
            {iconLeft && <span className="flex-shrink-0">{iconLeft}</span>}
            {children}
            {iconRight && <span className="flex-shrink-0">{iconRight}</span>}
          </>
        )}
      </button>
    );
  }
);

GlassButton.displayName = "GlassButton";