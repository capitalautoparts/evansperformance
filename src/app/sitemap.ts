import { MetadataRoute } from "next";
import { serviceAreas } from "@/lib/constants/navigation";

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
    "/faq",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Service pages
  const servicePages = [
    "furnace-repair",
    "furnace-installation",
    "furnace-maintenance",
    "heat-pumps",
    "boiler-services",
    "air-conditioning-installation",
    "air-conditioning-repair",
    "ac-maintenance",
    "ductless-mini-splits",
    "indoor-air-quality",
    "duct-cleaning",
    "thermostat-installation",
    "hvac-maintenance-plans",
  ].map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Location pages
  const allAreas = [...serviceAreas.northDundas, ...serviceAreas.southDundas];
  const locationPages = allAreas.map((area) => ({
    url: `${baseUrl}/service-areas/${area.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages, ...locationPages];
}
