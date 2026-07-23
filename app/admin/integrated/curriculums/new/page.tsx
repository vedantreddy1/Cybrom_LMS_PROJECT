"use client";

import CurriculumForm from "@/components/integrated/curriculum/CurriculumForm";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewCurriculumPage() {
  return (
    <div className="mx-auto min-h-0 w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Button variant="ghost" size="sm" className="w-fit gap-2 px-0 text-muted-foreground hover:text-foreground" asChild>
            <Link href="/admin/integrated/curriculums">
              <ArrowLeft className="size-4" />
              Back to list
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Create curriculum
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Define curriculum info, then add years with skills, technologies, and carousel slides. Save when
            ready — slug is generated from the name on the server.
          </p>
        </div>
      </div>
      <section className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm ring-1 ring-border/40 sm:p-6">
        <CurriculumForm mode="create" />
      </section>
    </div>
  );
}
