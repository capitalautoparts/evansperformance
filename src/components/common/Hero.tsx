import Link from "next/link";
import { Phone, Gauge } from "lucide-react";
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
      className={`relative bg-evans-dark-900 text-white overflow-hidden ${
        size === "sm" ? "py-16 md:py-20" : size === "md" ? "py-20 md:py-28" : "py-24 md:py-36"
      }`}
    >
      {/* Diagonal red accent stripe */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-evans-red-500 opacity-[0.06] -skew-x-12 translate-x-1/4" />

      {/* Tachometer / performance graphic */}
      <div className="absolute bottom-0 right-8 md:right-24 opacity-[0.05]">
        <Gauge className="w-64 h-64 md:w-96 md:h-96" strokeWidth={0.5} />
      </div>

      {/* Red top border accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-evans-red-500" />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          {subtitle && (
            <p className="text-evans-red-400 font-bold mb-4 text-lg tracking-wide uppercase">
              {subtitle}
            </p>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-evans-dark-300 mb-8 leading-relaxed">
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
                className="border-white text-white hover:bg-white hover:text-evans-dark-900"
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
    </section>
  );
}
