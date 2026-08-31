// // app/admin/seo/[id]/edit/page.tsx
// import { connectDB } from "@/lib/db";
// import SEO, { ISEO } from "@/models/SEO";
// import SeoFormClient from "@/components/seo/SeoFormClient";
// import { Card, CardHeader } from "@/components/ui/card";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";

// type Params = { params:any};

// export default async function EditPage({ params }: Params) {
//   await connectDB();

//   // ⬅ FIX: Tell TS the expected return type
//   const doc: ISEO | null = await SEO.findById(params.id).lean<ISEO>();

//   if (!doc) {
//     return <div className="p-4">SEO Record Not Found</div>;
//   }

//   const initial = {
//     metaTitle: doc.metaTitle ?? "",
//     metaDescription: doc.metaDescription ?? "",
//     metaKeywords: doc.metaKeywords ?? "",
//     canonical: doc.canonical ?? "",
//     robots: doc.robots ?? "index, follow",
//     ogTitle: doc.ogTitle ?? "",
//     ogDescription: doc.ogDescription ?? "",
//     ogImage: doc.ogImage ?? "",
//     twitterTitle: doc.twitterTitle ?? "",
//     twitterDescription: doc.twitterDescription ?? "",
//     twitterImage: doc.twitterImage ?? "",
//   };

//   return (
//     <section className="p-4">
//       <header className="mb-4 flex items-center justify-between">
//         <h1 className="text-2xl font-bold">Edit SEO</h1>
//         <Link href="/admin/seo">
//           <Button>Back</Button>
//         </Link>
//       </header>

//       <Card className="p-4">
//         <CardHeader>Edit SEO</CardHeader>
//         <SeoFormClient mode="edit" id={params.id} initial={initial} />
//       </Card>
//     </section>
//   );
// }

// app/admin/seo/[id]/edit/page.tsx

import { connectDB } from "@/lib/db";
import SEO, { ISEO } from "@/models/SEO";
import SeoFormClient from "@/components/seo/SeoFormClient";
import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditPage({ params }: Params) {
  await connectDB();

  // Next.js dynamic params are now a Promise
  const { id } = await params;

  const doc: ISEO | null = await SEO.findById(id).lean<ISEO>();

  if (!doc) {
    return <div className="p-4">SEO Record Not Found</div>;
  }

  const initial = {
    metaTitle: doc.metaTitle ?? "",
    metaDescription: doc.metaDescription ?? "",
    metaKeywords: doc.metaKeywords ?? "",
    canonical: doc.canonical ?? "",
    robots: doc.robots ?? "index, follow",
    ogTitle: doc.ogTitle ?? "",
    ogDescription: doc.ogDescription ?? "",
    ogImage: doc.ogImage ?? "",
    twitterTitle: doc.twitterTitle ?? "",
    twitterDescription: doc.twitterDescription ?? "",
    twitterImage: doc.twitterImage ?? "",
  };

  return (
    <section className="p-4">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit SEO</h1>

        <Link href="/admin/seo">
          <Button>Back</Button>
        </Link>
      </header>

      <Card className="p-4">
        <CardHeader>Edit SEO</CardHeader>

        <SeoFormClient
          mode="edit"
          id={id}
          initial={initial}
        />
      </Card>
    </section>
  );
}