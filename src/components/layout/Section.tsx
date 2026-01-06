import { cn } from "@/lib/utils/cn";
import { type HTMLAttributes, forwardRef } from "react";
import { Container } from "./Container";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  background?: "white" | "muted" | "primary" | "cream";
  padding?: "sm" | "md" | "lg" | "xl";
  container?: boolean;
  containerSize?: "sm" | "md" | "lg" | "xl" | "full";
}

const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      className,
      background = "white",
      padding = "lg",
      container = true,
      containerSize = "lg",
      children,
      ...props
    },
    ref
  ) => {
    const content = container ? (
      <Container size={containerSize}>{children}</Container>
    ) : (
      children
    );

    return (
      <section
        ref={ref}
        className={cn(
          // Background
          {
            "bg-white": background === "white",
            "bg-gray-50": background === "muted",
            "bg-alpine-green-700 text-white": background === "primary",
            "bg-alpine-cream-100": background === "cream",
          },
          // Padding
          {
            "py-8 md:py-12": padding === "sm",
            "py-12 md:py-16": padding === "md",
            "py-16 md:py-24": padding === "lg",
            "py-24 md:py-32": padding === "xl",
          },
          className
        )}
        {...props}
      >
        {content}
      </section>
    );
  }
);

Section.displayName = "Section";

export { Section };
