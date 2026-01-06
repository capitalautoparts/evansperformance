import { groq } from "next-sanity";

// Site Settings
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteName,
    logo,
    phone,
    emergencyPhone,
    email,
    address,
    businessHours,
    socialLinks,
    seoDescription
  }
`;

// Services
export const allServicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id,
    title,
    slug,
    category,
    shortDescription,
    featuredImage,
    icon
  }
`;

export const servicesByCategoryQuery = groq`
  *[_type == "service" && category == $category] | order(order asc) {
    _id,
    title,
    slug,
    category,
    shortDescription,
    featuredImage,
    icon
  }
`;

export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    category,
    shortDescription,
    featuredImage,
    icon,
    content,
    features,
    faqs,
    metaTitle,
    metaDescription
  }
`;

export const serviceSlugsQuery = groq`
  *[_type == "service" && defined(slug.current)][].slug.current
`;

// Service Areas
export const allServiceAreasQuery = groq`
  *[_type == "serviceArea"] | order(isPriority desc, name asc) {
    _id,
    name,
    slug,
    region,
    description,
    featuredImage,
    isPriority,
    nearbyCommunities
  }
`;

export const serviceAreasByRegionQuery = groq`
  *[_type == "serviceArea" && region == $region] | order(isPriority desc, name asc) {
    _id,
    name,
    slug,
    region,
    description,
    featuredImage,
    isPriority,
    nearbyCommunities
  }
`;

export const serviceAreaBySlugQuery = groq`
  *[_type == "serviceArea" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    region,
    description,
    featuredImage,
    content,
    coordinates,
    nearbyCommunities,
    featuredServices[]-> {
      _id,
      title,
      slug,
      shortDescription,
      icon
    },
    localTestimonials[]-> {
      _id,
      customerName,
      rating,
      reviewText,
      source
    },
    metaTitle,
    metaDescription
  }
`;

export const serviceAreaSlugsQuery = groq`
  *[_type == "serviceArea" && defined(slug.current)][].slug.current
`;

// Testimonials
export const featuredTestimonialsQuery = groq`
  *[_type == "testimonial" && featured == true] | order(date desc) [0...6] {
    _id,
    customerName,
    locationText,
    rating,
    reviewText,
    source,
    date
  }
`;

export const allTestimonialsQuery = groq`
  *[_type == "testimonial"] | order(date desc) {
    _id,
    customerName,
    location-> { name },
    locationText,
    rating,
    reviewText,
    source,
    date,
    serviceProvided-> { title }
  }
`;

// Blog Posts
export const recentBlogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) [0...$limit] {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    categories,
    publishedAt
  }
`;

export const allBlogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    categories,
    publishedAt
  }
`;

export const blogPostBySlugQuery = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    content,
    categories,
    relatedServices[]-> {
      _id,
      title,
      slug
    },
    publishedAt,
    metaTitle,
    metaDescription
  }
`;

export const blogPostSlugsQuery = groq`
  *[_type == "blogPost" && defined(slug.current)][].slug.current
`;

// Team Members
export const allTeamMembersQuery = groq`
  *[_type == "teamMember"] | order(order asc) {
    _id,
    name,
    role,
    photo,
    bio,
    certifications,
    yearsExperience
  }
`;

// FAQs
export const allFaqsQuery = groq`
  *[_type == "faq"] | order(order asc) {
    _id,
    question,
    answer,
    category
  }
`;

export const faqsByCategoryQuery = groq`
  *[_type == "faq" && category == $category] | order(order asc) {
    _id,
    question,
    answer,
    category
  }
`;
