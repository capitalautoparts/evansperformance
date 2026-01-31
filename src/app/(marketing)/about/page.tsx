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
  Wrench,
  Gauge,
} from "lucide-react";
import { Hero } from "@/components/common/Hero";
import { Section } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Evan's Performance - Powerstroke specialist and full-service auto repair serving SD&G, Ontario. Purpose-built facility. Real expertise.",
};

export default function AboutPage() {
  return (
    <>
      <Hero
        title="The Story Behind the Shop"
        subtitle="About Evan's Performance"
        description="Purpose-built. Performance-driven. Proudly local."
        size="md"
        showCTA={false}
      />

      {/* Evan's Story — narrative-driven */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-evans-dark-900 mb-4">
              Built By a Diesel Guy, For Diesel Guys
            </h2>
            <div className="w-16 h-1 bg-evans-red-500 mx-auto" />
          </div>

          <div className="space-y-6 text-lg text-evans-dark-600 leading-relaxed">
            <p>
              Evan&apos;s Performance didn&apos;t start in a boardroom. It started in a garage,
              with a Powerstroke that needed work and a guy who wasn&apos;t satisfied with the
              options available. Too many shops treat diesel trucks like oversized cars.
              We knew there had to be a better way.
            </p>
            <p>
              What began as a passion for Ford Powerstroke engines grew into a full-service
              auto repair operation serving all of Stormont, Dundas &amp; Glengarry. Today, we
              work on everything from daily drivers to show trucks — but diesel performance
              is still in our DNA.
            </p>
            <p className="font-semibold text-evans-dark-900">
              Every vehicle that rolls through our doors gets the same thing: honest diagnostics,
              quality parts, and work we stand behind. No shortcuts. No BS.
            </p>
          </div>
        </div>
      </Section>

      {/* New Facility — prominent highlight */}
      <section className="bg-evans-dark-900 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-evans-red-500" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Gauge className="w-[500px] h-[500px]" strokeWidth={0.3} />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-evans-red-400 font-bold uppercase tracking-widest mb-4">New Facility</p>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
                Purpose-Built for Performance
              </h2>
              <p className="text-evans-dark-300 text-lg mb-8">
                Our new Chesterville facility was designed from the ground up for serious
                automotive work. Professional paint booth. Full diagnostic bay. Enough space
                to handle everything from routine maintenance to complete restorations.
              </p>
              <p className="text-evans-dark-300 text-lg">
                This isn&apos;t a converted barn or a rented bay. This is a shop built to do
                the job right.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-evans-dark-800 border border-evans-dark-700 rounded-xl p-6 text-center">
                <Wrench className="w-10 h-10 text-evans-red-500 mx-auto mb-3" />
                <p className="font-bold text-white text-lg">Full Diagnostic Bay</p>
              </div>
              <div className="bg-evans-dark-800 border border-evans-dark-700 rounded-xl p-6 text-center">
                <div className="w-10 h-10 bg-evans-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-black text-sm">PAINT</span>
                </div>
                <p className="font-bold text-white text-lg">Professional Paint Booth</p>
              </div>
              <div className="bg-evans-dark-800 border border-evans-dark-700 rounded-xl p-6 text-center">
                <Shield className="w-10 h-10 text-evans-red-500 mx-auto mb-3" />
                <p className="font-bold text-white text-lg">Licensed &amp; Insured</p>
              </div>
              <div className="bg-evans-dark-800 border border-evans-dark-700 rounded-xl p-6 text-center">
                <Clock className="w-10 h-10 text-evans-red-500 mx-auto mb-3" />
                <p className="font-bold text-white text-lg">24/7 Emergency</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values — horizontal cards */}
      <Section background="muted" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-evans-dark-900 mb-4">How We Work</h2>
          <div className="w-16 h-1 bg-evans-red-500 mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            { icon: Heart, title: "Straight Talk", desc: "We tell you what's wrong, what it costs, and how long it takes. No surprises." },
            { icon: Shield, title: "Quality First", desc: "We use quality parts and stand behind every job. Your truck deserves better than shortcuts." },
            { icon: Award, title: "Real Expertise", desc: "Diesel isn't a side gig for us. It's what we do. Powerstroke certified and factory trained." },
            { icon: Users, title: "Local Roots", desc: "We live here. We work here. Your truck is our neighbor's truck. We treat it that way." },
          ].map((value) => (
            <div key={value.title} className="flex gap-4 p-6 bg-white rounded-xl border-l-4 border-evans-red-500">
              <value.icon className="w-8 h-8 text-evans-red-500 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-evans-dark-900 mb-2">{value.title}</h3>
                <p className="text-evans-dark-500">{value.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* What We Handle */}
      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-black text-evans-dark-900 mb-6">
              What Sets Us Apart
            </h2>
            <div className="w-16 h-1 bg-evans-red-500 mb-6" />
            <ul className="space-y-4">
              {[
                "Locally owned and operated in Chesterville",
                "Powerstroke specialists — factory trained",
                "Full-service: diesel, gas, paint, restoration",
                "Purpose-built new facility",
                "Transparent, upfront pricing",
                "24/7 emergency service",
                "Satisfaction guaranteed",
                "All major brands serviced",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-evans-red-500 flex-shrink-0" />
                  <span className="text-lg text-evans-dark-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-evans-dark-900 rounded-2xl p-8 text-center text-white">
            <div className="text-6xl font-black text-evans-red-500 mb-2">
              500+
            </div>
            <p className="text-xl text-evans-dark-300 mb-8">
              Vehicles Serviced
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-black text-evans-red-400">5★</div>
                <p className="text-evans-dark-400">Google Rating</p>
              </div>
              <div>
                <div className="text-3xl font-black text-evans-red-400">24/7</div>
                <p className="text-evans-dark-400">Emergency Service</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-evans-red-500 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to See the Difference?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Bring your truck to the shop that was built for it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Get a Free Quote</Link>
            </Button>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white text-white px-7 py-3.5 rounded-lg font-bold text-lg hover:bg-white hover:text-evans-dark-900 transition-colors"
            >
              <Phone className="w-5 h-5" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
