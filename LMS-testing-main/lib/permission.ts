export const PERMISSIONS = [
  "dashboard",
  "programs",
  "users",
  "media",
  "integrated",
  "orbit",

  "homepage",
  "firstpage",
  "secondpage",
  "thirdpage",

  "testimonials",
  "blogs",
  "leads",

  "cta",
  "faq",

  "placements",

  "footer",

  "seo",
] as const;
export type Permission = (typeof PERMISSIONS)[number];