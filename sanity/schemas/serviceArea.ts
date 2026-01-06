import { defineType, defineField } from "sanity";

export const serviceArea = defineType({
  name: "serviceArea",
  title: "Service Area",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Location Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "region",
      title: "Region",
      type: "string",
      options: {
        list: [
          { title: "North Dundas", value: "north-dundas" },
          { title: "South Dundas", value: "south-dundas" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
      rows: 2,
      description: "Brief description for cards and previews",
    }),
    defineField({
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "content",
      title: "Page Content",
      type: "blockContent",
      description: "Detailed, SEO-optimized content about services in this area",
    }),
    defineField({
      name: "coordinates",
      title: "Map Coordinates",
      type: "geopoint",
    }),
    defineField({
      name: "nearbyCommunities",
      title: "Nearby Communities",
      type: "array",
      of: [{ type: "string" }],
      description: "Other communities served from this location",
    }),
    defineField({
      name: "featuredServices",
      title: "Featured Services",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "service" }],
        },
      ],
    }),
    defineField({
      name: "localTestimonials",
      title: "Local Testimonials",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "testimonial" }],
        },
      ],
    }),
    defineField({
      name: "metaTitle",
      title: "SEO Title",
      type: "string",
      description: "Leave blank to auto-generate",
    }),
    defineField({
      name: "metaDescription",
      title: "SEO Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "isPriority",
      title: "Priority Location",
      type: "boolean",
      description: "Show this location prominently",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "name",
      region: "region",
      media: "featuredImage",
    },
    prepare({ title, region, media }) {
      return {
        title,
        subtitle: region === "north-dundas" ? "North Dundas" : "South Dundas",
        media,
      };
    },
  },
});
