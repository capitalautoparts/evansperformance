import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  CheckCircle,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { FAQSection } from "@/components/common/FAQSection";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { siteConfig } from "@/lib/constants/site";
import { getServiceBySlug } from "@/data/services";
import { getLocationBySlug } from "@/data/locations";
import {
  getLocationServiceData,
  getAllLocationServiceCombinations,
  getLocationServicesByService,
} from "@/data/location-services";

// Generate static params for all location-service combinations
export async function generateStaticParams() {
  const combinations = getAllLocationServiceCombinations();
  return combinations.map(({ serviceSlug, locationSlug }) => ({
    slug: serviceSlug,
    location: locationSlug,
  }));
}

// Generate metadata for each location-service page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; location: string }>;
}): Promise<Metadata> {
  const { slug, location } = await params;
  const locationServiceData = getLocationServiceData(slug, location);

  if (!locationServiceData) {
    return { title: "Service Not Found" };
  }

  return {
    title: locationServiceData.metaTitle,
    description: locationServiceData.metaDescription,
    openGraph: {
      title: locationServiceData.metaTitle,
      description: locationServiceData.metaDescription,
      type: "website",
    },
  };
}

export default async function LocationServicePage({
  params,
}: {
  params: Promise<{ slug: string; location: string }>;
}) {
  const { slug, location } = await params;

  const locationServiceData = getLocationServiceData(slug, location);
  const service = getServiceBySlug(slug);
  const locationData = getLocationBySlug(location);

  if (!locationServiceData || !service || !locationData) {
    notFound();
  }

  // Get other locations for this service
  const otherLocationServices = getLocationServicesByService(slug).filter(
    (ls) => ls.locationSlug !== location
  );

  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: service.title, url: `${siteConfig.url}/services/${service.slug}` },
    {
      name: locationData.name,
      url: `${siteConfig.url}/services/${service.slug}/${location}`,
    },
  ];

  return (
    <>
      <ServiceSchema
        name={`${service.title} in ${locationData.name}`}
        description={locationServiceData.metaDescription}
        url={`/services/${slug}/${location}`}
      />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-alpine-green-800 to-alpine-green-900 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <nav className="text-alpine-green-200 text-sm mb-4">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/services" className="hover:text-white">
                Services
              </Link>
              <span className="mx-2">/</span>
              <Link href={`/services/${slug}`} className="hover:text-white">
                {service.title}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">{locationData.name}</span>
            </nav>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-alpine-cream-300" />
              <span className="text-alpine-cream-300">
                {locationData.name}, {locationData.region}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locationServiceData.h1}
            </h1>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="lg" asChild>
                <Link href="/contact">Get a Free Quote</Link>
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
        </div>
      </section>

      {/* Local Intro Section */}
      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {service.title} for {locationData.name} Homeowners
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p>{locationServiceData.localIntro}</p>
            </div>

            {/* Service Benefits - from parent service */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Why Choose Us for {service.title}
              </h3>
              <div className="space-y-4">
                {service.benefits.slice(0, 4).map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-alpine-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">
                        {benefit.title}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card variant="elevated" className="bg-alpine-green-50">
              <CardContent className="p-6">
                <h3 className="font-bold text-alpine-green-800 mb-4">
                  Need {service.title} in {locationData.name}?
                </h3>
                <p className="text-gray-700 mb-4">
                  Contact us today for fast, professional service.
                </p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-2 text-alpine-green-700 font-semibold text-lg hover:text-alpine-green-800 mb-4"
                >
                  <Phone className="w-5 h-5" />
                  {siteConfig.phone}
                </a>
                <Button variant="primary" className="w-full" asChild>
                  <Link href="/contact">Request Service</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Location Info */}
            <Card variant="bordered">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4">
                  About {locationData.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  We proudly serve {locationData.name} and surrounding{" "}
                  {locationData.region} communities with professional HVAC
                  services.
                </p>
                <Link
                  href={`/service-areas/${location}`}
                  className="inline-flex items-center text-alpine-green-700 font-medium hover:text-alpine-green-800"
                >
                  Learn more about our service in {locationData.name}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </CardContent>
            </Card>

            {/* Other Locations */}
            {otherLocationServices.length > 0 && (
              <Card variant="bordered">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-4">
                    {service.title} in Other Areas
                  </h3>
                  <ul className="space-y-2">
                    {otherLocationServices.map((ls) => {
                      const loc = getLocationBySlug(ls.locationSlug);
                      return (
                        <li key={ls.locationSlug}>
                          <Link
                            href={`/services/${slug}/${ls.locationSlug}`}
                            className="text-alpine-green-700 hover:text-alpine-green-800 hover:underline"
                          >
                            {loc?.name || ls.locationSlug}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </Section>

      {/* Process Section - from parent service */}
      <Section background="muted" padding="lg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our {service.title} Process
          </h2>
          <div className="space-y-6">
            {service.process.map((step) => (
              <div key={step.step} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-alpine-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Location-Specific FAQs */}
      <Section background="white" padding="lg">
        <FAQSection
          faqs={locationServiceData.faqs.map((faq) => ({
            question: faq.question,
            answer: faq.answer,
          }))}
          title={`${service.title} FAQs for ${locationData.name}`}
          description={`Common questions about ${service.title.toLowerCase()} services in ${locationData.name}, ${locationData.region}.`}
        />
      </Section>

      {/* Related Services */}
      <Section background="muted" padding="lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Related Services in {locationData.name}
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {service.relatedServices.slice(0, 3).map((relSlug) => {
            const relService = getServiceBySlug(relSlug);
            if (!relService) return null;
            return (
              <Link key={relSlug} href={`/services/${relSlug}`}>
                <Card
                  variant="elevated"
                  className="h-full hover:border-alpine-green-500 transition-colors group"
                >
                  <CardContent className="p-6">
                    <h3 className="font-bold text-gray-900 group-hover:text-alpine-green-700 mb-2">
                      {relService.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {relService.metaDescription}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="primary" padding="lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready for {service.title} in {locationData.name}?
          </h2>
          <p className="text-xl text-alpine-green-100 mb-8 max-w-2xl mx-auto">
            Contact Alpine Air Heating and Cooling today for professional,
            reliable HVAC service in {locationData.name} and throughout{" "}
            {locationData.region}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="lg" asChild>
              <Link href="/contact">Get a Free Quote</Link>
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

      {/* Contact Form */}
      <Section background="white" padding="lg">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Request {service.title} Service
            </h2>
            <p className="text-gray-600">
              Fill out the form below and we&apos;ll get back to you promptly.
            </p>
          </div>
          <Card variant="elevated" padding="lg">
            <ContactForm variant="compact" />
          </Card>
        </div>
      </Section>
    </>
  );
}
