import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/constants/site";

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  showCTA?: boolean;
  backgroundImage?: string;
  size?: "sm" | "md" | "lg";
}

export function Hero({
  title,
  subtitle,
  description,
  showCTA = true,
  size = "lg",
}: HeroProps) {
  return (
    <section
      className={`relative bg-gradient-to-br from-alpine-green-800 via-alpine-green-700 to-alpine-green-900 text-white overflow-hidden ${
        size === "sm" ? "py-16 md:py-20" : size === "md" ? "py-20 md:py-28" : "py-24 md:py-36"
      }`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="mountains"
              patternUnits="userSpaceOnUse"
              width="100"
              height="100"
            >
              <path
                d="M0 100 L25 40 L50 70 L75 30 L100 60 L100 100 Z"
                fill="currentColor"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mountains)" />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl">
          {subtitle && (
            <p className="text-alpine-cream-300 font-semibold mb-4 text-lg">
              {subtitle}
            </p>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-alpine-green-100 mb-8 leading-relaxed">
              {description}
            </p>
          )}

          {showCTA && (
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="lg" asChild>
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-alpine-green-700"
                asChild
              >
                <a href={`tel:${siteConfig.phone}`}>
                  <Phone className="w-5 h-5 mr-2" />
                  {siteConfig.phone}
                </a>
              </Button>
            </div>
          )}
        </div>
      </Container>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
