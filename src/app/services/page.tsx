import type { Metadata } from "next";
import Link from "next/link";
import { Flame, Snowflake, Wrench, ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { serviceCategories, getServicesByCategory } from "@/data/services";

export const metadata: Metadata = {
  title: "HVAC Services in North Dundas & South Dundas | Alpine Air",
  description:
    "Professional heating and cooling services in North Dundas and South Dundas, Ontario. Furnace repair, AC installation, heat pumps, duct cleaning, and more.",
};

const categoryIcons = {
  heating: { icon: Flame, color: "orange" },
  cooling: { icon: Snowflake, color: "blue" },
  other: { icon: Wrench, color: "alpine-green" },
};

export default function ServicesPage() {
  const heatingServices = getServicesByCategory("heating");
  const coolingServices = getServicesByCategory("cooling");
  const otherServices = getServicesByCategory("other");

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-alpine-green-800 to-alpine-green-900 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional HVAC Services
            </h1>
            <p className="text-xl text-alpine-green-100 leading-relaxed mb-8">
              Comprehensive heating and cooling solutions for homes and
              businesses in North Dundas and South Dundas, Ontario. From furnace
              repair to AC installation, our certified technicians deliver
              quality service you can trust.
            </p>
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
                <Link href="/service-areas">View Service Areas</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Heating Services */}
      <Section background="white" padding="lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <Flame className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Heating Services
            </h2>
            <p className="text-gray-600">
              {serviceCategories.heating.description}
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {heatingServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-orange-400 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Flame className="w-5 h-5 text-orange-600" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-orange-500 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {service.metaDescription}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* Cooling Services */}
      <Section background="muted" padding="lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Snowflake className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Cooling Services
            </h2>
            <p className="text-gray-600">
              {serviceCategories.cooling.description}
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coolingServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-blue-400 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Snowflake className="w-5 h-5 text-blue-600" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {service.metaDescription}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* Other Services */}
      <Section background="white" padding="lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-alpine-green-100 rounded-xl flex items-center justify-center">
            <Wrench className="w-6 h-6 text-alpine-green-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Additional Services
            </h2>
            <p className="text-gray-600">
              {serviceCategories.other.description}
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-green-500 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-alpine-green-100 rounded-lg flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-alpine-green-600" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-green-500 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-alpine-green-600">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {service.metaDescription}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="primary" padding="lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Not Sure What You Need?
          </h2>
          <p className="text-xl text-alpine-green-100 mb-8 max-w-2xl mx-auto">
            Contact us for a free consultation. Our experts will assess your
            needs and recommend the best solution for your home.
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
              <Link href="/service-areas">
                View Service Areas
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
