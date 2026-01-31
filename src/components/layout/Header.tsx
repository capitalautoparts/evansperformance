"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/Button";
import { mainNavigation, serviceNavigation } from "@/lib/constants/navigation";
import { siteConfig } from "@/lib/constants/site";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-evans-dark-900 border-b border-evans-dark-700">
      {/* Red accent top bar */}
      <div className="bg-evans-red-500 text-white py-2 px-4 text-center text-sm font-bold tracking-wide">
        <span>24/7 EMERGENCY SERVICE</span>
        <a
          href={`tel:${siteConfig.phone}`}
          className="ml-2 underline hover:no-underline"
        >
          Call Now: {siteConfig.phone}
        </a>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.jpg"
              alt="Evan's Performance"
              width={220}
              height={80}
              priority
              className="h-16 md:h-20 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {mainNavigation.map((item) =>
              item.name === "Services" ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button className="flex items-center gap-1 text-evans-dark-200 hover:text-evans-red-400 font-medium transition-colors">
                    {item.name}
                    <ChevronDown className="w-4 h-4" />
                  </button>

                  {/* Dropdown */}
                  <div
                    className={cn(
                      "absolute top-full left-0 mt-2 w-[600px] bg-evans-dark-800 rounded-xl shadow-2xl border border-evans-dark-600 p-6 transition-all duration-200",
                      servicesOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    )}
                  >
                    <div className="grid grid-cols-3 gap-6">
                      {serviceNavigation.map((category) => (
                        <div key={category.category}>
                          <h4 className="font-bold text-evans-red-400 mb-3">
                            {category.category}
                          </h4>
                          <ul className="space-y-2">
                            {category.items.map((service) => (
                              <li key={service.href}>
                                <Link
                                  href={service.href}
                                  className="text-sm text-evans-dark-300 hover:text-white transition-colors"
                                >
                                  {service.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-evans-dark-600">
                      <Link
                        href="/services"
                        className="text-evans-red-400 font-semibold hover:text-evans-red-300"
                      >
                        View All Services →
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-evans-dark-200 hover:text-evans-red-400 font-medium transition-colors"
                >
                  {item.name}
                </Link>
              )
            )}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 text-white font-semibold hover:text-evans-red-400"
            >
              <Phone className="w-5 h-5" />
              <span>{siteConfig.phone}</span>
            </a>
            <Button variant="primary" size="md" asChild>
              <Link href="/contact">Get Free Quote</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-white hover:bg-evans-dark-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300",
            mobileMenuOpen ? "max-h-screen pb-6" : "max-h-0"
          )}
        >
          <div className="pt-4 space-y-2">
            {mainNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-3 px-4 text-evans-dark-200 hover:bg-evans-dark-800 hover:text-evans-red-400 rounded-lg font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <hr className="my-4 border-evans-dark-700" />
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 py-3 px-4 text-white font-semibold"
            >
              <Phone className="w-5 h-5" />
              <span>{siteConfig.phone}</span>
            </a>
            <div className="px-4">
              <Button variant="primary" size="lg" className="w-full" asChild>
                <Link href="/contact">Get Free Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
