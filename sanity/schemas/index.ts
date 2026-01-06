import { siteSettings } from "./siteSettings";
import { service } from "./service";
import { serviceArea } from "./serviceArea";
import { testimonial } from "./testimonial";
import { blogPost } from "./blogPost";
import { teamMember } from "./teamMember";
import { faq } from "./faq";
import { blockContent } from "./blockContent";

export const schemaTypes = [
  // Document types
  siteSettings,
  service,
  serviceArea,
  testimonial,
  blogPost,
  teamMember,
  faq,
  // Object types
  blockContent,
];
