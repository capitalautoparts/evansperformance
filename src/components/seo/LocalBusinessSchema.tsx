import { JsonLd } from "./JsonLd";
import { siteConfig } from "@/lib/constants/site";

interface AggregateRating {
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
}

interface LocalBusinessSchemaProps {
  name?: string;
  description?: string;
  image?: string;
  aggregateRating?: AggregateRating;
}

export function LocalBusinessSchema({
  name = siteConfig.name,
  description = siteConfig.description,
  image,
  aggregateRating,
}: LocalBusinessSchemaProps) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${siteConfig.url}#business`,
    name,
    description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: image || `${siteConfig.url}/images/logo.png`,
    logo: `${siteConfig.url}/images/logo.png`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.province,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.latitude,
      longitude: siteConfig.coordinates.longitude,
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "United Counties of Stormont, Dundas and Glengarry",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Ontario",
          containedInPlace: {
            "@type": "Country",
            name: "Canada",
          },
        },
      },
      {
        "@type": "AdministrativeArea",
        name: "North Dundas",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Ontario",
        },
      },
      {
        "@type": "AdministrativeArea",
        name: "South Dundas",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Ontario",
        },
      },
      {
        "@type": "AdministrativeArea",
        name: "North Stormont",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Ontario",
        },
      },
      {
        "@type": "AdministrativeArea",
        name: "South Stormont",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Ontario",
        },
      },
      {
        "@type": "AdministrativeArea",
        name: "North Glengarry",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Ontario",
        },
      },
      {
        "@type": "AdministrativeArea",
        name: "South Glengarry",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Ontario",
        },
      },
      {
        "@type": "AdministrativeArea",
        name: "Russell Township",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Ontario",
        },
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "14:00",
      },
    ],
    sameAs: [
      siteConfig.socialLinks.facebook,
      siteConfig.socialLinks.google,
    ].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Auto Repair Services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Repair Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Diesel Repair",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "General Auto Repair",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Brake Service",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Specialty Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Custom Paint & Bodywork",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Vehicle Restoration",
              },
            },
          ],
        },
      ],
    },
  };

  // Add aggregate rating if provided
  if (aggregateRating) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: aggregateRating.ratingValue,
      reviewCount: aggregateRating.reviewCount,
      bestRating: aggregateRating.bestRating || 5,
      worstRating: aggregateRating.worstRating || 1,
    };
  }

  return <JsonLd data={schema} />;
}
