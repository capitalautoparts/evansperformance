import { MetadataRoute } from "next";
import { getAllLocationSlugs } from "@/data/locations";
import { getAllLocationServiceCombinations } from "@/data/location-services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://alpineair.ca";

  // Static pages
  const staticPages = [
    "",
    "/services",
    "/service-areas",
    "/about",
    "/contact",
    "/testimonials",
    "/blog",
    "/privacy",
    "/terms",
    "/faq",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Service pages (using correct slugs that match actual routes)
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
    priority: 0.7,
  }));

  // Location pages - all 19 locations (Tier 1 and Tier 2)
  const locationSlugs = getAllLocationSlugs();
  const locationPages = locationSlugs.map((slug) => ({
    url: `${baseUrl}/service-areas/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Location-specific service pages (24 priority combinations)
  const locationServiceCombinations = getAllLocationServiceCombinations();
  const locationServicePages = locationServiceCombinations.map(
    ({ serviceSlug, locationSlug }) => ({
      url: `${baseUrl}/services/${serviceSlug}/${locationSlug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  return [
    ...staticPages,
    ...servicePages,
    ...locationPages,
    ...locationServicePages,
  ];
}
