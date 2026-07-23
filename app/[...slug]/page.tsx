// export const dynamic = "force-dynamic";
// export const revalidate = 0;

import { notFound } from "next/navigation";
import RenderProgram from "./components/RenderProgram";
import { fetchMatchedContent } from "./utils";
import { getHomepageContent } from "@/lib/secondpageapi";
import { fetchSEOBySlug } from "@/lib/seoApi";
import { buildMetadataFromSeo, buildFallbackMetadata } from "@/lib/seoMetadata";
import { getFaqBySlug } from "../api/faqSeo/faqApi";
import { generateSchemas } from "@/lib/schema";
import SchemaRenderer from "@/lib/schema/renderer";

export async function generateMetadata({ params: rawParams }: any) {
  const params = await rawParams;
  const slugArr = params?.slug;
  const lastSlug = Array.isArray(slugArr) ? slugArr.at(-1) : slugArr;
  const pathname = Array.isArray(slugArr)
    ? `/${slugArr.join("/")}`
    : `/${slugArr}`;

  const matched = await fetchMatchedContent(lastSlug);
  if (!matched) {
    return {
      title: "Page Not Found",
      description: "The page you're looking for does not exist.",
      robots: { index: false, follow: false },
    };
  }

  const seo = await fetchSEOBySlug(slugArr);

 
  if (seo) return buildMetadataFromSeo(seo, pathname);

  const title =
    matched.data?.title ||
    matched.data?.seoTitle ||
    matched.data?.name ||
    lastSlug;
  const description =
    matched.data?.description || matched.data?.seoDescription || undefined;

  return buildFallbackMetadata(pathname, title, description);
}

// 👉 STEP 2: your page component stays here
export default async function ProgramPage({
  params: rawParams,
}: {
  params: any;
}) {
  // 👉 IMPORTANT FIX: await params first
  const params = await rawParams;

  const slugArr = params.slug;
  const lastSlug = Array.isArray(slugArr) ? slugArr.at(-1) : slugArr;

  const matched = await fetchMatchedContent(lastSlug);

  if (!matched) notFound();
//   const faqData = await getFaqBySlug(matched?.data.slug);
// const seo = await fetchSEOBySlug(slugArr);
// const content =
//     matched.type === "program"
//       ? await getHomepageContent(matched.data.slug)
//       : null;


const [faqData, seo, content] = await Promise.all([
  getFaqBySlug(matched.data.slug),
  fetchSEOBySlug(slugArr),
  matched.type === "program"
    ? getHomepageContent(matched.data.slug)
    : Promise.resolve(null),
]);

const schemas = generateSchemas({
  enabledSchemas: seo?.enabledSchemas?.length
    ? seo.enabledSchemas
    : ["course", "faq"],
  customSchemas: seo?.customSchemas ?? [],
  matched,
  faqData,
});
 

  // const faqSchema =
  //   faqData.length > 0
  //     ? {
  //         "@context": "https://schema.org",
  //         "@type": "FAQPage",
  //         mainEntity: faqData.flatMap((course: any) =>
  //           course.faqs.map((faq: any) => ({
  //             "@type": "Question",
  //             name: faq.question,
  //             acceptedAnswer: {
  //               "@type": "Answer",
  //               text: faq.answer,
  //             },
  //           })),
  //         ),
  //       }
  //     : null;

  // const courseSchema = {
  //   "@context": "https://schema.org",
  //   "@type": "Course",
  //   name: matched.data.title,
  //   description: matched.data.description,
  //   provider: {
  //     "@type": "Organization",
  //     name: "Cybrom",
  //   },
  // };
 
  // return (
  //   <RenderProgram
  //     type={matched.type}
  //     data={matched.data}
  //     content={content}
  //   />
  // );
  return (
    <>
      {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseSchema),
        }}
      />

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      )} */}

      <SchemaRenderer schemas={schemas} />

      {/* <RenderProgram
        type={matched.type}
        data={matched.data}
        content={content}
      /> */}
      <RenderProgram
        type={matched.type}
        data={matched.data}
        content={content}
        context={matched.context}
      />
    </>
  );
}
