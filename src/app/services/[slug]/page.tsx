import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  CheckCircle,
  ArrowRight,
  Clock,
  Shield,
  Award,
} from "lucide-react";
import { Hero } from "@/components/common/Hero";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { siteConfig } from "@/lib/constants/site";

// Static service data (would come from Sanity in production)
const servicesData: Record<
  string,
  {
    title: string;
    category: string;
    shortDescription: string;
    content: string;
    features: string[];
    faqs: { question: string; answer: string }[];
  }
> = {
  "furnace-repair": {
    title: "Furnace Repair",
    category: "heating",
    shortDescription:
      "Fast, reliable furnace repair services in North Dundas and South Dundas. We fix all makes and models.",
    content: `
      <p>When your furnace breaks down in the middle of a Canadian winter, you need fast, reliable service. Alpine Air provides emergency furnace repair services throughout North Dundas and South Dundas, with technicians available 24/7.</p>

      <h3>Common Furnace Problems We Fix</h3>
      <p>Our certified technicians diagnose and repair all types of furnace issues, including:</p>
      <ul>
        <li>Furnace not heating or producing cold air</li>
        <li>Strange noises (banging, squealing, rattling)</li>
        <li>Frequent cycling on and off</li>
        <li>Pilot light or ignition problems</li>
        <li>Thermostat malfunctions</li>
        <li>Blower motor issues</li>
        <li>Heat exchanger cracks</li>
      </ul>

      <h3>All Makes and Models</h3>
      <p>We service all major furnace brands including Carrier, Lennox, Trane, Goodman, Bryant, and more. Our technicians are trained and certified to work on gas, electric, and oil furnaces.</p>
    `,
    features: [
      "24/7 emergency service available",
      "All makes and models serviced",
      "Upfront, transparent pricing",
      "Licensed and insured technicians",
      "Same-day service in most cases",
      "Parts warranty included",
    ],
    faqs: [
      {
        question: "How quickly can you respond to emergency furnace repairs?",
        answer:
          "We offer 24/7 emergency service and typically respond within 1-2 hours for urgent heating issues in our service area.",
      },
      {
        question: "Do you provide free estimates for furnace repairs?",
        answer:
          "We charge a diagnostic fee to assess your furnace, which is waived if you proceed with the repair. We always provide upfront pricing before any work begins.",
      },
      {
        question: "Should I repair or replace my furnace?",
        answer:
          "Generally, if your furnace is over 15 years old and repair costs exceed 50% of replacement cost, replacement is often the better investment. We'll help you make the right decision for your situation.",
      },
    ],
  },
  "air-conditioning-installation": {
    title: "Air Conditioning Installation",
    category: "cooling",
    shortDescription:
      "Professional AC installation services in North Dundas and South Dundas. Energy-efficient systems for optimal comfort.",
    content: `
      <p>Stay cool during hot Ontario summers with a professionally installed air conditioning system from Alpine Air. We help you select the right system for your home and budget, ensuring optimal comfort and energy efficiency.</p>

      <h3>Why Professional AC Installation Matters</h3>
      <p>Proper installation is critical for your AC system's performance, efficiency, and lifespan. Our certified technicians follow manufacturer guidelines and industry best practices to ensure your system operates at peak performance.</p>

      <h3>AC Systems We Install</h3>
      <ul>
        <li>Central air conditioning systems</li>
        <li>Ductless mini-split systems</li>
        <li>Heat pumps (heating & cooling)</li>
        <li>High-efficiency SEER units</li>
      </ul>

      <h3>The Installation Process</h3>
      <p>Our installation process includes a thorough assessment of your home, proper sizing calculations, professional installation, and comprehensive testing to ensure everything works perfectly.</p>
    `,
    features: [
      "Free in-home consultations",
      "Proper load calculations",
      "Energy-efficient system options",
      "Manufacturer warranty protection",
      "Financing options available",
      "Post-installation support",
    ],
    faqs: [
      {
        question: "How long does AC installation take?",
        answer:
          "Most central AC installations are completed in one day. Ductless mini-split installations may take 1-2 days depending on the number of units.",
      },
      {
        question: "What size AC system do I need?",
        answer:
          "Proper sizing depends on your home's square footage, insulation, windows, and other factors. We perform detailed load calculations to recommend the right size system.",
      },
      {
        question: "Do you offer financing for AC installation?",
        answer:
          "Yes, we offer flexible financing options to make your new AC system affordable. Contact us to learn about current promotions and payment plans.",
      },
    ],
  },
  "heat-pumps": {
    title: "Heat Pump Services",
    category: "heating",
    shortDescription:
      "Energy-efficient heat pump installation, repair, and maintenance in North Dundas and South Dundas.",
    content: `
      <p>Heat pumps offer an energy-efficient solution for both heating and cooling your home. Alpine Air provides comprehensive heat pump services including installation, repair, and maintenance throughout Dundas County.</p>

      <h3>Benefits of Heat Pumps</h3>
      <p>Heat pumps are becoming increasingly popular in Ontario due to their energy efficiency and environmental benefits:</p>
      <ul>
        <li>Up to 300% more efficient than traditional heating</li>
        <li>Both heating and cooling in one system</li>
        <li>Lower operating costs</li>
        <li>Reduced carbon footprint</li>
        <li>Eligible for rebates and incentives</li>
      </ul>

      <h3>Types of Heat Pumps</h3>
      <p>We install and service various types of heat pumps to suit different homes and needs:</p>
      <ul>
        <li>Air-source heat pumps</li>
        <li>Cold-climate heat pumps</li>
        <li>Ductless mini-split heat pumps</li>
        <li>Geothermal heat pumps</li>
      </ul>
    `,
    features: [
      "Expert installation and sizing",
      "All major brands serviced",
      "Cold-climate rated systems",
      "Rebate assistance available",
      "Annual maintenance plans",
      "24/7 repair service",
    ],
    faqs: [
      {
        question: "Do heat pumps work in cold Canadian winters?",
        answer:
          "Yes! Modern cold-climate heat pumps are designed to operate efficiently even at -25°C or colder. We recommend cold-climate rated units for Ontario homes.",
      },
      {
        question: "Are there rebates available for heat pumps?",
        answer:
          "Yes, there are federal and provincial rebates available for heat pump installations. We can help you navigate the available incentives and rebate programs.",
      },
      {
        question: "How much can I save with a heat pump?",
        answer:
          "Savings vary depending on your current heating system, but many homeowners save 30-50% on heating costs after switching to a heat pump.",
      },
    ],
  },
};

