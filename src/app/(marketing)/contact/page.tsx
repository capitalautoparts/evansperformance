import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Hero } from "@/components/common/Hero";
import { Section } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Alpine Air Heating and Cooling for HVAC services in Stormont, Dundas & Glengarry (SD&G). Get a free quote or schedule service today.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        description="Get in touch for a free quote or to schedule HVAC service. We're here to help keep your home comfortable."
        size="sm"
        showCTA={false}
      />

      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Have questions about our services? Need an estimate for a new
              installation? We&apos;re here to help. Contact us today and one of our
              friendly team members will get back to you promptly.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-alpine-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-alpine-navy-900" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-lg text-alpine-navy-900 hover:underline font-semibold"
                  >
                    {siteConfig.phone}
                  </a>
                  <p className="text-sm text-gray-600 mt-1">
                    Emergency:{" "}
                    <a
                      href={`tel:${siteConfig.emergencyPhone}`}
                      className="text-alpine-navy-900 hover:underline"
                    >
                      {siteConfig.emergencyPhone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-alpine-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-alpine-navy-900" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-lg text-alpine-navy-900 hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                  <p className="text-sm text-gray-600 mt-1">
                    We respond within 24 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-alpine-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-alpine-navy-900" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Service Area</h3>
                  <p className="text-gray-700">
                    Stormont, Dundas & Glengarry, Ontario
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Winchester, Morrisburg, Alexandria, Long Sault, Lancaster & more
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-alpine-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-alpine-navy-900" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Business Hours</h3>
                  <div className="text-gray-700">
                    <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 2:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                  <p className="text-sm text-alpine-navy-900 font-medium mt-2">
                    24/7 Emergency Service Available
                  </p>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-xl overflow-hidden h-[250px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2821.2744412123716!2d-75.27633399999999!3d44.9990485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4ccdcbca17fd95f1%3A0x31fdd55894fff100!2sAlpine%20Air!5e0!3m2!1sen!2sca!4v1768055219816!5m2!1sen!2sca"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Alpine Air Heating and Cooling location"
              />
            </div>
          </div>

          {/* Contact Form */}
          <Card variant="elevated" padding="lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Request a Free Quote
            </h2>
            <ContactForm />
          </Card>
        </div>
      </Section>

      {/* Emergency CTA */}
      <Section background="primary" padding="md">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Need Emergency Service?</h2>
          <p className="text-alpine-navy-100 mb-6 max-w-xl mx-auto">
            Our technicians are available 24/7 for heating and cooling
            emergencies. Don&apos;t wait – call now!
          </p>
          <a
            href={`tel:${siteConfig.emergencyPhone}`}
            className="inline-flex items-center gap-3 bg-white text-alpine-navy-900 px-8 py-4 rounded-xl font-bold text-xl hover:bg-alpine-navy-100 transition-colors"
          >
            <Phone className="w-6 h-6" />
            {siteConfig.emergencyPhone}
          </a>
        </div>
      </Section>
    </>
  );
}
