import { MetadataRoute } from "next";
import { getAllLocationSlugs } from "@/data/locations";
import { getAllLocationServiceCombinations } from "@/data/location-services";

// Tier 1 locations (population centers) get higher priority
const tier1Locations = [
  "winchester",
  "morrisburg",
  "alexandria",
  "long-sault",
  "lancaster",
  "maxville",
  "embrun",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://alpineair.ca";

  // Homepage - highest priority
  const homepage = {
    url: baseUrl,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 1,
  };

  // Core pages - high priority, monthly updates
  const corePages = ["/services", "/service-areas", "/contact", "/testimonials"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })
  );

  // Static pages - lower priority, yearly updates
  const staticPages = ["/about", "/blog", "/privacy", "/terms", "/faq"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })
  );

  // Service pages - high priority for main services
  const servicePages = [
    "furnace-repair",
    "furnace-installation",
    "furnace-maintenance",
    "heat-pumps",
    "boiler-services",
    "ac-installation",
    "ac-repair",
    "ac-maintenance",
    "ductless-mini-splits",
    "indoor-air-quality",
    "duct-cleaning",
    "thermostat-installation",
    "maintenance-plans",
  ].map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Location pages - tiered priority based on population
  const locationSlugs = getAllLocationSlugs();
  const locationPages = locationSlugs.map((slug) => ({
    url: `${baseUrl}/service-areas/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: tier1Locations.includes(slug) ? 0.8 : 0.7,
  }));

  // Location-specific service pages - tiered priority
  const locationServiceCombinations = getAllLocationServiceCombinations();
  const locationServicePages = locationServiceCombinations.map(
    ({ serviceSlug, locationSlug }) => ({
      url: `${baseUrl}/services/${serviceSlug}/${locationSlug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: tier1Locations.includes(locationSlug) ? 0.7 : 0.6,
    })
  );

  return [
    homepage,
    ...corePages,
    ...staticPages,
    ...servicePages,
    ...locationPages,
    ...locationServicePages,
  ];
}
