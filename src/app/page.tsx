import Link from "next/link";
import {
  Phone,
  Shield,
  Clock,
  Award,
  MapPin,
  ArrowRight,
  CheckCircle,
  Gauge,
  Wrench,
  Star,
} from "lucide-react";
import { Hero } from "@/components/common/Hero";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { siteConfig } from "@/lib/constants/site";

// Featured services for homepage
const featuredServices = [
  {
    title: "Diesel Repair",
    description:
      "Powerstroke, Cummins, Duramax — diagnostics, injectors, turbos & more. We know diesel inside and out.",
    href: "/services/diesel-repair",
  },
  {
    title: "Powerstroke Performance",
    description:
      "Tuning, exhaust, intake & power upgrades for Ford Powerstroke diesel trucks. Get the power you paid for.",
    href: "/services/powerstroke-performance",
  },
  {
    title: "General Auto Repair",
    description:
      "Complete repair for all makes and models. Diagnostics, engine work, maintenance — done right.",
    href: "/services/general-auto-repair",
  },
  {
    title: "Brake Service",
    description:
      "Pads, rotors, calipers, full system diagnosis. Your safety is non-negotiable.",
    href: "/services/brake-service",
  },
  {
    title: "Custom Paint & Bodywork",
    description:
      "Professional paint booth. Custom colors, collision repair, show-quality finishes.",
    href: "/services/custom-paint-bodywork",
  },
  {
    title: "Vehicle Restoration",
    description:
      "Classic trucks, vintage cars, project vehicles. Restored with precision and care.",
    href: "/services/vehicle-restoration",
  },
];

// Testimonials
const testimonials = [
  {
    customerName: "Sarah M.",
    location: "Winchester, ON",
    rating: 5,
    reviewText:
      "Evan's Performance diagnosed my Powerstroke injector issue quickly and had my truck running perfectly within days. Professional, knowledgeable, and fair pricing. Highly recommend!",
  },
  {
    customerName: "David K.",
    location: "Morrisburg, ON",
    rating: 5,
    reviewText:
      "Excellent service! They repainted my truck after some collision damage and the finish is flawless. The team was courteous and cleaned up after themselves.",
  },
  {
    customerName: "Jennifer L.",
    location: "Chesterville, ON",
    rating: 5,
    reviewText:
      "We've been using Evan's Performance for years. Their maintenance plan has kept our vehicle running perfectly. Great value and trustworthy service.",
  },
];

