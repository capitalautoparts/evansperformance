import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  MapPin,
  CheckCircle,
  ArrowRight,
  Flame,
  Snowflake,
} from "lucide-react";
import { Hero } from "@/components/common/Hero";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { TestimonialCard } from "@/components/features/testimonials/TestimonialCard";
import { serviceAreas } from "@/lib/constants/navigation";
import { siteConfig } from "@/lib/constants/site";

// Location-specific data (would come from Sanity in production)
const locationData: Record<
  string,
  {
    name: string;
    region: string;
    description: string;
    content: string;
    nearbyCommunities: string[];
    testimonials: {
      customerName: string;
      rating: number;
      reviewText: string;
      source: string;
    }[];
  }
> = {
  winchester: {
    name: "Winchester",
    region: "North Dundas",
    description:
      "Professional HVAC services in Winchester, Ontario. Furnace repair, AC installation, and heating services for homes and businesses.",
    content: `
      <p>Alpine Air Heating and Cooling is proud to serve Winchester, the administrative center of North Dundas Township. As your local HVAC contractor, we provide reliable heating and cooling services to homeowners and businesses throughout Winchester and the surrounding area.</p>

      <h3>HVAC Services in Winchester</h3>
      <p>Whether you need emergency furnace repair during a cold winter night or are planning a new air conditioning installation for your home, Alpine Air has you covered. Our experienced technicians are familiar with the unique heating and cooling needs of Winchester homes, from heritage properties to modern builds.</p>

      <h3>Why Winchester Homeowners Choose Alpine Air</h3>
      <p>As a locally owned and operated business, we understand the importance of community. When you call Alpine Air, you're not just getting an HVAC technician – you're getting a neighbor who cares about keeping your family comfortable.</p>
    `,
    nearbyCommunities: ["Chesterville", "South Mountain", "Morewood", "Inkerman"],
    testimonials: [
      {
        customerName: "Robert T.",
        rating: 5,
        reviewText:
          "Alpine Air fixed our furnace quickly during the coldest week of the year. Fast response and fair pricing. Highly recommend for Winchester residents!",
        source: "google",
      },
    ],
  },
  morrisburg: {
    name: "Morrisburg",
    region: "South Dundas",
    description:
      "Expert HVAC services in Morrisburg, Ontario. Heating repair, air conditioning installation, and maintenance for South Dundas homes.",
    content: `
      <p>Alpine Air Heating and Cooling provides comprehensive HVAC services to Morrisburg and the surrounding South Dundas area. Located along the beautiful St. Lawrence River, Morrisburg homes face unique climate challenges that require reliable heating and cooling systems.</p>

      <h3>Complete Heating & Cooling Services</h3>
      <p>From riverside homes to businesses along Main Street, we provide professional HVAC services tailored to Morrisburg's needs. Our services include furnace repair and installation, air conditioning service, heat pump systems, and regular maintenance programs.</p>

      <h3>Serving the Morrisburg Community</h3>
      <p>We're proud to serve Morrisburg residents with prompt, professional HVAC services. Our team responds quickly to emergency calls and provides thorough service to ensure your home stays comfortable year-round.</p>
    `,
    nearbyCommunities: ["Iroquois", "Williamsburg", "Riverside Heights"],
    testimonials: [
      {
        customerName: "Patricia M.",
        rating: 5,
        reviewText:
          "Excellent AC installation! The team was professional, clean, and finished on time. Our home has never been more comfortable in summer.",
        source: "google",
      },
    ],
  },
  chesterville: {
    name: "Chesterville",
    region: "North Dundas",
    description:
      "Trusted HVAC services in Chesterville, Ontario. Professional heating and cooling solutions for North Dundas homes and businesses.",
    content: `
      <p>Alpine Air Heating and Cooling serves Chesterville with professional HVAC services you can trust. Our experienced technicians provide heating repair, air conditioning installation, and maintenance services to keep Chesterville homes comfortable all year long.</p>

      <h3>Local HVAC Expertise</h3>
      <p>We understand the heating and cooling needs of Chesterville homes. Whether you have a historic home or a new construction, our team has the expertise to ensure your HVAC system operates efficiently and reliably.</p>

      <h3>Emergency Service Available</h3>
      <p>HVAC emergencies don't wait for convenient times. That's why Alpine Air offers 24/7 emergency service to Chesterville residents. When your furnace fails or AC breaks down, we're just a phone call away.</p>
    `,
    nearbyCommunities: ["Winchester", "Morewood", "Finch"],
    testimonials: [
      {
        customerName: "James H.",
        rating: 5,
        reviewText:
          "Great service from start to finish. They helped us choose the right furnace for our home and the installation was flawless.",
        source: "homestars",
      },
    ],
  },
  iroquois: {
    name: "Iroquois",
    region: "South Dundas",
    description:
      "Professional HVAC services in Iroquois, Ontario. Expert heating and cooling solutions for South Dundas homeowners.",
    content: `
      <p>Alpine Air Heating and Cooling is your trusted HVAC partner in Iroquois. We provide comprehensive heating and cooling services to this historic South Dundas community, ensuring homes stay comfortable through Ontario's seasonal extremes.</p>

      <h3>Full-Service HVAC Solutions</h3>
      <p>From furnace repairs to new AC installations, Alpine Air handles all your heating and cooling needs in Iroquois. Our technicians are trained on the latest equipment and techniques to provide efficient, long-lasting solutions.</p>

      <h3>Committed to Iroquois</h3>
      <p>As a local company, we're invested in the Iroquois community. We take pride in providing honest, reliable service that keeps our neighbors comfortable and safe.</p>
    `,
    nearbyCommunities: ["Morrisburg", "Cardinal", "Brinston"],
    testimonials: [
      {
        customerName: "Linda S.",
        rating: 5,
        reviewText:
          "Very professional and knowledgeable. They diagnosed our furnace problem quickly and had it fixed the same day.",
        source: "google",
      },
    ],
  },
};

