import { JsonLd } from "./JsonLd";
import { siteConfig } from "@/lib/constants/site";

interface Review {
  author: string;
  rating: number;
  reviewBody: string;
  datePublished?: string;
}

interface AggregateRating {
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
}

interface ReviewSchemaProps {
  reviews?: Review[];
  aggregateRating?: AggregateRating;
  itemReviewed?: {
    name: string;
    type?: string;
  };
}

export function ReviewSchema({
  reviews,
  aggregateRating,
  itemReviewed = {
    name: siteConfig.name,
    type: "HVACBusiness",
  },
}: ReviewSchemaProps) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": itemReviewed.type || "LocalBusiness",
    "@id": `${siteConfig.url}#business`,
    name: itemReviewed.name,
    url: siteConfig.url,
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

  // Add individual reviews if provided
  if (reviews && reviews.length > 0) {
    schema.review = reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.author,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: review.reviewBody,
      ...(review.datePublished && { datePublished: review.datePublished }),
    }));
  }

  return <JsonLd data={schema} />;
}
