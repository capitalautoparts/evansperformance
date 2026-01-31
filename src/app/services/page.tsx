import type { Metadata } from "next";
import Link from "next/link";
import { Flame, Snowflake, Wrench, ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { serviceCategories, getServicesByCategory } from "@/data/services";

export const metadata: Metadata = {
  title: "Auto Repair Services in North Dundas & South Dundas | Evan's Performance",
  description:
    "Professional auto repair services in North Dundas and South Dundas, Ontario. Diesel repair, brake service, custom paint, vehicle restoration, and more.",
};

const categoryIcons = {
  diesel: { icon: Flame, color: "red" },
  repair: { icon: Wrench, color: "gray" },
  specialty: { icon: Wrench, color: "gray" },
};

export default function ServicesPage() {
  const dieselServices = getServicesByCategory("diesel");
  const repairServices = getServicesByCategory("repair");
  const specialtyServices = getServicesByCategory("specialty");

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-alpine-navy-800 to-alpine-navy-950 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional Auto Repair Services
            </h1>
            <p className="text-xl text-alpine-navy-100 leading-relaxed mb-8">
              Comprehensive auto repair solutions for vehicles of all makes
              in North Dundas and South Dundas, Ontario. From diesel repair
              to custom paint and bodywork, our skilled technicians deliver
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

      {/* Diesel & Performance */}
      <Section background="white" padding="lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <Flame className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Diesel & Performance
            </h2>
            <p className="text-gray-600">
              {serviceCategories.diesel.description}
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dieselServices.map((service) => (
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

      {/* Repair & Maintenance */}
      <Section background="muted" padding="lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Snowflake className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Repair & Maintenance
            </h2>
            <p className="text-gray-600">
              {serviceCategories.repair.description}
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repairServices.map((service) => (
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

      {/* Specialty Services */}
      <Section background="white" padding="lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-alpine-navy-100 rounded-xl flex items-center justify-center">
            <Wrench className="w-6 h-6 text-alpine-navy-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Additional Services
            </h2>
            <p className="text-gray-600">
              {serviceCategories.specialty.description}
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialtyServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card
                variant="elevated"
                className="h-full hover:border-alpine-navy-500 transition-colors group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-alpine-navy-100 rounded-lg flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-alpine-navy-600" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-navy-500 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-alpine-navy-600">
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
          <p className="text-xl text-alpine-navy-100 mb-8 max-w-2xl mx-auto">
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