// Service areas organized by region
const serviceRegions = [
  {
    region: "Dundas",
    areas: [
      { name: "Winchester", sub: "North Dundas" },
      { name: "Chesterville", sub: "North Dundas" },
      { name: "Morrisburg", sub: "South Dundas" },
      { name: "Iroquois", sub: "South Dundas" },
      { name: "Mountain", sub: "North Dundas" },
      { name: "Williamsburg", sub: "South Dundas" },
    ],
  },
  {
    region: "Stormont",
    areas: [
      { name: "Finch", sub: "North Stormont" },
      { name: "Long Sault", sub: "South Stormont" },
      { name: "Ingleside", sub: "South Stormont" },
      { name: "Avonmore", sub: "North Stormont" },
      { name: "Crysler", sub: "North Stormont" },
      { name: "Newington", sub: "South Stormont" },
    ],
  },
  {
    region: "Glengarry",
    areas: [
      { name: "Alexandria", sub: "North Glengarry" },
      { name: "Lancaster", sub: "South Glengarry" },
      { name: "Maxville", sub: "North Glengarry" },
      { name: "Williamstown", sub: "South Glengarry" },
      { name: "Martintown", sub: "South Glengarry" },
      { name: "Glen Robertson", sub: "North Glengarry" },
    ],
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        subtitle="Powerstroke Specialist & Full-Service Auto Repair"
        title="Built for Performance. Trusted for Reliability."
        description="Expert diesel repair, Powerstroke performance, custom paint, and full-service auto repair from our purpose-built Chesterville facility. Serving SD&G with pride."
        showCTA
      />

      {/* Trust Stats Bar — dark section */}
      <section className="bg-evans-dark-800 border-t border-evans-dark-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-black text-evans-red-500">500+</div>
              <p className="text-evans-dark-300 text-sm mt-1">Vehicles Serviced</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-evans-red-500">5★</div>
              <p className="text-evans-dark-300 text-sm mt-1">Google Rating</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-evans-red-500">24/7</div>
              <p className="text-evans-dark-300 text-sm mt-1">Emergency Service</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-evans-red-500">100%</div>
              <p className="text-evans-dark-300 text-sm mt-1">Satisfaction Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services — 2-column layout */}
      <Section background="white" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-evans-dark-900 mb-4">
            What We Do
          </h2>
          <div className="w-16 h-1 bg-evans-red-500 mx-auto mb-4" />
          <p className="text-lg text-evans-dark-500 max-w-2xl mx-auto">
            Diesel specialist. Full-service shop. Purpose-built facility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {featuredServices.map((service) => (
            <Link key={service.title} href={service.href} className="group">
              <div className="flex gap-4 p-6 border-2 border-evans-dark-100 rounded-xl hover:border-evans-red-500 transition-all duration-200 h-full">
                <div className="flex-shrink-0 w-12 h-12 bg-evans-dark-900 rounded-lg flex items-center justify-center group-hover:bg-evans-red-500 transition-colors">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-evans-dark-900 mb-2 group-hover:text-evans-red-500 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-evans-dark-500">{service.description}</p>
                  <span className="inline-flex items-center text-evans-red-500 font-semibold mt-3 text-sm">
                    Learn More <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg" asChild>
            <Link href="/services">
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Bold CTA Banner */}
      <section className="bg-evans-red-500 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white">
              Need your truck back on the road?
            </h2>
            <p className="text-white/90 mt-1">Same-day diagnostics. No-BS pricing. Real results.</p>
          </div>
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center gap-3 bg-white text-evans-dark-900 px-8 py-4 rounded-xl font-black text-xl hover:bg-evans-dark-100 transition-colors flex-shrink-0"
          >
            <Phone className="w-6 h-6" />
            {siteConfig.phone}
          </a>
        </div>
      </section>

      {/* Why Diesel Owners Trust Us — dark section */}
      <Section background="dark" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-black mb-6">
              Why Diesel Owners Trust Us
            </h2>
            <div className="w-16 h-1 bg-evans-red-500 mb-6" />
            <p className="text-evans-dark-300 text-lg mb-8">
              We&apos;re not a chain. We&apos;re not a general shop that &quot;also does diesel.&quot;
              We live and breathe diesel performance. Every truck that rolls in gets the attention it deserves.
            </p>

            <ul className="space-y-4">
              {[
                "Powerstroke specialist — it's what we're known for",
                "Purpose-built facility with professional paint booth",
                "Transparent pricing — no surprises on the invoice",
                "Same-day diagnostics available",
                "All major diesel brands: Ford, Cummins, Duramax",
                "Satisfaction guaranteed on every job",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-evans-red-500 flex-shrink-0" />
                  <span className="text-lg text-evans-dark-200">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button variant="secondary" size="lg" asChild>
                <Link href="/about">Our Story</Link>
              </Button>
            </div>
          </div>

          <div className="bg-evans-dark-800 border border-evans-dark-700 rounded-2xl p-8">
            <h3 className="text-2xl font-black mb-4 text-evans-red-400">Emergency Breakdown?</h3>
            <p className="text-evans-dark-300 mb-6">
              Your truck doesn&apos;t wait for business hours. Neither do we.
              Call anytime — we&apos;ll get you sorted.
            </p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-3 bg-evans-red-500 text-white px-6 py-4 rounded-xl font-bold text-xl hover:bg-evans-red-600 transition-colors"
            >
              <Phone className="w-6 h-6" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </Section>

      {/* Service Areas — list with region headers */}
      <Section background="white" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-evans-dark-900 mb-4">
            Serving All of SD&amp;G
          </h2>
          <div className="w-16 h-1 bg-evans-red-500 mx-auto mb-4" />
          <p className="text-lg text-evans-dark-500 max-w-2xl mx-auto">
            Stormont, Dundas &amp; Glengarry. Your local performance shop.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {serviceRegions.map((region) => (
            <div key={region.region} className="border-l-4 border-evans-red-500 pl-6">
              <h3 className="text-xl font-black text-evans-dark-900 mb-4">{region.region}</h3>
              <ul className="space-y-2">
                {region.areas.map((area) => (
                  <li key={area.name}>
                    <Link
                      href={`/service-areas/${area.name.toLowerCase().replace(/ /g, "-")}`}
                      className="text-evans-dark-600 hover:text-evans-red-500 transition-colors"
                    >
                      {area.name}
                      <span className="text-evans-dark-400 text-sm ml-2">({area.sub})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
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

      {/* Featured Testimonial — single large quote */}
      <Section background="charcoal" padding="lg">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-7 h-7 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <blockquote className="text-2xl md:text-3xl font-medium text-white leading-relaxed mb-8">
            &ldquo;{testimonials[0].reviewText}&rdquo;
          </blockquote>
          <div>
            <p className="font-bold text-white text-lg">{testimonials[0].customerName}</p>
            <p className="text-evans-dark-400">{testimonials[0].location}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-4xl mx-auto">
          {testimonials.slice(1).map((t, i) => (
            <div key={i} className="bg-evans-dark-700 rounded-xl p-6 border border-evans-dark-600">
              <div className="flex gap-1 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-evans-dark-200 italic mb-4">&ldquo;{t.reviewText}&rdquo;</p>
              <p className="font-semibold text-white">{t.customerName}</p>
              <p className="text-evans-dark-400 text-sm">{t.location}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-evans-dark-900" asChild>
            <Link href="/testimonials">Read More Reviews</Link>
          </Button>
        </div>
      </Section>

      {/* Contact Section — dark bg with red accents */}
      <Section background="dark" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Get a Free Quote
            </h2>
            <div className="w-16 h-1 bg-evans-red-500 mb-6" />
            <p className="text-lg text-evans-dark-300 mb-8">
              Tell us what you need. No pressure, no upsells — just honest answers and fair pricing.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-evans-red-500/20 border border-evans-red-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-evans-red-400" />
                </div>
                <div>
                  <p className="font-bold text-white">Call Us</p>
                  <a href={`tel:${siteConfig.phone}`} className="text-lg text-evans-red-400 hover:underline">
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-evans-red-500/20 border border-evans-red-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-evans-red-400" />
                </div>
                <div>
                  <p className="font-bold text-white">Business Hours</p>
                  <p className="text-evans-dark-300">Mon-Fri: 8am-6pm</p>
                  <p className="text-evans-dark-300">Sat: 9am-2pm</p>
                  <p className="text-sm text-evans-red-400 font-medium mt-1">
                    24/7 Emergency Service Available
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-evans-red-500/20 border border-evans-red-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-evans-red-400" />
                </div>
                <div>
                  <p className="font-bold text-white">Location</p>
                  <p className="text-evans-dark-300">Chesterville, Ontario</p>
                  <p className="text-evans-dark-300">Serving all of SD&amp;G</p>
                </div>
              </div>
            </div>
          </div>

          <Card variant="elevated" padding="lg" className="bg-white">
            <ContactForm variant="compact" />
          </Card>
        </div>
      </Section>
    </>
  );
}
