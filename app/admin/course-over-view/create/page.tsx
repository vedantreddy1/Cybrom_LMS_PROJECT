"use client";

import CourseForm from "@/components/CourseOverview/CourseSchemaForm";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Layers, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CreateCoursePage() {
  const router = useRouter();

  return (
    <div className="min-w-0 px-4 pb-16 md:px-6">
      <div
        className={cn(
          "relative mb-8 overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 via-card to-card p-6 shadow-sm md:p-8"
        )}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Layers className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
                  <Sparkles className="h-3 w-3" />
                  Course overview
                </span>
                <span>Create</span>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                New course schema
              </h1>
              <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
                Define duration, overview sections, benefits, and tools. You can
                clone from an existing schema or import from Excel.
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="shrink-0 gap-2" asChild>
            <Link href="/admin/course-over-view/ui">
              <ArrowLeft className="h-4 w-4" />
              Back to list
            </Link>
          </Button>
        </div>
      </div>

      <CourseForm
        mode="create"
        onSuccess={() => router.push("/admin/course-over-view/ui")}
      />
    </div>
  );
}
