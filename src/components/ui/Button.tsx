"use client";

import { cn } from "@/lib/utils/cn";
import { Slot } from "@radix-ui/react-slot";
import { forwardRef, type ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "cta";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading,
      asChild = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
          // Variants
          {
            "bg-alpine-green-700 text-white hover:bg-alpine-green-800 focus-visible:ring-alpine-green-500":
              variant === "primary",
            "bg-alpine-cream-300 text-alpine-green-800 hover:bg-alpine-cream-400 focus-visible:ring-alpine-cream-400":
              variant === "secondary",
            "border-2 border-alpine-green-700 text-alpine-green-700 hover:bg-alpine-green-50 focus-visible:ring-alpine-green-500":
              variant === "outline",
            "text-alpine-green-700 hover:bg-alpine-green-50 focus-visible:ring-alpine-green-500":
              variant === "ghost",
            "bg-orange-500 text-white hover:bg-orange-600 focus-visible:ring-orange-400 shadow-lg hover:shadow-xl":
              variant === "cta",
          },
          // Sizes
          {
            "text-sm px-3 py-1.5": size === "sm",
            "text-base px-5 py-2.5": size === "md",
            "text-lg px-7 py-3.5": size === "lg",
          },
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Loading...
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button };
