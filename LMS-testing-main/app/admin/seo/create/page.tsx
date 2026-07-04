// app/admin/seo/create/page.tsx

import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import SeoFormClient from "@/components/seo/SeoFormClient";

export default function CreatePage() {
  return (
    <section className="p-4">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Create SEO</h1>
        <Link href="/admin/seo">
          <Button>Back</Button>
        </Link>
      </header>

      <Card className="p-4">
        <CardHeader>Create SEO</CardHeader>
        <SeoFormClient mode="create" />
      </Card>
     
    </section>
  );
}
