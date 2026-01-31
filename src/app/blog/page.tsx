import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Wrench, ArrowRight, Car, Paintbrush } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Auto Repair Tips & News | Evan's Performance Blog",
  description:
    "Auto repair tips, maintenance advice, and industry news from Evan's Performance. Coming soon - helpful articles for vehicle owners in North & South Dundas.",
};

const upcomingTopics = [
  {
    title: "Diesel Maintenance Tips for Winter",
    description:
      "Essential maintenance tips to keep your diesel engine running reliably through harsh Ontario winters.",
    icon: Wrench,
    color: "orange",
  },
  {
    title: "When to Replace Your Brake Pads",
    description:
      "Know the warning signs and recommended intervals for brake pad replacement to stay safe on the road.",
    icon: Car,
    color: "blue",
  },
  {
    title: "Benefits of Custom Paint Protection",
    description:
      "Everything you need to know about protecting your vehicle's finish with quality paint and coatings.",
    icon: Paintbrush,
    color: "green",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-alpine-navy-800 to-alpine-navy-950 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-alpine-navy-900 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Auto Repair Tips & News
          </h1>
          <p className="text-xl text-alpine-navy-100 max-w-2xl mx-auto">
            Helpful articles, maintenance tips, and industry insights for
            vehicle owners in North Dundas and South Dundas.
          </p>
        </div>
      </section>

      {/* Coming Soon Section */}
      <Section background="white" padding="lg">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-alpine-navy-100 text-alpine-navy-900 rounded-full text-sm font-semibold mb-6">
            Coming Soon
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            We&apos;re Preparing Helpful Content for You
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Our team is working on articles to help you get the most out of your
            vehicle. Check back soon for tips on maintenance, performance upgrades,
            and making smart decisions about your car or truck.
          </p>

          {/* Upcoming Topics */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {upcomingTopics.map((topic, index) => (
              <Card key={index} variant="bordered" className="text-left">
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                      topic.color === "orange"
                        ? "bg-orange-100"
                        : topic.color === "blue"
                          ? "bg-blue-100"
                          : "bg-alpine-navy-100"
                    }`}
                  >
                    <topic.icon
                      className={`w-6 h-6 ${
                        topic.color === "orange"
                          ? "text-orange-600"
                          : topic.color === "blue"
                            ? "text-blue-600"
                            : "text-alpine-navy-600"
                      }`}
                    />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{topic.title}</h3>
                  <p className="text-sm text-gray-600">{topic.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* In the Meantime Section */}
      <Section background="muted" padding="lg">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            In the Meantime...
          </h2>
          <p className="text-gray-600 mb-8">
            Have questions about your vehicle? We&apos;re here to help.
            Check out our services or get in touch directly.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
            <Link
              href="/services"
              className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-alpine-navy-500 transition-colors group"
            >
              <span className="font-semibold text-gray-900">Our Services</span>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-navy-600" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-alpine-navy-500 transition-colors group"
            >
              <span className="font-semibold text-gray-900">Contact Us</span>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-alpine-navy-600" />
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="primary" padding="lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need Auto Repair Help Now?
          </h2>
          <p className="text-alpine-navy-100 text-lg mb-8 max-w-2xl mx-auto">
            Don&apos;t wait for our blog - contact us directly for expert advice
            and service. We&apos;re happy to answer your auto repair questions.
          </p>
          <Button variant="cta" size="lg" asChild>
            <Link href="/contact">Get Expert Help</Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
