"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import CurriculumForm from "@/components/integrated/curriculum/CurriculumForm";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function EditCurriculumPage() {
  const { slug } = useParams();
  const [data, setData] = useState<any>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoadError(false);
    fetch(`/api/integrated/curriculums/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then(setData)
      .catch(() => setLoadError(true));
  }, [slug]);

  const yearCount = Array.isArray(data?.durations) ? data.durations.length : 0;

  if (!data && !loadError) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <Skeleton className="h-9 w-56" />
        <Skeleton className="h-4 w-full max-w-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Card>
          <CardContent className="space-y-4 pt-6">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loadError || !data) {
    return (
      <div className="mx-auto flex min-h-[40vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <BookOpen className="mb-4 size-12 text-muted-foreground/50" />
        <p className="text-lg font-medium text-foreground">Could not load this curriculum</p>
        <p className="mt-2 text-sm text-muted-foreground">Check the URL or try again from the list.</p>
        <Button variant="outline" className="mt-6" asChild>
          <Link href="/admin/integrated/curriculums">Back to curriculums</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-0 w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <Button
              variant="ghost"
              size="sm"
              className="w-fit gap-2 px-0 text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link href="/admin/integrated/curriculums">
                <ArrowLeft className="size-4" />
                Back to list
              </Link>
            </Button>
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Edit curriculum
                </h1>
                <Badge variant="secondary" className="font-normal">
                  Integrated
                </Badge>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Update year blocks, skills, technologies, and carousel slides. Validation matches create flow;
                saving updates this record by slug.
              </p>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "grid gap-3 rounded-xl border border-border/80 bg-muted/30 p-4 sm:grid-cols-3 sm:gap-4",
            "bg-gradient-to-br from-muted/40 via-card/80 to-muted/20"
          )}
        >
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Name</p>
            <p className="font-medium text-foreground">{data.curriculumName ?? "—"}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Code</p>
            <code className="rounded-md bg-background/80 px-2 py-1 font-mono text-sm ring-1 ring-border">
              {data.curriculumCode || "—"}
            </code>
          </div>
          <div className="space-y-1 sm:border-l sm:border-border/60 sm:pl-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">URL slug</p>
            <div className="flex flex-wrap items-center gap-2">
              <code className="rounded-md bg-primary/10 px-2 py-1 font-mono text-sm text-primary">{String(slug)}</code>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="size-3.5" />
                {yearCount} year{yearCount === 1 ? "" : "s"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <section
        className={cn(
          "rounded-2xl border border-border/80 bg-card p-4 shadow-sm ring-1 ring-border/40",
          "sm:p-6"
        )}
      >
        <CurriculumForm initialData={data} mode="edit" />
      </section>
    </div>
  );
}
