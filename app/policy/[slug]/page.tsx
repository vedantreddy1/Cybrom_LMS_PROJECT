import { notFound } from "next/navigation";
import RichTextViewer from "@/components/policy/RichTextViewer";
import { connectDB } from '@/lib/db'; 
import Policy from "@/models/Policy";
import { buildFallbackMetadata } from "@/lib/seoMetadata";

export interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  await connectDB();
  const { slug } = await params;
  const policies = await Policy.find().lean();
  const policy = policies.find((p) => p.title === slug);

  if (!policy) {
    return { title: "Policy Not Found", robots: { index: false, follow: false } };
  }

  return buildFallbackMetadata(
    `/policy/${slug}`,
    policy.title,
    `Read the ${policy.title} policy at Cybrom Technology.`
  );
}

export default async function PolicyPage({ params }: PageProps) {
  await connectDB();

  const { slug } = await params;
  const policies = await Policy.find();
  const policy = policies.find((p) => p.title === slug);

  if (!policy) {
    notFound();
  }

  return (
    <div className="min-h-screen flex justify-center py-12 px-6">
      <div className="max-w-4xl bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6">{policy.title}</h1>
        <RichTextViewer content={policy.content} />
      </div>
    </div>
  );
}
