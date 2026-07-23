// lib/schema/registry.ts

import { generateBlogsSchema } from "./Blogs";
import { generateBreadcrumbSchema } from "./breadcrumb";
import { generateCourseSchema } from "./course";
import { generateFaqSchema } from "./faq";
import { generateOrganizationSchema } from "./organization";

export const schemaRegistry = {
  course: {
    generator: generateCourseSchema,
    getData: ({ matched }: any) => matched,
  },

  faq: {
    generator: generateFaqSchema,
    getData: ({ faqData }: any) => faqData,
  },

  breadcrumb: {
    generator: generateBreadcrumbSchema,
    getData: ({ matched }: any) => matched,
  },

  organization: {
    generator: generateOrganizationSchema,
    getData: () => undefined,
  },
  blogs: {
    generator: generateBlogsSchema,
    getData: ({ matched }: any) => matched,
  },
};
