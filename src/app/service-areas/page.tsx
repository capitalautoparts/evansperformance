import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Phone } from "lucide-react";
import { Hero } from "@/components/common/Hero";
import { Section } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { serviceAreas } from "@/lib/constants/navigation";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Alpine Air serves North Dundas and South Dundas, Ontario with professional HVAC services. Find heating and cooling services in Winchester, Morrisburg, Chesterville, Iroquois and surrounding areas.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <Hero
        title="Our Service Areas"
        description="Proudly serving North Dundas and South Dundas, Ontario with professional heating and cooling services."
        size="md"
      />

      {/* Map Section */}
      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Serving Dundas County
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Alpine Air Heating and Cooling is your local HVAC contractor,
              serving homeowners and businesses throughout North Dundas and
              South Dundas. Our centrally located team ensures prompt service to
              all communities in the region.
            </p>
            <div className="bg-alpine-green-50 rounded-xl p-6 mb-6">
              <h3 className="font-bold text-alpine-green-800 mb-2">
                Need Service?
              </h3>
              <p className="text-gray-700 mb-4">
                Call us today for fast, reliable HVAC service in your area.
              </p>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 text-alpine-green-700 font-semibold text-lg hover:text-alpine-green-800"
              >
                <Phone className="w-5 h-5" />
                {siteConfig.phone}
              </a>
            </div>
          </div>

          {/* Placeholder for Google Map */}
          <div className="bg-gray-200 rounded-xl h-[400px] flex items-center justify-center">
            <div className="text-center text-gray-500">
              <MapPin className="w-12 h-12 mx-auto mb-2" />
              <p>Service Area Map</p>
              <p className="text-sm">(Google Maps embed goes here)</p>
            </div>
          </div>
        </div>
      </Section>

      {/* North Dundas */}
      <Section background="muted" padding="lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          North Dundas Communities
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceAreas.northDundas.map((area) => (
            <Link key={area.slug} href={`/service-areas/${area.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-green-500 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {area.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        HVAC Services in {area.name}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-alpine-green-600" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* South Dundas */}
      <Section background="white" padding="lg">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          South Dundas Communities
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceAreas.southDundas.map((area) => (
            <Link key={area.slug} href={`/service-areas/${area.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-green-500 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {area.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        HVAC Services in {area.name}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-alpine-green-600" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="primary" padding="lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Don&apos;t See Your Area?</h2>
          <p className="text-xl text-alpine-green-100 mb-8 max-w-2xl mx-auto">
            We may still be able to help! Contact us to see if we service your
            location.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-alpine-green-700"
              asChild
            >
              <a href={`tel:${siteConfig.phone}`}>
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