// Generate static params
export async function generateStaticParams() {
  const allAreas = [
    ...serviceAreas.northDundas,
    ...serviceAreas.southDundas,
  ];
  return allAreas.map((area) => ({ location: area.slug }));
}

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location } = await params;
  const data = locationData[location];

  if (!data) {
    return { title: "Location Not Found" };
  }

  return {
    title: `HVAC Services in ${data.name}, Ontario`,
    description: data.description,
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  const data = locationData[location];

  // Find the location in our navigation data
  const allAreas = [...serviceAreas.northDundas, ...serviceAreas.southDundas];
  const areaInfo = allAreas.find((a) => a.slug === location);

  if (!areaInfo) {
    notFound();
  }

  // Use default data if no specific content exists
  const locationInfo = data || {
    name: areaInfo.name,
    region: serviceAreas.northDundas.some((a) => a.slug === location)
      ? "North Dundas"
      : "South Dundas",
    description: `Professional HVAC services in ${areaInfo.name}, Ontario. Expert heating and cooling solutions for local homeowners.`,
    content: `<p>Alpine Air Heating and Cooling is proud to serve ${areaInfo.name} with professional HVAC services. Contact us today for furnace repair, AC installation, and all your heating and cooling needs.</p>`,
    nearbyCommunities: [],
    testimonials: [],
  };

  const services = [
    { name: "Furnace Repair", icon: Flame, href: "/services/furnace-repair" },
    { name: "AC Installation", icon: Snowflake, href: "/services/air-conditioning-installation" },
    { name: "Heat Pumps", icon: Flame, href: "/services/heat-pumps" },
    { name: "Maintenance Plans", icon: CheckCircle, href: "/services/hvac-maintenance-plans" },
  ];

  return (
    <>
      <Hero
        title={`HVAC Services in ${locationInfo.name}`}
        subtitle={locationInfo.region}
        description={locationInfo.description}
        size="md"
      />

      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div
              className="prose prose-lg max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: locationInfo.content }}
            />

            {/* Services Available */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Services Available in {locationInfo.name}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-alpine-green-50 transition-colors"
                  >
                    <service.icon className="w-6 h-6 text-alpine-green-600" />
                    <span className="font-medium text-gray-900">
                      {service.name}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
                  </Link>
                ))}
              </div>
              <div className="mt-4">
                <Link
                  href="/services"
                  className="text-alpine-green-700 font-semibold hover:underline"
                >
                  View All Services →
                </Link>
              </div>
            </div>

            {/* Nearby Communities */}
            {locationInfo.nearbyCommunities.length > 0 && (
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Also Serving Nearby Communities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {locationInfo.nearbyCommunities.map((community) => (
                    <span
                      key={community}
                      className="px-4 py-2 bg-gray-100 rounded-full text-gray-700"
                    >
                      {community}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Testimonials */}
            {locationInfo.testimonials.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  What {locationInfo.name} Customers Say
                </h3>
                <div className="space-y-6">
                  {locationInfo.testimonials.map((testimonial, i) => (
                    <TestimonialCard
                      key={i}
                      {...testimonial}
                      location={`${locationInfo.name}, ON`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Form */}
            <Card variant="elevated" className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Get Service in {locationInfo.name}
                </h3>
                <ContactForm
                  variant="compact"
                  defaultLocation={location}
                />
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <Card variant="bordered">
              <CardContent className="p-6">
                <h4 className="font-bold text-gray-900 mb-4">
                  Call for Service
                </h4>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 text-alpine-green-700 font-semibold text-lg hover:text-alpine-green-800"
                >
                  <Phone className="w-5 h-5" />
                  {siteConfig.phone}
                </a>
                <p className="text-sm text-gray-600 mt-2">
                  24/7 Emergency Service
                </p>
              </CardContent>
            </Card>

            {/* Location Info */}
            <Card variant="bordered">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-alpine-green-600" />
                  <span className="font-bold text-gray-900">
                    {locationInfo.region}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Serving {locationInfo.name} and surrounding communities in{" "}
                  {locationInfo.region}, Ontario.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      {/* Other Locations CTA */}
      <Section background="muted" padding="md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              Serving All of Dundas County
            </h3>
            <p className="text-gray-600 mt-1">
              View all the communities we serve in North and South Dundas.
            </p>
          </div>
          <Button variant="primary" size="lg" asChild>
            <Link href="/service-areas">
              View All Service Areas
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
