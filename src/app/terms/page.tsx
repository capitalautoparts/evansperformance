import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Terms of Service | Alpine Air Heating & Cooling",
  description:
    "Terms of service for Alpine Air Heating and Cooling. Review our service agreement, warranty information, and policies.",
};

export default function TermsOfServicePage() {
  const lastUpdated = "January 2025";

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-alpine-green-800 to-alpine-green-900 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-alpine-green-200">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <Section background="white" padding="lg">
        <div className="max-w-3xl mx-auto prose prose-lg">
          <p className="lead text-xl text-gray-600 mb-8">
            These Terms of Service (&quot;Terms&quot;) govern your use of
            Alpine Air Heating and Cooling&apos;s website and HVAC services.
            By using our website or engaging our services, you agree to these
            Terms.
          </p>

          <h2>Service Agreement</h2>
          <p>
            When you request HVAC services from Alpine Air Heating and Cooling,
            you enter into a service agreement with us. This agreement includes:
          </p>
          <ul>
            <li>
              A description of the work to be performed, provided before service
              begins
            </li>
            <li>An estimate or quote for the cost of services</li>
            <li>
              Any warranties or guarantees applicable to the specific service
            </li>
          </ul>
          <p>
            For larger installations or repairs, we will provide a written
            estimate that requires your approval before work begins.
          </p>

          <h2>Scheduling and Appointments</h2>
          <p>
            We strive to arrive within the scheduled appointment window. If we
            anticipate any delays, we will contact you as soon as possible to
            reschedule if needed.
          </p>
          <p>
            <strong>Cancellation Policy:</strong> If you need to cancel or
            reschedule an appointment, please notify us at least 24 hours in
            advance. Repeated no-shows or late cancellations may result in a
            service fee for future appointments.
          </p>

          <h2>Pricing and Payment</h2>
          <ul>
            <li>
              <strong>Estimates:</strong> We provide free estimates for most
              services. Estimates are valid for 30 days unless otherwise stated.
            </li>
            <li>
              <strong>Diagnostic Fees:</strong> A diagnostic fee may apply for
              service calls to identify problems. This fee is typically waived
              if you proceed with recommended repairs.
            </li>
            <li>
              <strong>Payment:</strong> Payment is due upon completion of
              service unless other arrangements have been made. We accept cash,
              cheque, and major credit cards.
            </li>
            <li>
              <strong>Financing:</strong> Financing options may be available for
              larger installations. Ask us for details.
            </li>
          </ul>

          <h2>Warranty and Guarantees</h2>
          <h3>Workmanship Warranty</h3>
          <p>
            We stand behind our work. Our standard workmanship warranty covers
            labour and installation for one year from the date of service. If an
            issue arises due to our workmanship within this period, we will
            return to correct it at no additional charge.
          </p>

          <h3>Manufacturer Warranties</h3>
          <p>
            Equipment we install is covered by the manufacturer&apos;s warranty.
            Warranty terms vary by manufacturer and product. We will provide you
            with warranty documentation and assist with any warranty claims
            during the coverage period.
          </p>

          <h3>Warranty Exclusions</h3>
          <p>Warranties do not cover:</p>
          <ul>
            <li>Damage caused by misuse, neglect, or lack of maintenance</li>
            <li>Damage from power surges, floods, or other external events</li>
            <li>
              Repairs or modifications performed by others after our service
            </li>
            <li>Normal wear and tear</li>
          </ul>

          <h2>Property Access and Preparation</h2>
          <p>To ensure efficient service, you agree to:</p>
          <ul>
            <li>
              Provide safe and reasonable access to HVAC equipment and work
              areas
            </li>
            <li>
              Clear the area around equipment of personal items and obstructions
            </li>
            <li>Secure pets during service visits</li>
            <li>
              Ensure an adult (18+) is present during the service appointment
            </li>
          </ul>

          <h2>Emergency Services</h2>
          <p>
            We offer emergency HVAC services for urgent heating and cooling
            failures. Emergency service rates may be higher than standard rates,
            particularly for after-hours, weekend, or holiday calls. Emergency
            rates will be communicated before service begins.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            Alpine Air Heating and Cooling&apos;s liability is limited to the
            cost of the services provided. We are not liable for:
          </p>
          <ul>
            <li>
              Indirect, incidental, or consequential damages (including lost
              profits or data)
            </li>
            <li>Pre-existing conditions not caused by our services</li>
            <li>
              Damage resulting from customer modifications or improper use of
              equipment
            </li>
          </ul>
          <p>
            We carry appropriate insurance coverage for our work. Certificate of
            insurance available upon request.
          </p>

          <h2>Dispute Resolution</h2>
          <p>
            If you are not satisfied with our services, please contact us
            directly. We are committed to resolving issues fairly and promptly.
            Most concerns can be addressed through direct communication with our
            team.
          </p>

          <h2>Website Use</h2>
          <p>
            The content on our website is provided for general information
            purposes. While we strive to keep information accurate and
            up-to-date, we make no warranties about the completeness or accuracy
            of website content.
          </p>
          <p>
            You may not use our website for any unlawful purpose or in any way
            that could damage, disable, or impair the site.
          </p>

          <h2>Changes to Terms</h2>
          <p>
            We reserve the right to update these Terms at any time. Changes will
            be posted on this page with an updated revision date. Continued use
            of our services after changes constitutes acceptance of the revised
            Terms.
          </p>

          <h2>Governing Law</h2>
          <p>
            These Terms are governed by the laws of the Province of Ontario,
            Canada. Any disputes will be resolved in the courts of Ontario.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions about these Terms or our services, please
            contact us:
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
            <p className="text-gray-600 mb-4">Ready to schedule service?</p>
            <Link
              href="/contact"
              className="text-alpine-green-700 font-semibold hover:underline"
            >
              Contact us to get started →
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
