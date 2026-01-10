import Link from "next/link";
import { Phone, Sun, Snowflake } from "lucide-react";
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
      className={`relative bg-gradient-to-br from-alpine-navy-800 via-alpine-navy-900 to-alpine-navy-950 text-white overflow-hidden ${
        size === "sm" ? "py-16 md:py-20" : size === "md" ? "py-20 md:py-28" : "py-24 md:py-36"
      }`}
    >
      {/* Background Mountain Pattern */}
      <div className="absolute inset-0 opacity-[0.07]">
        <svg
          className="w-full h-full"
          viewBox="0 0 1200 400"
          preserveAspectRatio="xMidYMax slice"
        >
          {/* Mountain Range - inspired by logo */}
          <path
            d="M0 400 L0 300 L150 180 L250 240 L400 120 L500 200 L600 80 L700 160 L850 100 L950 180 L1050 140 L1200 220 L1200 400 Z"
            fill="currentColor"
          />
          {/* Trees silhouette at bottom */}
          <path
            d="M0 400 L0 350 L30 350 L40 320 L50 350 L60 330 L70 350 L100 350 L110 310 L120 350 L150 350 L160 325 L170 350 L200 350 L210 300 L220 350 L250 350 L260 320 L270 350 L300 350 L310 330 L320 350 L350 350 L360 310 L370 350 L400 350 L400 400 Z"
            fill="currentColor"
            opacity="0.5"
          />
          <path
            d="M800 400 L800 350 L830 350 L840 320 L850 350 L860 330 L870 350 L900 350 L910 310 L920 350 L950 350 L960 325 L970 350 L1000 350 L1010 300 L1020 350 L1050 350 L1060 320 L1070 350 L1100 350 L1110 330 L1120 350 L1150 350 L1160 310 L1170 350 L1200 350 L1200 400 Z"
            fill="currentColor"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Decorative Icons - Sun (Heating) and Snowflake (Cooling) */}
      <div className="absolute top-12 left-8 md:left-16 opacity-10">
        <Sun className="w-24 h-24 md:w-32 md:h-32" strokeWidth={1} />
      </div>
      <div className="absolute top-12 right-8 md:right-16 opacity-10">
        <Snowflake className="w-24 h-24 md:w-32 md:h-32" strokeWidth={1} />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl">
          {subtitle && (
            <p className="text-alpine-blue-300 font-semibold mb-4 text-lg">
              {subtitle}
            </p>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-alpine-navy-200 mb-8 leading-relaxed">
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
                className="border-white text-white hover:bg-white hover:text-alpine-navy-900"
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
