"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Briefcase,
  Copy,
  ExternalLink,
  ImageIcon,
  LayoutGrid,
  Pencil,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type CareerDoc = {
  _id: string;
  title: string;
  description?: string;
  imageTop?: string;
  imageBottom?: string;
  createdAt?: string;
  updatedAt?: string;
};

function ImagePanel({
  label,
  subtitle,
  src,
  tone,
}: {
  label: string;
  subtitle: string;
  src?: string | null;
  tone: "top" | "bottom";
}) {
  const url = src?.trim();
  return (
    <Card
      className={cn(
        "overflow-hidden border-border/80 shadow-md",
        tone === "top" && "ring-1 ring-primary/15 dark:ring-primary/25",
        tone === "bottom" && "ring-1 ring-border/90"
      )}
    >
      <CardHeader
        className={cn(
          "border-b py-4",
          tone === "top" ? "bg-primary/[0.06] dark:bg-primary/10" : "bg-muted/45"
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base">{label}</CardTitle>
          <Badge variant={tone === "top" ? "default" : "secondary"}>{subtitle}</Badge>
        </div>
        <CardDescription className="text-xs">
          Used in the stacked / flip layout on the homepage careers block.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {url ? (
          <div className="group relative">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="block outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <div className="relative aspect-[3/4] max-h-[min(520px,65vh)] w-full overflow-hidden bg-muted">
                <img
                  src={url}
                  alt=""
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 border-t border-border/80 bg-background/90 py-3 text-sm font-medium text-primary backdrop-blur-sm opacity-0 transition-opacity group-hover:opacity-100">
                  <ExternalLink className="size-4" />
                  Open full image
                </div>
              </div>
            </a>
          </div>
        ) : (
          <div className="flex aspect-[3/4] max-h-[280px] flex-col items-center justify-center gap-3 bg-muted/30 px-6 py-16 text-center">
            <div className="rounded-full border border-dashed border-border p-4">
              <ImageIcon className="size-10 text-muted-foreground/70" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">No image uploaded</p>
            <p className="max-w-xs text-xs text-muted-foreground">
              Add this in edit — portrait orientation works best.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function CareerViewPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";

  const [doc, setDoc] = useState<CareerDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) {
      setError("Missing career id");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/homepage/careers/${id}`, { cache: "no-store" });
      const json = await res.json();

      if (!res.ok || json?.error || !json?.data) {
        setError(
          typeof json?.error === "string" ? json.error : "Could not load this career card"
        );
        setDoc(null);
        return;
      }

      setDoc(json.data as CareerDoc);
    } catch {
      setError("Network error while loading");
      setDoc(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const copyId = () => {
    if (!id) return;
    void navigator.clipboard.writeText(id);
    toast.success("ID copied");
  };

  const fmtDate = (iso?: string) => {
    if (!iso) return null;
    try {
      return new Date(iso).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return null;
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-8 p-4 sm:p-6">
        <Skeleton className="h-9 w-56" />
        <Skeleton className="h-4 w-full max-w-xl" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="aspect-[3/4] rounded-xl" />
          <Skeleton className="aspect-[3/4] rounded-xl" />
        </div>
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    );
  }

  if (error || !doc) {
    return (
      <div className="mx-auto max-w-lg p-6">
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg">Unable to load career</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/homepage/careers">Back to list</Link>
            </Button>
            <Button type="button" variant="secondary" onClick={() => load()}>
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const created = fmtDate(doc.createdAt);
  const updated = fmtDate(doc.updatedAt);

  return (
    <div className="relative mx-auto max-w-5xl space-y-10 p-4 pb-16 sm:p-6">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-primary/[0.06] via-transparent to-transparent dark:from-primary/10"
        aria-hidden
      />

      <div className="flex flex-col gap-8 border-b border-border/80 pb-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="-ml-2 w-fit gap-2 text-muted-foreground hover:text-foreground"
            asChild
          >
            <Link href="/admin/homepage/careers">
              <ArrowLeft className="size-4 shrink-0" />
              All career cards
            </Link>
          </Button>

          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-card shadow-sm">
              <Briefcase className="size-6 text-primary" aria-hidden />
            </span>
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/50 px-3 py-0.5 text-xs font-medium text-muted-foreground">
                <LayoutGrid className="size-3.5" />
                Homepage careers
              </span>
              <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                {doc.title || "Untitled"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <code className="rounded-lg border border-border bg-muted/60 px-2.5 py-1 font-mono text-xs text-muted-foreground">
              {id}
            </code>
            <Button type="button" variant="outline" size="sm" className="gap-1.5" onClick={copyId}>
              <Copy className="size-3.5" />
              Copy ID
            </Button>
          </div>

          {(created || updated) && (
            <p className="text-xs text-muted-foreground">
              {created ? <span>Created {created}</span> : null}
              {created && updated ? <span className="mx-2 text-border">·</span> : null}
              {updated ? <span>Updated {updated}</span> : null}
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
          <Button type="button" className="gap-2" asChild>
            <Link href={`/admin/homepage/careers/${id}/edit`}>
              <Pencil className="size-4" />
              Edit card
            </Link>
          </Button>
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-2 md:items-start">
        <ImagePanel label="Top image" subtitle="Primary" src={doc.imageTop} tone="top" />
        <ImagePanel label="Bottom image" subtitle="Secondary" src={doc.imageBottom} tone="bottom" />
      </section>

      <Card className="overflow-hidden border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/35 space-y-1">
          <CardTitle className="text-lg">Description</CardTitle>
          <CardDescription>Body copy for this career card</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {doc.description?.trim() ? (
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
              {doc.description}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">No description saved.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
