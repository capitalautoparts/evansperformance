import Link from "next/link";
import { Home, ArrowLeft, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/lib/constants/site";

export default function NotFound() {
  return (
    <Section background="white" padding="xl">
      <div className="text-center max-w-2xl mx-auto">
        <div className="text-9xl font-bold text-alpine-green-200 mb-4">404</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have
          been moved or doesn&apos;t exist.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button variant="primary" size="lg" asChild>
            <Link href="/">
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/services">
              <ArrowLeft className="w-5 h-5 mr-2" />
              View Services
            </Link>
          </Button>
        </div>

        <div className="bg-alpine-green-50 rounded-xl p-6">
          <p className="text-gray-700 mb-4">
            Need help? Contact us directly:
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
    </Section>
  );
}
