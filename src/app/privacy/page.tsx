import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Alpine Air Heating & Cooling",
  description:
    "Privacy policy for Alpine Air Heating and Cooling. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "January 2025";

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-alpine-green-800 to-alpine-green-900 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-alpine-green-200">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <Section background="white" padding="lg">
        <div className="max-w-3xl mx-auto prose prose-lg">
          <p className="lead text-xl text-gray-600 mb-8">
            Alpine Air Heating and Cooling (&quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;) is committed to protecting your privacy. This
            Privacy Policy explains how we collect, use, and safeguard your
            information when you visit our website or use our services.
          </p>

          <h2>Information We Collect</h2>
          <p>
            We collect information that you voluntarily provide to us when you:
          </p>
          <ul>
            <li>Fill out our contact form</li>
            <li>Request a service quote</li>
            <li>Schedule a service appointment</li>
            <li>Call or email us directly</li>
          </ul>
          <p>This information may include:</p>
          <ul>
            <li>Your name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Service address</li>
            <li>Details about your HVAC service needs</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and service requests</li>
            <li>Schedule and provide HVAC services</li>
            <li>Send appointment confirmations and reminders</li>
            <li>Follow up on completed services</li>
            <li>
              Send occasional updates about our services (with your consent)
            </li>
            <li>Improve our website and customer service</li>
          </ul>

          <h2>Information Sharing</h2>
          <p>
            We do not sell, trade, or otherwise transfer your personal
            information to third parties. We may share information only in the
            following circumstances:
          </p>
          <ul>
            <li>
              With service providers who assist us in operating our business
              (e.g., email services), who are bound by confidentiality
              agreements
            </li>
            <li>When required by law or to protect our rights</li>
            <li>With your explicit consent</li>
          </ul>

          <h2>Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal
            information from unauthorized access, alteration, disclosure, or
            destruction. However, no method of transmission over the Internet or
            electronic storage is 100% secure, and we cannot guarantee absolute
            security.
          </p>

          <h2>Cookies and Tracking</h2>
          <p>
            Our website may use cookies and similar technologies to enhance your
            browsing experience. Cookies are small files stored on your device
            that help us understand how you use our website. You can control
            cookie settings through your browser preferences.
          </p>

          <h2>Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not
            responsible for the privacy practices or content of these external
            sites. We encourage you to review the privacy policies of any
            third-party sites you visit.
          </p>

          <h2>Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Request access to the personal information we hold about you</li>
            <li>Request correction of any inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt out of marketing communications at any time</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us using the
            information provided below.
          </p>

          <h2>Children&apos;s Privacy</h2>
          <p>
            Our services are not directed to individuals under the age of 18. We
            do not knowingly collect personal information from children. If you
            believe we have inadvertently collected information from a child,
            please contact us immediately.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page with an updated revision date. We
            encourage you to review this policy periodically.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or our data
            practices, please contact us:
          </p>
          <ul>
            <li>
              <strong>Phone:</strong>{" "}
              <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <strong>Location:</strong> {siteConfig.address.city},{" "}
              {siteConfig.address.province}, {siteConfig.address.country}
            </li>
          </ul>

          <div className="mt-12 p-6 bg-gray-50 rounded-lg">
            <p className="text-gray-600 mb-4">
              Have questions about our services instead?
            </p>
            <Link
              href="/contact"
              className="text-alpine-green-700 font-semibold hover:underline"
            >
              Contact us for HVAC service inquiries →
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
