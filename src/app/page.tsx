import Link from "next/link";
import {
  Phone,
  Shield,
  Clock,
  Award,
  MapPin,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { Hero } from "@/components/common/Hero";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ServiceGrid } from "@/components/features/services/ServiceGrid";
import { TestimonialCard } from "@/components/features/testimonials/TestimonialCard";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { siteConfig } from "@/lib/constants/site";

// Featured services for homepage
const featuredServices = [
  {
    title: "Diesel Repair",
    description:
      "Expert diesel truck repair. Powerstroke, Cummins, Duramax — diagnostics, injectors, turbos & more.",
    href: "/services/diesel-repair",
    icon: "Flame",
    category: "specialty" as const,
  },
  {
    title: "Powerstroke Performance",
    description:
      "Tuning, exhaust, intake & power upgrades for Ford Powerstroke diesel trucks.",
    href: "/services/powerstroke-performance",
    icon: "Wrench",
    category: "specialty" as const,
  },
  {
    title: "General Auto Repair",
    description:
      "Complete auto repair for all makes and models. Diagnostics, engine work, and maintenance.",
    href: "/services/general-auto-repair",
    icon: "Wrench",
    category: "specialty" as const,
  },
  {
    title: "Brake Service",
    description:
      "Complete brake service — pads, rotors, calipers, and full system diagnosis for all vehicles.",
    href: "/services/brake-service",
    icon: "Shield",
    category: "specialty" as const,
  },
  {
    title: "Custom Paint & Bodywork",
    description:
      "Professional paint booth for custom colors, collision repair, and show-quality finishes.",
    href: "/services/custom-paint-bodywork",
    icon: "Fan",
    category: "specialty" as const,
  },
  {
    title: "Vehicle Restoration",
    description:
      "Classic trucks, vintage cars, and project vehicles restored with care and precision.",
    href: "/services/vehicle-restoration",
    icon: "Wrench",
    category: "specialty" as const,
  },
];

// Sample testimonials (these would come from Sanity in production)
const testimonials = [
  {
    customerName: "Sarah M.",
    location: "Winchester, ON",
    rating: 5,
    reviewText:
      "Evan's Performance diagnosed my Powerstroke injector issue quickly and had my truck running perfectly within days. Professional, knowledgeable, and fair pricing. Highly recommend!",
    source: "google",
  },
  {
    customerName: "David K.",
    location: "Morrisburg, ON",
    rating: 5,
    reviewText:
      "Excellent service! They repainted my truck after some collision damage and the finish is flawless. The team was courteous and cleaned up after themselves.",
    source: "google",
  },
  {
    customerName: "Jennifer L.",
    location: "Chesterville, ON",
    rating: 5,
    reviewText:
      "We've been using Evan's Performance for years. Their maintenance plan has kept our vehicle running perfectly. Great value and trustworthy service.",
    source: "homestars",
  },
];

