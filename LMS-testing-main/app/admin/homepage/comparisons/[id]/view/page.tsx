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
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Compare } from "@/components/ui/compare";
import {
  ArrowLeft,
  Copy,
  ExternalLink,
  ImageIcon,
  Pencil,
  Sparkles,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type RoleData = {
  text?: string;
  image?: string | null;
  description?: string;
};

type ComparisonDoc = {
  _id: string;
  cybrom: RoleData;
  competitor: RoleData;
};

function RoleCard({
  title,
  badge,
  tone,
  role,
}: {
  title: string;
  badge: string;
  tone: "brand" | "other";
  role: RoleData;
}) {
  const text = role.text?.trim() || "—";
  const description = role.description?.trim() || "—";
  const image = role.image?.trim() || null;

  return (
    <Card
      className={cn(
        "overflow-hidden border-border/80 shadow-sm transition-shadow",
        tone === "brand" && "ring-1 ring-primary/20 dark:ring-primary/30",
        tone === "other" && "ring-1 ring-border/80"
      )}
    >
      <CardHeader
        className={cn(
          "border-b space-y-2 py-4",
          tone === "brand" ? "bg-primary/5 dark:bg-primary/10" : "bg-muted/40"
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-lg">{title}</CardTitle>
          <Badge variant={tone === "brand" ? "default" : "secondary"}>{badge}</Badge>
        </div>
        <CardDescription className="text-xs font-medium uppercase tracking-wide">
          Label and copy
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 pt-6">
        <div>
          <p className="mb-1.5 text-xs font-medium text-muted-foreground">Short label</p>
          <p className="text-base font-semibold leading-snug text-foreground">{text}</p>
        </div>
        <Separator />
        <div>
          <p className="mb-1.5 text-xs font-medium text-muted-foreground">Description</p>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        <Separator />
        <div>
          <p className="mb-3 text-xs font-medium text-muted-foreground">Image</p>
          {image ? (
            <a
              href={image}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-xl border border-border bg-muted/30"
            >
              <img
                src={image}
                alt=""
                className="aspect-[3/4] w-full max-h-[320px] object-cover transition-transform group-hover:scale-[1.02]"
              />
              <span className="flex items-center justify-center gap-2 border-t border-border/80 bg-card py-2 text-xs font-medium text-primary">
                <ExternalLink className="size-3.5" />
                Open full image
              </span>
            </a>
          ) : (
            <div className="flex aspect-[3/4] max-h-[220px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/25 text-muted-foreground">
              <ImageIcon className="mb-2 size-10 opacity-50" />
              <span className="text-sm">No image</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function ComparisonViewPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";

  const [doc, setDoc] = useState<ComparisonDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) {
      setError("Missing comparison id");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/homepage/comparison/${id}`, { cache: "no-store" });
      const json = await res.json();

      if (!res.ok || !json.success || json.data == null) {
        setError(
          typeof json.message === "string"
            ? json.message
            : typeof json.error === "string"
              ? json.error
              : "Could not load this comparison"
        );
        setDoc(null);
        return;
      }

      setDoc(json.data as ComparisonDoc);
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
    toast.success("Comparison ID copied");
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6">
        <Skeleton className="h-10 w-full max-w-md" />
        <Skeleton className="h-64 w-full rounded-2xl" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-96 rounded-xl" />
          <Skeleton className="h-96 rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !doc) {
    return (
      <div className="mx-auto max-w-lg p-6">
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg">Unable to load comparison</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/homepage/comparisons">Back to list</Link>
            </Button>
            <Button type="button" variant="secondary" onClick={() => load()}>
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const cy = doc.cybrom ?? {};
  const cp = doc.competitor ?? {};
  const cyImg = cy.image?.trim();
  const cpImg = cp.image?.trim();
  const hasCompare = Boolean(cyImg && cpImg);

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4 pb-16 sm:p-6">
      <div className="flex flex-col gap-6 border-b border-border/80 pb-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="-ml-2 w-fit gap-2 text-muted-foreground"
            asChild
          >
            <Link href="/admin/homepage/comparisons">
              <ArrowLeft className="size-4 shrink-0" />
              All comparisons
            </Link>
          </Button>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
                <Users className="size-3.5" />
                Homepage comparison
              </span>
            </div>
            <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              Comparison details
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Side-by-side Cybrom vs competitor content as stored for the homepage comparison block.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <code className="rounded-lg border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-muted-foreground">
              {id}
            </code>
            <Button type="button" variant="outline" size="sm" className="gap-1.5" onClick={copyId}>
              <Copy className="size-3.5" />
              Copy ID
            </Button>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
          <Button type="button" className="gap-2" asChild>
            <Link href={`/admin/homepage/comparisons/${id}/edit`}>
              <Pencil className="size-4" />
              Edit comparison
            </Link>
          </Button>
        </div>
      </div>

      {hasCompare ? (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Sparkles className="size-4 text-primary" />
            Live slider preview
          </div>
          <p className="text-sm text-muted-foreground">
            Same hover comparison as the public component — Cybrom left, competitor right.
          </p>
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm ring-1 ring-border/40">
            <Compare
              firstImage={cyImg}
              secondImage={cpImg}
              className="h-[min(420px,55vh)] w-full md:h-[min(480px,60vh)]"
              firstImageClassName="object-cover object-center"
              secondImageClassname="object-cover object-center"
              slideMode="hover"
            />
          </div>
        </section>
      ) : (
        <Card className="border-dashed border-amber-500/40 bg-amber-500/[0.06] dark:bg-amber-500/10">
          <CardContent className="flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground">
              Upload both images in{" "}
              <Link
                href={`/admin/homepage/comparisons/${id}/edit`}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                edit
              </Link>{" "}
              to enable the slider preview.
            </p>
          </CardContent>
        </Card>
      )}

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Side-by-side fields</h2>
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <RoleCard title="Cybrom" badge="Our brand" tone="brand" role={cy} />
          <RoleCard title="Competitor" badge="Other" tone="other" role={cp} />
        </div>
      </section>
    </div>
  );
}
