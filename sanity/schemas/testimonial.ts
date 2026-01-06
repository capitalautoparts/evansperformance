import { defineType, defineField } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "customerName",
      title: "Customer Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "reference",
      to: [{ type: "serviceArea" }],
    }),
    defineField({
      name: "locationText",
      title: "Location (Text)",
      type: "string",
      description: "Alternative to reference, e.g., 'Winchester, ON'",
    }),
    defineField({
      name: "rating",
      title: "Rating",
      type: "number",
      validation: (Rule) => Rule.required().min(1).max(5),
      options: {
        list: [
          { title: "5 Stars", value: 5 },
          { title: "4 Stars", value: 4 },
          { title: "3 Stars", value: 3 },
          { title: "2 Stars", value: 2 },
          { title: "1 Star", value: 1 },
        ],
      },
    }),
    defineField({
      name: "reviewText",
      title: "Review Text",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "source",
      title: "Source",
      type: "string",
      options: {
        list: [
          { title: "Google", value: "google" },
          { title: "HomeStars", value: "homestars" },
          { title: "Facebook", value: "facebook" },
          { title: "Direct", value: "direct" },
        ],
      },
    }),
    defineField({
      name: "date",
      title: "Review Date",
      type: "date",
    }),
    defineField({
      name: "serviceProvided",
      title: "Service Provided",
      type: "reference",
      to: [{ type: "service" }],
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      description: "Show on homepage and key pages",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "customerName",
      rating: "rating",
      location: "locationText",
    },
    prepare({ title, rating, location }) {
      const stars = "★".repeat(rating || 0) + "☆".repeat(5 - (rating || 0));
      return {
        title,
        subtitle: `${stars} - ${location || "No location"}`,
      };
    },
  },
});