// Service areas for the map section - organized by SDG townships
const serviceAreasList = [
  // North Dundas
  { name: "Winchester", region: "North Dundas" },
  { name: "Chesterville", region: "North Dundas" },
  { name: "Mountain", region: "North Dundas" },
  { name: "South Mountain", region: "North Dundas" },
  { name: "Inkerman", region: "North Dundas" },
  { name: "Hallville", region: "North Dundas" },
  { name: "Morewood", region: "North Dundas" },
  { name: "Marionville", region: "North Dundas" },
  // South Dundas
  { name: "Morrisburg", region: "South Dundas" },
  { name: "Iroquois", region: "South Dundas" },
  { name: "Williamsburg", region: "South Dundas" },
  { name: "Brinston", region: "South Dundas" },
  { name: "Riverside Heights", region: "South Dundas" },
  { name: "Dixon Corners", region: "South Dundas" },
  { name: "Cardinal", region: "South Dundas" },
  { name: "Mariatown", region: "South Dundas" },
  // North Stormont
  { name: "Finch", region: "North Stormont" },
  { name: "Crysler", region: "North Stormont" },
  { name: "Berwick", region: "North Stormont" },
  { name: "Avonmore", region: "North Stormont" },
  { name: "Moose Creek", region: "North Stormont" },
  { name: "Monkland", region: "North Stormont" },
  // South Stormont
  { name: "Long Sault", region: "South Stormont" },
  { name: "Ingleside", region: "South Stormont" },
  { name: "St. Andrews West", region: "South Stormont" },
  { name: "Newington", region: "South Stormont" },
  { name: "Lunenburg", region: "South Stormont" },
  // North Glengarry
  { name: "Alexandria", region: "North Glengarry" },
  { name: "Maxville", region: "North Glengarry" },
  { name: "Dalkeith", region: "North Glengarry" },
  { name: "Glen Robertson", region: "North Glengarry" },
  { name: "Dunvegan", region: "North Glengarry" },
  // South Glengarry
  { name: "Lancaster", region: "South Glengarry" },
  { name: "Williamstown", region: "South Glengarry" },
  { name: "Martintown", region: "South Glengarry" },
  { name: "Glen Walter", region: "South Glengarry" },
  { name: "Summerstown", region: "South Glengarry" },
  { name: "Bainsville", region: "South Glengarry" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        subtitle="Powerstroke Specialist & Full-Service Auto Repair"
        title="Professional Auto Repair Services in Stormont, Dundas & Glengarry"
        description="Proudly serving the United Counties of SD&G with expert diesel repair, Powerstroke performance, custom paint, and full-service auto repair from our purpose-built Chesterville facility."
        showCTA
      />

      {/* Trust Badges */}
      <Section background="white" padding="sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-alpine-navy-100 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-alpine-navy-900" />
            </div>
            <div>
              <p className="font-bold text-gray-900">Licensed & Insured</p>
              <p className="text-sm text-gray-600">Fully certified technicians</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-alpine-navy-100 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-alpine-navy-900" />
            </div>
            <div>
              <p className="font-bold text-gray-900">24/7 Emergency</p>
              <p className="text-sm text-gray-600">Always here when you need us</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-alpine-navy-100 rounded-full flex items-center justify-center">
              <Award className="w-6 h-6 text-alpine-navy-900" />
            </div>
            <div>
              <p className="font-bold text-gray-900">Quality Guaranteed</p>
              <p className="text-sm text-gray-600">100% satisfaction promise</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-alpine-navy-100 rounded-full flex items-center justify-center">
              <MapPin className="w-6 h-6 text-alpine-navy-900" />
            </div>
            <div>
              <p className="font-bold text-gray-900">Locally Owned</p>
              <p className="text-sm text-gray-600">Serving our community</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Section */}
      <Section background="muted" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Auto Repair Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From diesel truck service to custom paint and restoration, we provide comprehensive
            auto repair solutions for all makes and models.
          </p>
        </div>

        <ServiceGrid services={featuredServices} columns={3} />

        <div className="text-center mt-10">
          <Button variant="outline" size="lg" asChild>
            <Link href="/services">
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section background="primary" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose Evan's Performance?
            </h2>
            <p className="text-alpine-navy-100 text-lg mb-8">
              We&apos;re not just another auto repair shop. We&apos;re your neighbors,
              committed to keeping SD&G homes comfortable year-round.
            </p>

            <ul className="space-y-4">
              {[
                "Experienced, certified technicians",
                "Transparent, upfront pricing",
                "Same-day service available",
                "All major brands serviced",
                "Financing options available",
                "Satisfaction guaranteed",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-alpine-blue-400 flex-shrink-0" />
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button variant="secondary" size="lg" asChild>
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
          </div>

          <div className="bg-alpine-navy-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Need Emergency Service?</h3>
            <p className="text-alpine-navy-100 mb-6">
              Our team is available 24/7 for auto repair emergencies.
              Don&apos;t suffer through extreme temperatures - call us now!
            </p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-3 bg-white text-alpine-navy-900 px-6 py-4 rounded-xl font-bold text-xl hover:bg-alpine-navy-50 transition-colors"
            >
              <Phone className="w-6 h-6" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </Section>

      {/* Service Areas */}
      <Section background="white" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Serving Stormont, Dundas & Glengarry
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Proudly serving the United Counties of Stormont, Dundas and Glengarry (SD&G), Ontario.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {/* Dundas */}
          <Card variant="bordered">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-alpine-navy-900 mb-3">Dundas</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-2">North Dundas</p>
                  <ul className="space-y-1">
                    {serviceAreasList
                      .filter((a) => a.region === "North Dundas")
                      .slice(0, 4)
                      .map((area) => (
                        <li key={area.name}>
                          <Link
                            href={`/service-areas/${area.name.toLowerCase().replace(/ /g, "-")}`}
                            className="text-sm text-gray-700 hover:text-alpine-navy-900 transition-colors"
                          >
                            {area.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-2">South Dundas</p>
                  <ul className="space-y-1">
                    {serviceAreasList
                      .filter((a) => a.region === "South Dundas")
                      .slice(0, 4)
                      .map((area) => (
                        <li key={area.name}>
                          <Link
                            href={`/service-areas/${area.name.toLowerCase().replace(/ /g, "-")}`}
                            className="text-sm text-gray-700 hover:text-alpine-navy-900 transition-colors"
                          >
                            {area.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stormont */}
          <Card variant="bordered">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-alpine-navy-900 mb-3">Stormont</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-2">North Stormont</p>
                  <ul className="space-y-1">
                    {serviceAreasList
                      .filter((a) => a.region === "North Stormont")
                      .slice(0, 4)
                      .map((area) => (
                        <li key={area.name}>
                          <Link
                            href={`/service-areas/${area.name.toLowerCase().replace(/ /g, "-")}`}
                            className="text-sm text-gray-700 hover:text-alpine-navy-900 transition-colors"
                          >
                            {area.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-2">South Stormont</p>
                  <ul className="space-y-1">
                    {serviceAreasList
                      .filter((a) => a.region === "South Stormont")
                      .slice(0, 4)
                      .map((area) => (
                        <li key={area.name}>
                          <Link
                            href={`/service-areas/${area.name.toLowerCase().replace(/ /g, "-")}`}
                            className="text-sm text-gray-700 hover:text-alpine-navy-900 transition-colors"
                          >
                            {area.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Glengarry */}
          <Card variant="bordered">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-alpine-navy-900 mb-3">Glengarry</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-2">North Glengarry</p>
                  <ul className="space-y-1">
                    {serviceAreasList
                      .filter((a) => a.region === "North Glengarry")
                      .slice(0, 4)
                      .map((area) => (
                        <li key={area.name}>
                          <Link
                            href={`/service-areas/${area.name.toLowerCase().replace(/ /g, "-")}`}
                            className="text-sm text-gray-700 hover:text-alpine-navy-900 transition-colors"
                          >
                            {area.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 mb-2">South Glengarry</p>
                  <ul className="space-y-1">
                    {serviceAreasList
                      .filter((a) => a.region === "South Glengarry")
                      .slice(0, 4)
                      .map((area) => (
                        <li key={area.name}>
                          <Link
                            href={`/service-areas/${area.name.toLowerCase().replace(/ /g, "-")}`}
                            className="text-sm text-gray-700 hover:text-alpine-navy-900 transition-colors"
                          >
                            {area.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button variant="primary" size="lg" asChild>
            <Link href="/service-areas">
              View All Service Areas
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Testimonials */}
      <Section background="cream" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don&apos;t just take our word for it - hear from homeowners across SD&G.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={i} {...testimonial} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" asChild>
            <Link href="/testimonials">Read More Reviews</Link>
          </Button>
        </div>
      </Section>

      {/* Contact Section */}
      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get a Free Quote
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Ready to improve your home&apos;s comfort? Contact us today for a free,
              no-obligation quote on any of our services.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-alpine-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-alpine-navy-900" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Call Us</p>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-lg text-alpine-navy-900 hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-alpine-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-alpine-navy-900" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Business Hours</p>
                  <p className="text-gray-600">Mon-Fri: 8am-6pm</p>
                  <p className="text-gray-600">Sat: 9am-2pm</p>
                  <p className="text-sm text-alpine-navy-900 font-medium mt-1">
                    24/7 Emergency Service Available
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-alpine-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-alpine-navy-900" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Service Area</p>
                  <p className="text-gray-600">
                    North Dundas & South Dundas, Ontario
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card variant="elevated" padding="lg">
            <ContactForm variant="compact" />
          </Card>
        </div>
      </Section>
    </>
  );
}