// Generate static params for all service pages
export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }));
}

// Generate metadata for each service page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} in North Dundas & South Dundas`,
    description: service.shortDescription,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  return (
    <>
      <Hero
        title={service.title}
        description={service.shortDescription}
        size="md"
      />

      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: service.content }}
            />

            {/* Features */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Why Choose Alpine Air for {service.title}?
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-alpine-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h3>
              <div className="space-y-6">
                {service.faqs.map((faq, index) => (
                  <div key={index}>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {faq.question}
                    </h4>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card variant="elevated" className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Get a Free Quote
                </h3>
                <ContactForm variant="compact" defaultService={slug} />
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <Card variant="bordered">
              <CardContent className="p-6">
                <h4 className="font-bold text-gray-900 mb-4">
                  Need Immediate Help?
                </h4>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 text-alpine-green-700 font-semibold text-lg hover:text-alpine-green-800"
                >
                  <Phone className="w-5 h-5" />
                  {siteConfig.phone}
                </a>
                <p className="text-sm text-gray-600 mt-2">
                  24/7 Emergency Service Available
                </p>
              </CardContent>
            </Card>

            {/* Trust Badges */}
            <Card variant="bordered">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-alpine-green-600" />
                  <span className="text-gray-700">Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-alpine-green-600" />
                  <span className="text-gray-700">Same-Day Service</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-alpine-green-600" />
                  <span className="text-gray-700">Satisfaction Guaranteed</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      {/* Related Services CTA */}
      <Section background="muted" padding="md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              Explore More Services
            </h3>
            <p className="text-gray-600 mt-1">
              We offer a full range of HVAC services for your home.
            </p>
          </div>
          <Button variant="primary" size="lg" asChild>
            <Link href="/services">
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
