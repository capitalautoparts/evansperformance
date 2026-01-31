import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Phone, CheckCircle } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/constants/site";
import {
  getLocationsByRegion,
  getSecondaryLocationsByRegion,
} from "@/data/locations";

export const metadata: Metadata = {
  title: "Service Areas | auto repair in Stormont, Dundas & Glengarry | Evan's Performance",
  description:
    "Evan's Performance serves the United Counties of Stormont, Dundas and Glengarry (SD&G), Ontario with professional auto repair services. Find auto repair services in Winchester, Morrisburg, Alexandria, Long Sault, Lancaster and surrounding areas.",
};

export default function ServiceAreasPage() {
  // Dundas
  const northDundasPrimary = getLocationsByRegion("North Dundas");
  const southDundasPrimary = getLocationsByRegion("South Dundas");
  const northDundasSecondary = getSecondaryLocationsByRegion("North Dundas");
  const southDundasSecondary = getSecondaryLocationsByRegion("South Dundas");
  // Stormont
  const northStormontPrimary = getLocationsByRegion("North Stormont");
  const southStormontPrimary = getLocationsByRegion("South Stormont");
  const northStormontSecondary = getSecondaryLocationsByRegion("North Stormont");
  const southStormontSecondary = getSecondaryLocationsByRegion("South Stormont");
  // Glengarry
  const northGlengarryPrimary = getLocationsByRegion("North Glengarry");
  const southGlengarryPrimary = getLocationsByRegion("South Glengarry");
  const northGlengarrySecondary = getSecondaryLocationsByRegion("North Glengarry");
  const southGlengarrySecondary = getSecondaryLocationsByRegion("South Glengarry");

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-alpine-navy-800 to-alpine-navy-950 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              auto repair Service Areas in Stormont, Dundas & Glengarry
            </h1>
            <p className="text-xl text-alpine-navy-100 leading-relaxed mb-8">
              Evan's Performance proudly serves homeowners and
              businesses throughout the United Counties of Stormont, Dundas and Glengarry (SD&G), Ontario. Our
              local team provides fast, reliable auto repair services to communities
              across the region.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Overview */}
      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your Local auto repair Experts
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              As a locally-owned auto repair shop, Evan's Performance understands the unique
              auto repair needs of SD&G homes. From heritage
              properties in village centres to rural farmhouses, we have the
              expertise to keep every home comfortable year-round.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-alpine-navy-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">
                    Fast Local Response
                  </p>
                  <p className="text-gray-600 text-sm">
                    Being based in the area means quicker service when you need it
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-alpine-navy-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">
                    Knowledge of Local Homes
                  </p>
                  <p className="text-gray-600 text-sm">
                    We understand the heating needs of older and newer homes in our
                    communities
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-alpine-navy-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">
                    Community Reputation
                  </p>
                  <p className="text-gray-600 text-sm">
                    Our reputation is built on honest service to our neighbors
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-alpine-navy-50 rounded-xl p-6">
              <h3 className="font-bold text-alpine-navy-800 mb-2">
                Need Service Today?
              </h3>
              <p className="text-gray-700 mb-4">
                Call us for fast, reliable auto repair service anywhere in SD&G.
              </p>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 text-alpine-navy-900 font-semibold text-lg hover:text-alpine-navy-800"
              >
                <Phone className="w-5 h-5" />
                {siteConfig.phone}
              </a>
            </div>
          </div>

          {/* Service Area Map - SD&G Region */}
          <div className="rounded-xl overflow-hidden h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d181574.5!2d-75.15!3d45.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sca!4v1768055219816!5m2!1sen!2sca"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Evan's Performance service area - Stormont, Dundas & Glengarry"
            />
          </div>
        </div>
      </Section>

      {/* North Dundas */}
      <Section background="muted" padding="lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          North Dundas Communities
        </h2>
        <p className="text-gray-600 mb-8">
          Serving Winchester, Chesterville, and surrounding North Dundas areas
        </p>

        {/* Primary Locations with Full Content */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {northDundasPrimary.map((location) => (
            <Link key={location.slug} href={`/service-areas/${location.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-navy-500 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-alpine-navy-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-alpine-navy-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-alpine-navy-900">
                          {location.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {location.region}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-navy-600" />
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {location.metaDescription}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Secondary Communities */}
        {northDundasSecondary.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Also serving these North Dundas communities:
            </h3>
            <div className="flex flex-wrap gap-3">
              {northDundasSecondary.map((location) => (
                <Link
                  key={location.slug}
                  href={`/service-areas/${location.slug}`}
                  className="px-4 py-2 bg-white rounded-full text-gray-700 border border-gray-200 hover:border-alpine-navy-500 hover:text-alpine-navy-900 transition-colors"
                >
                  {location.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* South Dundas */}
      <Section background="white" padding="lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          South Dundas Communities
        </h2>
        <p className="text-gray-600 mb-8">
          Serving Morrisburg, Iroquois, and surrounding South Dundas areas
        </p>

        {/* Primary Locations with Full Content */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {southDundasPrimary.map((location) => (
            <Link key={location.slug} href={`/service-areas/${location.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-navy-500 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-alpine-navy-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-alpine-navy-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-alpine-navy-900">
                          {location.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {location.region}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-navy-600" />
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {location.metaDescription}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Secondary Communities */}
        {southDundasSecondary.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Also serving these South Dundas communities:
            </h3>
            <div className="flex flex-wrap gap-3">
              {southDundasSecondary.map((location) => (
                <Link
                  key={location.slug}
                  href={`/service-areas/${location.slug}`}
                  className="px-4 py-2 bg-gray-50 rounded-full text-gray-700 border border-gray-200 hover:border-alpine-navy-500 hover:text-alpine-navy-900 transition-colors"
                >
                  {location.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* North Stormont */}
      <Section background="muted" padding="lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          North Stormont Communities
        </h2>
        <p className="text-gray-600 mb-8">
          Serving Finch, Avonmore, Moose Creek and surrounding North Stormont areas
        </p>

        {/* Primary Locations with Full Content */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {northStormontPrimary.map((location) => (
            <Link key={location.slug} href={`/service-areas/${location.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-navy-500 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-alpine-navy-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-alpine-navy-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-alpine-navy-900">
                          {location.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {location.region}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-navy-600" />
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {location.metaDescription}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Secondary Communities */}
        {northStormontSecondary.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Also serving these North Stormont communities:
            </h3>
            <div className="flex flex-wrap gap-3">
              {northStormontSecondary.map((location) => (
                <Link
                  key={location.slug}
                  href={`/service-areas/${location.slug}`}
                  className="px-4 py-2 bg-white rounded-full text-gray-700 border border-gray-200 hover:border-alpine-navy-500 hover:text-alpine-navy-900 transition-colors"
                >
                  {location.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* South Stormont */}
      <Section background="white" padding="lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          South Stormont Communities
        </h2>
        <p className="text-gray-600 mb-8">
          Serving Long Sault, Ingleside, and surrounding South Stormont areas
        </p>

        {/* Primary Locations with Full Content */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {southStormontPrimary.map((location) => (
            <Link key={location.slug} href={`/service-areas/${location.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-navy-500 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-alpine-navy-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-alpine-navy-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-alpine-navy-900">
                          {location.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {location.region}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-navy-600" />
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {location.metaDescription}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Secondary Communities */}
        {southStormontSecondary.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Also serving these South Stormont communities:
            </h3>
            <div className="flex flex-wrap gap-3">
              {southStormontSecondary.map((location) => (
                <Link
                  key={location.slug}
                  href={`/service-areas/${location.slug}`}
                  className="px-4 py-2 bg-gray-50 rounded-full text-gray-700 border border-gray-200 hover:border-alpine-navy-500 hover:text-alpine-navy-900 transition-colors"
                >
                  {location.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* North Glengarry */}
      <Section background="muted" padding="lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          North Glengarry Communities
        </h2>
        <p className="text-gray-600 mb-8">
          Serving Alexandria, Maxville, and surrounding North Glengarry areas
        </p>

        {/* Primary Locations with Full Content */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {northGlengarryPrimary.map((location) => (
            <Link key={location.slug} href={`/service-areas/${location.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-navy-500 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-alpine-navy-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-alpine-navy-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-alpine-navy-900">
                          {location.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {location.region}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-navy-600" />
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {location.metaDescription}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Secondary Communities */}
        {northGlengarrySecondary.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Also serving these North Glengarry communities:
            </h3>
            <div className="flex flex-wrap gap-3">
              {northGlengarrySecondary.map((location) => (
                <Link
                  key={location.slug}
                  href={`/service-areas/${location.slug}`}
                  className="px-4 py-2 bg-white rounded-full text-gray-700 border border-gray-200 hover:border-alpine-navy-500 hover:text-alpine-navy-900 transition-colors"
                >
                  {location.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* South Glengarry */}
      <Section background="white" padding="lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          South Glengarry Communities
        </h2>
        <p className="text-gray-600 mb-8">
          Serving Lancaster, Williamstown, and surrounding South Glengarry areas
        </p>

        {/* Primary Locations with Full Content */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {southGlengarryPrimary.map((location) => (
            <Link key={location.slug} href={`/service-areas/${location.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-navy-500 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-alpine-navy-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-alpine-navy-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-alpine-navy-900">
                          {location.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {location.region}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-navy-600" />
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {location.metaDescription}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Secondary Communities */}
        {southGlengarrySecondary.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Also serving these South Glengarry communities:
            </h3>
            <div className="flex flex-wrap gap-3">
              {southGlengarrySecondary.map((location) => (
                <Link
                  key={location.slug}
                  href={`/service-areas/${location.slug}`}
                  className="px-4 py-2 bg-gray-50 rounded-full text-gray-700 border border-gray-200 hover:border-alpine-navy-500 hover:text-alpine-navy-900 transition-colors"
                >
                  {location.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* CTA */}
      <Section background="primary" padding="lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Don&apos;t See Your Area?
          </h2>
          <p className="text-xl text-alpine-navy-100 mb-8 max-w-2xl mx-auto">
            We may still be able to help! Contact us to see if we service your
            location. We regularly travel throughout Eastern Ontario for our
            customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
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
