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
import {
  services,
  getServiceBySlug,
  getAllServices,
} from "@/data/services";
import { getAllLocations, getAllSecondaryLocations } from "@/data/locations";
import { isValidLocationServiceCombination, priorityLocations } from "@/data/location-services";

// Generate static params for all service pages
export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

// Generate metadata for each service page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      type: "website",
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const allServices = getAllServices();
  const relatedServices = service.relatedServices
    .map((relSlug) => allServices.find((s) => s.slug === relSlug))
    .filter(Boolean)
    .slice(0, 4);

  const locations = getAllLocations();
  const secondaryLocations = getAllSecondaryLocations();

  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: service.title, url: `${siteConfig.url}/services/${service.slug}` },
  ];

  return (
    <>
      <ServiceSchema
        name={service.title}
        description={service.metaDescription}
        url={`/services/${service.slug}`}
      />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero Section with H1 */}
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
              <span className="text-white">{service.title}</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {service.h1}
            </h1>
            <p className="text-xl text-alpine-green-100 leading-relaxed">
              {service.intro}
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
            {/* Benefits Section */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose Alpine Air for {service.title}?
              </h2>
              <div className="space-y-6">
                {service.benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-alpine-green-100 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-alpine-green-700" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Process Section */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our {service.title} Process
              </h2>
              <div className="space-y-4">
                {service.process.map((step) => (
                  <div
                    key={step.step}
                    className="flex gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-alpine-green-700 text-white flex items-center justify-center font-bold text-sm">
                        {step.step}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Issues Section */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Common {service.title} Issues We Address
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.commonIssues.map((item, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {item.issue}
                    </h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Areas Section */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Service Areas
              </h2>
              <p className="text-gray-600 mb-6">
                We provide {service.title.toLowerCase()} services throughout
                North Dundas and South Dundas, including:
              </p>

              {/* North Dundas */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">North Dundas</h3>
                <div className="flex flex-wrap gap-2">
                  {/* Primary locations first */}
                  {locations
                    .filter((loc) => loc.region === "North Dundas")
                    .map((location) => {
                      const hasLocationPage = isValidLocationServiceCombination(slug, location.slug);
                      return (
                        <Link
                          key={location.slug}
                          href={hasLocationPage
                            ? `/services/${slug}/${location.slug}`
                            : `/service-areas/${location.slug}`
                          }
                          className="inline-flex items-center gap-2 px-4 py-2 bg-alpine-green-100 text-alpine-green-800 rounded-full hover:bg-alpine-green-200 transition-colors font-medium"
                        >
                          <MapPin className="w-4 h-4" />
                          {location.name}
                        </Link>
                      );
                    })}
                  {/* Secondary locations */}
                  {secondaryLocations
                    .filter((loc) => loc.region === "North Dundas")
                    .map((location) => (
                      <Link
                        key={location.slug}
                        href={`/service-areas/${location.slug}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                      >
                        <MapPin className="w-4 h-4" />
                        {location.name}
                      </Link>
                    ))}
                </div>
              </div>

              {/* South Dundas */}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">South Dundas</h3>
                <div className="flex flex-wrap gap-2">
                  {/* Primary locations first */}
                  {locations
                    .filter((loc) => loc.region === "South Dundas")
                    .map((location) => {
                      const hasLocationPage = isValidLocationServiceCombination(slug, location.slug);
                      return (
                        <Link
                          key={location.slug}
                          href={hasLocationPage
                            ? `/services/${slug}/${location.slug}`
                            : `/service-areas/${location.slug}`
                          }
                          className="inline-flex items-center gap-2 px-4 py-2 bg-alpine-green-100 text-alpine-green-800 rounded-full hover:bg-alpine-green-200 transition-colors font-medium"
                        >
                          <MapPin className="w-4 h-4" />
                          {location.name}
                        </Link>
                      );
                    })}
                  {/* Secondary locations */}
                  {secondaryLocations
                    .filter((loc) => loc.region === "South Dundas")
                    .map((location) => (
                      <Link
                        key={location.slug}
                        href={`/service-areas/${location.slug}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                      >
                        <MapPin className="w-4 h-4" />
                        {location.name}
                      </Link>
                    ))}
                </div>
              </div>

              <p className="text-gray-500 text-sm">
                <Link href="/service-areas" className="text-alpine-green-700 hover:underline">
                  View all service areas →
                </Link>
              </p>
            </div>

            {/* FAQ Section */}
            <FAQSection
              faqs={service.faqs}
              title={`${service.title} FAQ`}
              description={`Common questions about our ${service.title.toLowerCase()} services.`}
            />

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Related Services
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {relatedServices.map((related) => (
                    <Link
                      key={related!.slug}
                      href={`/services/${related!.slug}`}
                      className="group p-4 border border-gray-200 rounded-lg hover:border-alpine-green-500 hover:bg-alpine-green-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900 group-hover:text-alpine-green-700">
                          {related!.title}
                        </h3>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-green-600" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card variant="elevated" className="sticky top-24" id="quote">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Request a Free Quote
                </h2>
                <ContactForm variant="compact" defaultService={slug} />
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <Card variant="bordered">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-4">
                  Need Immediate Help?
                </h3>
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

      {/* CTA Section */}
      <Section background="primary" padding="lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-alpine-green-100 text-lg mb-8 max-w-2xl mx-auto">
            Contact Alpine Air today for professional {service.title.toLowerCase()} services
            in North Dundas and South Dundas.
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
              <Link href="/services">
                View All Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
