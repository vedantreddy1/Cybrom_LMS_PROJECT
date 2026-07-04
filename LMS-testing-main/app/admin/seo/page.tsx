// app/admin/seo/page.tsx
import React from "react";
import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SeoListClient from "@/components/seo/SeoListClient";


export const metadata = { title: "SEO - Admin" };

export default function Page() {
  return (
    <section className="p-4">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">SEO Manager</h1>
        <div>
          <Link href="/admin/seo/create">
            <Button>Create New SEO</Button>
          </Link>
        </div>
      </header>

      <Card className="p-4">
        <CardHeader>All SEO records</CardHeader>
        <SeoListClient />
      </Card>
    </section>
  );
}
