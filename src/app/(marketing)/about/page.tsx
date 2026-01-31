import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Award,
  Users,
  Heart,
  Clock,
  CheckCircle,
  Phone,
} from "lucide-react";
import { Hero } from "@/components/common/Hero";
import { Section } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Evan's Performance - your trusted local auto repair specialist serving the United Counties of Stormont, Dundas and Glengarry (SD&G), Ontario since 2020.",
};

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Your comfort and satisfaction are our top priorities. We treat every home like our own.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description:
      "Honest assessments, transparent pricing, and quality work you can trust.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "We hold ourselves to the highest standards in every installation and repair.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "As a locally owned business, we're proud to serve our neighbors across SD&G.",
  },
];

const certifications = [
  "Licensed auto repair Contractors",
  "TSSA Certified Technicians",
  "HRAI Member",
  "Fully Insured & Bonded",
  "EPA 608 Certified",
  "Factory Trained on Major Brands",
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Evan's Performance"
        description="Your trusted local auto repair experts, proudly serving the United Counties of Stormont, Dundas and Glengarry (SD&G) since 2020."
        size="md"
        showCTA={false}
      />

      {/* Our Story */}
      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-gray-600">
              <p>
                Evan's Performance was founded with a simple mission:
                to provide honest, reliable auto repair services to our neighbors across
                Stormont, Dundas and Glengarry. As a locally owned and operated business, we
                understand the unique auto repair needs of homes in our
                region.
              </p>
              <p>
                Over the years, we&apos;ve built our reputation on quality
                workmanship, fair pricing, and exceptional customer service. Our
                team of certified technicians brings years of experience to every
                job, whether it&apos;s a simple repair or a complete system
                installation.
              </p>
              <p>
                We&apos;re not just another auto repair shop – we&apos;re your
                neighbors. When you call Evan's Performance, you can trust that you&apos;re
                getting the same care and attention we&apos;d give our own families.
              </p>
            </div>
          </div>
          <div className="bg-alpine-navy-100 rounded-2xl p-8 text-center">
            <div className="text-6xl font-bold text-alpine-navy-900 mb-2">
              [X]+
            </div>
            <p className="text-xl text-gray-700 mb-6">
              Years Serving SD&G
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-bold text-alpine-navy-900">
                  [X]+
                </div>
                <p className="text-gray-600">Happy Customers</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-alpine-navy-900">
                  24/7
                </div>
                <p className="text-gray-600">Emergency Service</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Our Values */}
      <Section background="muted" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            These core values guide everything we do at Evan's Performance.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => (
            <Card key={value.title} variant="elevated" className="text-center">
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-alpine-navy-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-alpine-navy-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why Choose Evan's Performance?
            </h2>
            <ul className="space-y-4">
              {[
                "Locally owned and operated",
                "Licensed, certified, and insured",
                "24/7 emergency service available",
                "Upfront, transparent pricing",
                "Satisfaction guaranteed",
                "All major brands serviced",
                "Flexible financing options",
                "Comprehensive maintenance plans",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-alpine-navy-600 flex-shrink-0" />
                  <span className="text-lg text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <Card variant="bordered">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Certifications & Credentials
              </h3>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-alpine-navy-600" />
                    <span className="text-gray-700">{cert}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Team Section Placeholder */}
      <Section background="cream" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the experienced professionals who keep SD&G comfortable.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Placeholder team members - would come from Sanity */}
          {[1, 2, 3].map((i) => (
            <Card key={i} variant="elevated" className="text-center">
              <CardContent className="p-6">
                <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  Team Member
                </h3>
                <p className="text-alpine-navy-900 font-medium mb-3">
                  Auto Repair Technician
                </p>
                <p className="text-gray-600 text-sm">
                  [X] years of experience in residential and commercial auto repair.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="primary" padding="lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Experience the Evan's Performance Difference?
          </h2>
          <p className="text-xl text-alpine-navy-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free quote on any of our auto repair services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Get a Free Quote</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-alpine-navy-900"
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
