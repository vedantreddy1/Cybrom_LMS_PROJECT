import { Metadata } from "next";
import { getPrograms } from "@/lib/getPrograms";

export async function generateMetadata({
  params,
}: {
  params: { slug: string[] };
}): Promise<Metadata> {
  const data = await getPrograms();
  const lastSlug = params.slug?.at(-1);

  for (const program of data) {
    if (program.slug === lastSlug) {
      return {
        title: `${program.title} | Cybrom`,
        description: program.description || "Learn full stack web development from scratch with our complete course. Master HTML, CSS, JavaScript, React, Node.js, and build real-world projects. Ideal for beginners and aspiring developers.",
        keywords: program.keywords || ["Cybrom", "AI courses", "online training", program.title],
        metadataBase: new URL("https://cybrom.com"),
        alternates: {
          canonical: `/programs/${lastSlug}`,
        },
        openGraph: {
          title: `${program.title} | Cybrom`,
          description: program.description || "",
          url: `https://cybrom.com/programs/${lastSlug}`,
          siteName: "Cybrom",
          locale: "en_US",
          type: "website",
        },
        robots: {
          index: true,
          follow: true,
        },
        authors: [{ name: "Cybrom Team", url: "https://cybrom.com/about" }],
        publisher: "Cybrom",
        other: {
          lang: "en",
        },
      };
    }

    for (const subprogram of program.subprograms || []) {
      if (subprogram.slug === lastSlug) {
        return {
          title: `${subprogram.title} | ${program.title}`,
          description: subprogram.description || "Explore this subprogram in detail at Cybrom.",
          keywords: ["Cybrom", "subprogram", subprogram.title],
          metadataBase: new URL("https://cybrom.com"),
          alternates: {
            canonical: `/programs/${program.slug}/${subprogram.slug}`,
          },
          robots: { index: true, follow: true },
          authors: [{ name: "Cybrom Team" }],
          publisher: "Cybrom",
          other: { lang: "en" },
        };
      }

      for (const type of subprogram.types || []) {
        if (type.urlslug === lastSlug) {
          return {
            title: `${type.title} | ${subprogram.title}`,
            description: type.description || "Detailed course type information by Cybrom.",
            keywords: ["Cybrom", "course type", type.title],
            metadataBase: new URL("https://cybrom.com"),
            alternates: {
              canonical: `/programs/${program.slug}/${subprogram.slug}/${type.urlslug}`,
            },
            robots: { index: true, follow: true },
            authors: [{ name: "Cybrom Team" }],
            publisher: "Cybrom",
            other: { lang: "en" },
          };
        }
      }
    }
  }

  return {
    title: "404 | Not Found",
    description: "The page you’re looking for doesn’t exist on Cybrom.",
    keywords: ["404", "not found", "Cybrom"],
    metadataBase: new URL("https://cybrom.com"),
    robots: { index: false, follow: false },
    other: { lang: "en" },
  };
}
