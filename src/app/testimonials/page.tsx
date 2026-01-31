import type { Metadata } from "next";
import Link from "next/link";
import { Star, Quote, Phone } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ReviewSchema } from "@/components/seo/ReviewSchema";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Customer Testimonials | Evan's Performance",
  description:
    "Read what our customers say about Evan's Performance. Real reviews from vehicle owners throughout Stormont, Dundas & Glengarry (SD&G).",
};

interface Testimonial {
  name: string;
  location: string;
  service: string;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Robert T.",
    location: "Winchester",
    service: "Diesel Repair",
    rating: 5,
    text: "My Powerstroke started having injector issues and Evan's Performance diagnosed it quickly and had me back on the road within days. Expert diesel knowledge and fair pricing. Highly recommend!",
  },
  {
    name: "Patricia M.",
    location: "Morrisburg",
    service: "Custom Paint",
    rating: 5,
    text: "Had my truck repainted after some rust damage. The team at Evan's Performance was professional from start to finish. Their paint booth produces incredible results — the finish is flawless. Worth the drive from Morrisburg.",
  },
  {
    name: "James H.",
    location: "Chesterville",
    service: "General Auto Repair",
    rating: 5,
    text: "Great service from start to finish. They helped us understand what our truck needed and gave us an honest quote. The repair was done right and on time. Evan's is now our go-to shop for everything.",
  },
  {
    name: "Linda S.",
    location: "Iroquois",
    service: "Brake Service",
    rating: 5,
    text: "Very professional and knowledgeable. They diagnosed our brake issue quickly and had it fixed the same day. No pressure to buy things we didn't need. Will definitely call them again.",
  },
  {
    name: "Michael R.",
    location: "Williamsburg",
    service: "Powerstroke Performance",
    rating: 5,
    text: "Brought my 6.7L Powerstroke in for performance work and couldn't be happier. Evan's Performance really knows Ford diesel inside and out. My truck runs better than ever and tows with so much more confidence.",
  },
  {
    name: "Sarah K.",
    location: "Winchester",
    service: "Oil Change",
    rating: 5,
    text: "Quick, professional oil change service. They use the right products for my diesel truck and always check everything else while it's there. Reasonable rates and friendly service. Thank you!",
  },
  {
    name: "David and Carol W.",
    location: "Morrisburg",
    service: "Fleet Maintenance",
    rating: 5,
    text: "We've had our farm trucks maintained by Evan's Performance for two years now. They keep our vehicles running reliably and catch problems early. Having a shop we can trust saves us time and money.",
  },
  {
    name: "Jennifer L.",
    location: "South Mountain",
    service: "Vehicle Restoration",
    rating: 5,
    text: "Brought in my classic truck for restoration work. The attention to detail was incredible — bodywork, paint, mechanical — they did it all beautifully. The paint booth really makes a difference in the final product.",
  },
  {
    name: "Tom B.",
    location: "Chesterville",
    service: "General Maintenance",
    rating: 4,
    text: "Reliable service year after year. They show up when they say they will and take good care of our vehicles. Always honest about what needs attention and what can wait.",
  },
  {
    name: "Anne M.",
    location: "Iroquois",
    service: "Diesel Diagnostics",
    rating: 5,
    text: "Had a check engine light on my Duramax that another shop couldn't figure out. Evan's Performance nailed the diagnosis and fixed it properly. They really know diesel trucks. Already recommended them to friends.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-5 h-5 ${
            i < rating
              ? "fill-yellow-400 text-yellow-400"
              : "fill-gray-200 text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function TestimonialsPage() {
  const averageRating =
    testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length;

  // Prepare reviews for schema
  const schemaReviews = testimonials.map((t) => ({
    author: t.name,
    rating: t.rating,
    reviewBody: t.text,
  }));

  return (
    <>
      <ReviewSchema
        reviews={schemaReviews}
        aggregateRating={{
          ratingValue: Math.round(averageRating * 10) / 10,
          reviewCount: testimonials.length,
        }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-alpine-navy-800 to-alpine-navy-950 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Customers Say
          </h1>
          <p className="text-xl text-alpine-navy-100 mb-6 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what vehicle owners
            throughout Stormont, Dundas & Glengarry have to say about their
            experience with Evan&apos;s Performance.
          </p>
          <div className="flex items-center justify-center gap-3">
            <StarRating rating={5} />
            <span className="text-xl font-semibold">
              {averageRating.toFixed(1)} Average Rating
            </span>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <Section background="white" padding="lg">
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} variant="bordered" className="h-full">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-alpine-navy-100 flex items-center justify-center flex-shrink-0">
                    <Quote className="w-6 h-6 text-alpine-navy-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {testimonial.location}, ON
                    </p>
                    <p className="text-sm text-alpine-navy-600">
                      {testimonial.service}
                    </p>
                  </div>
                </div>
                <StarRating rating={testimonial.rating} />
                <p className="mt-4 text-gray-600 leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="muted" padding="lg">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Experience the Evan&apos;s Performance Difference?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join our satisfied customers throughout SD&G. Contact us
            today for reliable, professional auto repair service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" asChild>
              <Link href="/contact">Request Service</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={`tel:${siteConfig.phone}`}>
                <Phone className="w-5 h-5 mr-2" />
                {siteConfig.phone}
              </a>
            </Button>
          </div>
        </div>
      </Section>

      {/* Leave a Review Section */}
      <Section background="white" padding="md">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Are You a Customer?
          </h2>
          <p className="text-gray-600 mb-4">
            We&apos;d love to hear about your experience! Your feedback helps us
            improve and helps other vehicle owners find reliable auto repair service.
          </p>
          <p className="text-gray-600">
            Call us at{" "}
            <a
              href={`tel:${siteConfig.phone}`}
              className="text-alpine-navy-900 font-semibold hover:underline"
            >
              {siteConfig.phone}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-alpine-navy-900 font-semibold hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            to share your feedback.
          </p>
        </div>
      </Section>
    </>
  );
}
