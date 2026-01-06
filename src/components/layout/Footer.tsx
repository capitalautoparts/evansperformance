import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook } from "lucide-react";
import { footerNavigation, serviceAreas } from "@/lib/constants/navigation";
import { siteConfig } from "@/lib/constants/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-alpine-green-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-alpine-cream-300 rounded-full flex items-center justify-center">
                <span className="text-alpine-green-800 font-bold text-lg">AA</span>
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">Alpine Air</p>
                <p className="text-sm text-alpine-green-200">Heating & Cooling</p>
              </div>
            </div>
            <p className="text-alpine-green-200 mb-6">
              Your trusted HVAC contractor serving North Dundas and South Dundas, Ontario.
              Professional heating and cooling services since [YEAR].
            </p>
            <div className="flex gap-4">
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-alpine-green-800 hover:bg-alpine-green-700 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={siteConfig.socialLinks.google}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-alpine-green-800 hover:bg-alpine-green-700 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Google Business"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {footerNavigation.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-alpine-green-200 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-bold text-lg mb-6">Service Areas</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              <div>
                <p className="font-semibold text-alpine-cream-300 mb-2">North Dundas</p>
                <ul className="space-y-1">
                  {serviceAreas.northDundas.slice(0, 4).map((area) => (
                    <li key={area.slug}>
                      <Link
                        href={`/service-areas/${area.slug}`}
                        className="text-sm text-alpine-green-200 hover:text-white transition-colors"
                      >
                        {area.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-alpine-cream-300 mb-2">South Dundas</p>
                <ul className="space-y-1">
                  {serviceAreas.southDundas.slice(0, 4).map((area) => (
                    <li key={area.slug}>
                      <Link
                        href={`/service-areas/${area.slug}`}
                        className="text-sm text-alpine-green-200 hover:text-white transition-colors"
                      >
                        {area.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Link
              href="/service-areas"
              className="inline-block mt-4 text-alpine-cream-300 hover:text-white font-medium transition-colors"
            >
              View All Areas →
            </Link>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-alpine-cream-300 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-alpine-green-200 text-sm">Phone</p>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="font-semibold hover:text-alpine-cream-300 transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-alpine-cream-300 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-alpine-green-200 text-sm">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold hover:text-alpine-cream-300 transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-alpine-cream-300 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-alpine-green-200 text-sm">Address</p>
                  <p className="font-semibold">
                    {siteConfig.address.city}, {siteConfig.address.province}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-alpine-cream-300 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-alpine-green-200 text-sm">Hours</p>
                  <p className="font-semibold">Mon-Fri: 8am-6pm</p>
                  <p className="text-alpine-green-200">Sat: 9am-2pm</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-alpine-green-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-alpine-green-300 text-sm">
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerNavigation.legal.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-alpine-green-300 hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
