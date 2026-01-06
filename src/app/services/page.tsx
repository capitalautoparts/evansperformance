import type { Metadata } from "next";
import Link from "next/link";
import { Flame, Snowflake, Wrench } from "lucide-react";
import { Hero } from "@/components/common/Hero";
import { Section } from "@/components/layout/Section";
import { ServiceGrid } from "@/components/features/services/ServiceGrid";

export const metadata: Metadata = {
  title: "HVAC Services",
  description:
    "Professional heating and cooling services in North Dundas and South Dundas, Ontario. Furnace repair, AC installation, heat pumps, and more.",
};

const heatingServices = [
  {
    title: "Furnace Installation",
    description:
      "Expert installation of high-efficiency furnaces. We help you choose the right system for your home and budget.",
    href: "/services/furnace-installation",
    icon: "Flame",
    category: "heating" as const,
  },
  {
    title: "Furnace Repair",
    description:
      "Fast, reliable furnace repair services. We diagnose and fix issues with all makes and models.",
    href: "/services/furnace-repair",
    icon: "Flame",
    category: "heating" as const,
  },
  {
    title: "Furnace Maintenance",
    description:
      "Keep your furnace running efficiently with our annual tune-up and maintenance services.",
    href: "/services/furnace-maintenance",
    icon: "Flame",
    category: "heating" as const,
  },
  {
    title: "Heat Pumps",
    description:
      "Energy-efficient heat pump installation and service for year-round comfort.",
    href: "/services/heat-pumps",
    icon: "Thermometer",
    category: "heating" as const,
  },
  {
    title: "Boiler Services",
    description:
      "Installation, repair, and maintenance for residential and commercial boiler systems.",
    href: "/services/boiler-services",
    icon: "Flame",
    category: "heating" as const,
  },
];

const coolingServices = [
  {
    title: "AC Installation",
    description:
      "Professional air conditioning installation with energy-efficient systems for optimal cooling.",
    href: "/services/air-conditioning-installation",
    icon: "Snowflake",
    category: "cooling" as const,
  },
  {
    title: "AC Repair",
    description:
      "Quick and reliable air conditioning repairs to keep you cool all summer long.",
    href: "/services/air-conditioning-repair",
    icon: "Snowflake",
    category: "cooling" as const,
  },
  {
    title: "AC Maintenance",
    description:
      "Annual AC tune-ups to ensure peak performance and prevent costly breakdowns.",
    href: "/services/ac-maintenance",
    icon: "Snowflake",
    category: "cooling" as const,
  },
  {
    title: "Ductless Mini-Splits",
    description:
      "Flexible heating and cooling solutions for homes without existing ductwork.",
    href: "/services/ductless-mini-splits",
    icon: "Wind",
    category: "cooling" as const,
  },
];

const otherServices = [
  {
    title: "Indoor Air Quality",
    description:
      "Improve your home's air quality with filters, purifiers, humidifiers, and ventilation solutions.",
    href: "/services/indoor-air-quality",
    icon: "Fan",
    category: "other" as const,
  },
  {
    title: "Duct Cleaning",
    description:
      "Professional duct cleaning to remove dust, allergens, and improve airflow.",
    href: "/services/duct-cleaning",
    icon: "Wind",
    category: "other" as const,
  },
  {
    title: "Thermostat Installation",
    description:
      "Upgrade to a smart or programmable thermostat for better comfort and energy savings.",
    href: "/services/thermostat-installation",
    icon: "Thermometer",
    category: "other" as const,
  },
  {
    title: "Maintenance Plans",
    description:
      "Comprehensive maintenance plans to keep your HVAC system running efficiently year-round.",
    href: "/services/hvac-maintenance-plans",
    icon: "Wrench",
    category: "other" as const,
  },
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        title="Our HVAC Services"
        description="Comprehensive heating and cooling solutions for homes and businesses in North Dundas and South Dundas, Ontario."
        size="md"
      />

      {/* Heating Services */}
      <Section background="white" padding="lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <Flame className="w-6 h-6 text-orange-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Heating Services</h2>
        </div>
        <ServiceGrid services={heatingServices} columns={3} />
      </Section>

      {/* Cooling Services */}
      <Section background="muted" padding="lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Snowflake className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Cooling Services</h2>
        </div>
        <ServiceGrid services={coolingServices} columns={3} />
      </Section>

      {/* Other Services */}
      <Section background="white" padding="lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-alpine-green-100 rounded-xl flex items-center justify-center">
            <Wrench className="w-6 h-6 text-alpine-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            Additional Services
          </h2>
        </div>
        <ServiceGrid services={otherServices} columns={4} />
      </Section>

      {/* CTA Section */}
      <Section background="primary" padding="lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Not Sure What You Need?</h2>
          <p className="text-xl text-alpine-green-100 mb-8 max-w-2xl mx-auto">
            Contact us for a free consultation. Our experts will assess your
            needs and recommend the best solution for your home.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-alpine-green-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-alpine-cream-100 transition-colors"
          >
            Get a Free Quote
          </Link>
        </div>
      </Section>
    </>
  );
}
