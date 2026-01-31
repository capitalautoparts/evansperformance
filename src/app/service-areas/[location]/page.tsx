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
  Clock,
  Shield,
  Award,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { FAQSection } from "@/components/common/FAQSection";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { siteConfig } from "@/lib/constants/site";
import {
  locations,
  secondaryLocations,
  getLocationBySlug,
  getSecondaryLocationBySlug,
  getAllLocations,
  getAllLocationSlugs,
  type LocationData,
  type SecondaryLocationData,
} from "@/data/locations";
import { getServicesByCategory } from "@/data/services";

// Generate static params for all location pages (primary + secondary)
export async function generateStaticParams() {
  return getAllLocationSlugs().map((slug) => ({ location: slug }));
}

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location: slug } = await params;
  const primaryLocation = getLocationBySlug(slug);
  const secondaryLocation = getSecondaryLocationBySlug(slug);
  const location = primaryLocation || secondaryLocation;

  if (!location) {
    return { title: "Location Not Found" };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      type: "website",
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location: slug } = await params;
  const primaryLocation = getLocationBySlug(slug);
  const secondaryLocation = getSecondaryLocationBySlug(slug);

  // Determine if this is a primary or secondary location
  const isPrimary = !!primaryLocation;
  const location = primaryLocation || secondaryLocation;

  if (!location) {
    notFound();
  }

  const dieselServices = getServicesByCategory("diesel").slice(0, 3);
  const repairServices = getServicesByCategory("repair").slice(0, 3);
  const otherLocations = getAllLocations().filter((l) => l.slug !== slug);

  // For secondary locations, get the nearest primary location for linking
  const nearestPrimary = !isPrimary && secondaryLocation
    ? getLocationBySlug(secondaryLocation.nearestPrimary)
    : null;

  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Service Areas", url: `${siteConfig.url}/service-areas` },
    {
      name: location.name,
      url: `${siteConfig.url}/service-areas/${location.slug}`,
    },
  ];

  // Type guard to check if location is primary (has full content)
  const isPrimaryLocation = (loc: LocationData | SecondaryLocationData): loc is LocationData => {
    return 'localContent' in loc;
  };

  // Type guard to check if location is secondary (has localDescription and services)
  const isSecondaryLocation = (loc: LocationData | SecondaryLocationData): loc is SecondaryLocationData => {
    return 'localDescription' in loc && 'services' in loc;
  };

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero Section with H1 */}
      <section className="bg-gradient-to-br from-alpine-navy-800 to-alpine-navy-950 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <nav className="text-alpine-navy-200 text-sm mb-4">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/service-areas" className="hover:text-white">
                Service Areas
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">{location.name}</span>
            </nav>
            <div className="flex items-center gap-2 text-alpine-navy-200 mb-4">
              <MapPin className="w-5 h-5" />
              <span>{location.region}, Ontario</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {location.h1}
            </h1>
            <p className="text-xl text-alpine-navy-100 leading-relaxed">
              {location.intro}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="lg" asChild>
                <a href="#quote">Get a Free Quote</a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
                asChild
              >
                <a href={`tel:${siteConfig.phone}`}>
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Local Content - Only for primary locations */}
            {isPrimaryLocation(location) && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  About {location.name}
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {location.localContent}
                </p>
              </div>
            )}

            {/* Local Description - Only for secondary locations */}
            {isSecondaryLocation(location) && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  About {location.name}
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {location.localDescription}
                </p>
              </div>
            )}

            {/* Services List - Only for secondary locations */}
            {isSecondaryLocation(location) && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Services Available in {location.name}
                </h2>
                <ul className="space-y-3">
                  {location.services.map((service, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-alpine-navy-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Why Choose Us - Only for primary locations */}
            {isPrimaryLocation(location) && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Why {location.name} Homeowners Choose Evan's Performance
                </h2>
                <div className="space-y-6">
                  {location.whyChooseUs.map((reason, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-alpine-navy-100 flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-alpine-navy-900" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {reason.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {reason.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Services Available */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Auto Repair Services in {location.name}
              </h2>
              {isPrimaryLocation(location) && (
                <p className="text-gray-600 mb-6">{location.servicesHighlight}</p>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                {/* Diesel & Performance */}
                <div className="bg-orange-50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Flame className="w-6 h-6 text-orange-600" />
                    <h3 className="text-lg font-bold text-gray-900">
                      Diesel & Performance
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {dieselServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="flex items-center gap-2 text-gray-700 hover:text-alpine-navy-900"
                        >
                          <ArrowRight className="w-4 h-4 flex-shrink-0" />
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Repair & Maintenance */}
                <div className="bg-blue-50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Snowflake className="w-6 h-6 text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-900">
                      Repair & Maintenance
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {repairServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="flex items-center gap-2 text-gray-700 hover:text-alpine-navy-900"
                        >
                          <ArrowRight className="w-4 h-4 flex-shrink-0" />
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 text-center">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-alpine-navy-900 font-semibold hover:underline"
                >
                  View All Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Nearby Communities - Only for primary locations */}
            {isPrimaryLocation(location) && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Also Serving Nearby Communities
                </h2>
                <p className="text-gray-600 mb-4">
                  In addition to {location.name}, we provide auto repair services to
                  these nearby {location.region} communities:
                </p>
                <div className="flex flex-wrap gap-3">
                  {location.nearbyCommunities.map((community) => (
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

            {/* Link to nearest primary location - for secondary locations */}
            {!isPrimary && nearestPrimary && (
              <div className="bg-alpine-navy-50 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Nearby Service Hub
                </h2>
                <p className="text-gray-600 mb-4">
                  {location.name} is part of our {location.region} service area.
                  For more detailed information about services in your area, visit our main {nearestPrimary.name} service page.
                </p>
                <Link
                  href={`/service-areas/${nearestPrimary.slug}`}
                  className="inline-flex items-center gap-2 text-alpine-navy-900 font-semibold hover:underline"
                >
                  <MapPin className="w-4 h-4" />
                  View {nearestPrimary.name} Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}

            {/* FAQ Section */}
            <FAQSection
              faqs={location.faqs}
              title={`${location.name} Auto Repair FAQ`}
              description={`Common questions about auto repair services in ${location.name}.`}
            />

            {/* Other Service Areas */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Other Service Areas
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {otherLocations.slice(0, 6).map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/service-areas/${loc.slug}`}
                    className="group flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-alpine-navy-500 hover:bg-alpine-navy-50 transition-colors"
                  >
                    <MapPin className="w-5 h-5 text-alpine-navy-600" />
                    <div>
                      <span className="font-semibold text-gray-900 group-hover:text-alpine-navy-900">
                        {loc.name}
                      </span>
                      <p className="text-sm text-gray-500">{loc.region}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Link
                  href="/service-areas"
                  className="inline-flex items-center gap-2 text-alpine-navy-900 font-semibold hover:underline"
                >
                  View All Service Areas
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Form */}
            <Card variant="elevated" className="sticky top-24" id="quote">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Get Service in {location.name}
                </h2>
                <ContactForm variant="compact" defaultLocation={slug} />
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <Card variant="bordered">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4">
                  Call for Service
                </h3>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 text-alpine-navy-900 font-semibold text-lg hover:text-alpine-navy-800"
                >
                  <Phone className="w-5 h-5" />
                  {siteConfig.phone}
                </a>
                <p className="text-sm text-gray-600 mt-2">
                  24/7 Emergency Service
                </p>
              </CardContent>
            </Card>

            {/* Trust Badges */}
            <Card variant="bordered">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-alpine-navy-600" />
                  <span className="text-gray-700">Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-alpine-navy-600" />
                  <span className="text-gray-700">Fast Local Response</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-alpine-navy-600" />
                  <span className="text-gray-700">Satisfaction Guaranteed</span>
                </div>
              </CardContent>
            </Card>

            {/* Location Info */}
            <Card variant="bordered">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-alpine-navy-600" />
                  <span className="font-bold text-gray-900">
                    {location.region}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Proudly serving {location.name} and surrounding communities in{" "}
                  {location.region}, Ontario with professional auto repair services.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="primary" padding="lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready for Reliable auto repair Service in {location.name}?
          </h2>
          <p className="text-alpine-navy-100 text-lg mb-8 max-w-2xl mx-auto">
            Contact Evan's Performance today for professional auto repair
            services. We're your local auto repair experts in {location.region}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="lg" asChild>
              <Link href="/contact">Request Service</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10"
              asChild
            >
              <a href={`tel:${siteConfig.phone}`}>
                <Phone className="w-5 h-5 mr-2" />
                {siteConfig.phone}
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
