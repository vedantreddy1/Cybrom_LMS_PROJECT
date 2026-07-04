"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import CourseOverviewForm from "@/components/firstPage/course-overviews/CourseOverviewForm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, BookOpen, ListChecks } from "lucide-react";

const CREATE_SEGMENT = "create";

export default function CourseOverviewFormPage() {
  const params = useParams();
  const idParam = params?.id;
  const id =
    typeof idParam === "string" ? idParam : Array.isArray(idParam) ? idParam[0] : "";

  const isCreate = id === CREATE_SEGMENT;

  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || isCreate) {
      setData(null);
      setError(null);
      return;
    }

    let cancelled = false;
    setError(null);
    setData(null);

    (async () => {
      try {
        const res = await fetch(`/api/firstpage/course-overview/${id}`);
        if (!res.ok) {
          if (!cancelled) {
            setError(res.status === 404 ? "This overview was not found." : "Could not load data.");
          }
          return;
        }
        const json = await res.json();
        if (!cancelled) {
          if (json && typeof json === "object" && json !== null && "_id" in json) {
            setData(json as Record<string, unknown>);
          } else {
            setError("Invalid response from server.");
          }
        }
      } catch {
        if (!cancelled) setError("Network error. Try again.");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id, isCreate]);

  if (!id) {
    return (
      <div className="mx-auto max-w-4xl p-6 text-sm text-muted-foreground">Invalid route.</div>
    );
  }

  if (isCreate) {
    return (
      <div className="mx-auto min-h-screen w-full min-w-0 max-w-6xl space-y-8 p-4 sm:p-6">
        <nav className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground" asChild>
            <Link href="/admin/firstPage/course-overviews">
              <ArrowLeft className="size-4" />
              Back to list
            </Link>
          </Button>
          <Badge variant="outline" className="font-normal text-muted-foreground">
            Create mode
          </Badge>
        </nav>

        <header className="flex flex-col gap-6 rounded-2xl border border-border/80 bg-gradient-to-br from-muted/40 via-background to-background p-6 shadow-sm sm:flex-row sm:items-start sm:gap-8 sm:p-8">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
            <BookOpen className="size-7 text-primary" aria-hidden />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              New course overview
            </h1>
            <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              Build a first-page block for a program: pick page → program → optional subprogram /
              type, then add titles, rich content blocks, and gallery images. You can duplicate from
              an existing overview below the fold.
            </p>
          </div>
        </header>

        <Card className="overflow-hidden border-border/80 shadow-sm">
          <CardHeader className="border-b border-border bg-muted/35 pb-4">
            <div className="flex flex-wrap items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                <ListChecks className="size-5 text-muted-foreground" aria-hidden />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-base font-medium">Before you save</CardTitle>
                <CardDescription className="text-pretty">
                  Follow these steps so the overview links to the correct course slug.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 pt-6 sm:grid-cols-3">
            <div className="rounded-xl border border-border/60 bg-muted/15 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                1 · Path
              </p>
              <p className="mt-2 text-sm leading-snug text-foreground">
                Select First / Second / Third page, then program and — if needed — subprogram or
                type. The saved slug matches your leaf selection.
              </p>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/15 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                2 · Content
              </p>
              <p className="mt-2 text-sm leading-snug text-foreground">
                Add section title, subtitle, and one or more heading + body blocks. Each block stores
                a heading line and longer copy.
              </p>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/15 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                3 · Media
              </p>
              <p className="mt-2 text-sm leading-snug text-foreground">
                Upload images to Cloudinary from the form; they appear in the gallery list for this
                overview.
              </p>
            </div>
          </CardContent>
        </Card>

        <Separator className="bg-border/80" />

        <section aria-labelledby="form-heading-create" className="max-w-4xl">
          <h2 id="form-heading-create" className="sr-only">
            Course overview form
          </h2>
          <CourseOverviewForm />
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen w-full min-w-0 max-w-4xl space-y-6 p-4 sm:p-6">
      <nav className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground" asChild>
          <Link href="/admin/firstPage/course-overviews">
            <ArrowLeft className="size-4" />
            Back to list
          </Link>
        </Button>
        <Badge variant="outline" className="font-normal text-muted-foreground">
          Edit mode
        </Badge>
      </nav>

      <div className="flex gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-muted/40">
          <BookOpen className="size-5 text-primary" aria-hidden />
        </div>
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">Edit course overview</h1>
          <p className="text-sm text-muted-foreground">
            Program path, title, content blocks, and gallery images.
          </p>
        </div>
      </div>

      {error ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-6 text-center text-sm">
          <p className="font-medium text-destructive">{error}</p>
          <Button asChild variant="outline" className="mt-4">
            <Link href="/admin/firstPage/course-overviews">Return to list</Link>
          </Button>
        </div>
      ) : !data ? (
        <div className="space-y-4 rounded-xl border border-border/80 bg-card p-6">
          <Skeleton className="h-8 w-2/3 max-w-md" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : (
        <CourseOverviewForm initialData={data} courseId={id} />
      )}
    </div>
  );
}
