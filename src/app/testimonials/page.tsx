import type { Metadata } from "next";
import Link from "next/link";
import { Star, Quote, Phone } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ReviewSchema } from "@/components/seo/ReviewSchema";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Customer Testimonials | Alpine Air Heating & Cooling",
  description:
    "Read what our customers say about Alpine Air Heating and Cooling. Real reviews from homeowners in Winchester, Morrisburg, and throughout North & South Dundas.",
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
    service: "Furnace Repair",
    rating: 5,
    text: "Our furnace stopped working on the coldest night of the year. Alpine Air came out within hours and had us warm again before bedtime. Excellent emergency service and fair pricing. Highly recommend!",
  },
  {
    name: "Patricia M.",
    location: "Morrisburg",
    service: "AC Installation",
    rating: 5,
    text: "We finally decided to add central air to our home. The team at Alpine Air was professional from start to finish. They helped us choose the right system for our house and completed the installation in one day. Our home has never been more comfortable in summer.",
  },
  {
    name: "James H.",
    location: "Chesterville",
    service: "Furnace Installation",
    rating: 5,
    text: "Great service from start to finish. They helped us understand our options and choose a furnace that fit our budget. The installation was clean and efficient, and they took time to explain how to use the new thermostat.",
  },
  {
    name: "Linda S.",
    location: "Iroquois",
    service: "Furnace Repair",
    rating: 5,
    text: "Very professional and knowledgeable. They diagnosed our furnace problem quickly and had it fixed the same day. No pressure to buy things we didn't need. Will definitely call them again.",
  },
  {
    name: "Michael R.",
    location: "Williamsburg",
    service: "Heat Pump",
    rating: 5,
    text: "We switched from oil heat to a heat pump and couldn't be happier. Alpine Air handled everything professionally and our heating bills have dropped significantly. The system works great even in the coldest weather.",
  },
  {
    name: "Sarah K.",
    location: "Winchester",
    service: "AC Repair",
    rating: 5,
    text: "Our AC stopped cooling right before a family gathering. Alpine Air fit us in the same day and got it working perfectly. Reasonable rates and friendly service. Thank you!",
  },
  {
    name: "David and Carol W.",
    location: "Morrisburg",
    service: "Maintenance Plan",
    rating: 5,
    text: "We've been on their maintenance plan for two years now. They always call to schedule at convenient times, the technicians are thorough and polite, and we haven't had a single breakdown since we started. Peace of mind is worth it.",
  },
  {
    name: "Jennifer L.",
    location: "South Mountain",
    service: "Ductless Mini-Split",
    rating: 5,
    text: "Added a mini-split to our addition that never had proper heating or cooling. What a difference! The installation was quick and clean, and the unit is whisper quiet. Wish we'd done it sooner.",
  },
  {
    name: "Tom B.",
    location: "Chesterville",
    service: "Furnace Maintenance",
    rating: 4,
    text: "Reliable service year after year. They show up when they say they will and take good care of our furnace. Always honest about what needs attention and what can wait.",
  },
  {
    name: "Anne M.",
    location: "Iroquois",
    service: "Thermostat Installation",
    rating: 5,
    text: "Had a smart thermostat installed and it's been wonderful. The technician set everything up, connected it to our phones, and showed us all the features. Already noticing savings on our energy bills.",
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
      <section className="bg-gradient-to-br from-alpine-green-800 to-alpine-green-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Customers Say
          </h1>
          <p className="text-xl text-alpine-green-100 mb-6 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what homeowners
            throughout North Dundas and South Dundas have to say about their
            experience with Alpine Air.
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
                  <div className="w-12 h-12 rounded-full bg-alpine-green-100 flex items-center justify-center flex-shrink-0">
                    <Quote className="w-6 h-6 text-alpine-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {testimonial.location}, ON
                    </p>
                    <p className="text-sm text-alpine-green-600">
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
            Ready to Experience the Alpine Air Difference?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join our satisfied customers throughout Dundas County. Contact us
            today for reliable, professional HVAC service.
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
            improve and helps other homeowners find reliable HVAC service.
          </p>
          <p className="text-gray-600">
            Call us at{" "}
            <a
              href={`tel:${siteConfig.phone}`}
              className="text-alpine-green-700 font-semibold hover:underline"
            >
              {siteConfig.phone}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-alpine-green-700 font-semibold hover:underline"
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
