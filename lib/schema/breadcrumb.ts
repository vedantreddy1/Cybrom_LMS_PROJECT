export function generateBreadcrumbSchema({ pathname }: { pathname: string }) {
  const parts = (pathname || "").split("/").filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: parts.map((part, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: part,
      item: "https://cybrom.com/" + parts.slice(0, index + 1).join("/"),
    })),
  };
}
