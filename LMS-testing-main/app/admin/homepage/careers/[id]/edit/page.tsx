"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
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
import { getUploadedAssetUrl } from "@/lib/upload-response";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Briefcase,
  Eye,
  ImageIcon,
  Loader2,
  Pencil,
  Save,
} from "lucide-react";
import { toast } from "sonner";

type Career = {
  _id: string;
  title: string;
  description: string;
  imageTop: string;
  imageBottom: string;
};

function ImageField({
  id: fieldId,
  label,
  hint,
  tone,
  value,
  disabled,
  uploading,
  onFile,
}: {
  id: string;
  label: string;
  hint: string;
  tone: "top" | "bottom";
  value: string;
  disabled: boolean;
  uploading: boolean;
  onFile: (file: File) => void;
}) {
  return (
    <Card
      className={cn(
        "overflow-hidden border-border/80 shadow-sm",
        tone === "top" && "ring-1 ring-primary/15 dark:ring-primary/25"
      )}
    >
      <CardHeader
        className={cn(
          "border-b py-4",
          tone === "top" ? "bg-primary/[0.06] dark:bg-primary/10" : "bg-muted/40"
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base">{label}</CardTitle>
          <Badge variant={tone === "top" ? "default" : "secondary"}>
            {tone === "top" ? "Primary" : "Secondary"}
          </Badge>
        </div>
        <CardDescription className="text-xs">{hint}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        <div className="space-y-2">
          <Label htmlFor={fieldId} className="text-sm">
            Replace image
          </Label>
          <input
            id={fieldId}
            type="file"
            accept="image/*"
            disabled={disabled}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onFile(f);
              e.target.value = "";
            }}
            className="h-10 w-full cursor-pointer rounded-md border border-input bg-background px-2 text-sm file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
          />
        </div>
        {value ? (
          <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
            <p className="border-b border-border/80 bg-muted/30 px-3 py-2 text-xs font-medium text-muted-foreground">
              Preview
            </p>
            <div className="p-3">
              <img
                src={value}
                alt=""
                className="mx-auto max-h-64 w-full max-w-sm rounded-lg object-contain"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            <ImageIcon className="size-8 opacity-50" />
            No image yet — upload a portrait file.
          </div>
        )}
        {uploading ? (
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="size-3.5 animate-spin" />
            Uploading…
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}

export default function EditCareerPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const router = useRouter();

  const [career, setCareer] = useState<Career | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<"imageTop" | "imageBottom" | null>(null);

  const locked = saving || !!uploadingSlot;

  const fetchCareer = useCallback(async () => {
    if (!id) {
      setLoadError("Missing id");
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch(`/api/homepage/careers/${id}`, { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json?.data) {
        setLoadError(
          typeof json?.error === "string" ? json.error : "Could not load career"
        );
        setCareer(null);
        return;
      }
      const d = json.data;
      setCareer({
        _id: d._id ?? id,
        title: d.title ?? "",
        description: d.description ?? "",
        imageTop: d.imageTop ?? "",
        imageBottom: d.imageBottom ?? "",
      });
    } catch {
      setLoadError("Network error");
      setCareer(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCareer();
  }, [fetchCareer]);

  const handleChange = (field: keyof Career, value: string) => {
    setCareer((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const uploadFile = async (file: File, field: "imageTop" | "imageBottom") => {
    setUploadingSlot(field);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(typeof data?.error === "string" ? data.error : "Upload failed");
      }
      const url = getUploadedAssetUrl(data);
      if (!url) throw new Error("Upload response missing URL");
      handleChange(field, url);
      toast.success(field === "imageTop" ? "Top image updated" : "Bottom image updated");
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!career || locked) return;
    if (!career.title.trim()) {
      toast.error("Title is required");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/homepage/careers/${career._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: career.title.trim(),
          description: career.description.trim(),
          imageTop: career.imageTop.trim(),
          imageBottom: career.imageBottom.trim(),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast.error(typeof err?.error === "string" ? err.error : "Update failed");
        return;
      }
      toast.success("Career card saved");
      router.push("/admin/homepage/careers");
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-8 p-4 sm:p-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-96 rounded-xl" />
          <Skeleton className="h-96 rounded-xl" />
        </div>
      </div>
    );
  }

  if (loadError || !career) {
    return (
      <div className="mx-auto max-w-lg p-6">
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg">Could not open editor</CardTitle>
            <CardDescription>{loadError}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/homepage/careers">Back to list</Link>
            </Button>
            <Button type="button" variant="secondary" onClick={() => fetchCareer()}>
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-5xl space-y-10 p-4 pb-16 sm:p-6">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-52 bg-gradient-to-b from-primary/[0.07] via-primary/[0.02] to-transparent dark:from-primary/10"
        aria-hidden
      />

      <div className="flex flex-col gap-6 border-b border-border/80 pb-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="-ml-2 w-fit gap-2 text-muted-foreground"
            asChild
          >
            <Link href="/admin/homepage/careers">
              <ArrowLeft className="size-4 shrink-0" />
              All career cards
            </Link>
          </Button>

          <div className="flex flex-wrap items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-card shadow-sm">
              <Pencil className="size-5 text-primary" aria-hidden />
            </span>
            <div className="space-y-2">
              <Badge variant="outline" className="font-normal">
                <Briefcase className="mr-1 size-3" />
                Edit homepage career
              </Badge>
              <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                Edit career card
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Update title, description, and top/bottom portraits. Recommended portrait size around{" "}
                <span className="font-medium text-foreground">600 × 800 px</span> or similar ratio.
              </p>
              <code className="inline-block rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-xs text-muted-foreground">
                {id}
              </code>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row lg:flex-col lg:items-end">
          <Button type="button" variant="outline" className="gap-2" asChild>
            <Link href={`/admin/homepage/careers/${id}/view`}>
              <Eye className="size-4" />
              View
            </Link>
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card/80 p-5 shadow-sm backdrop-blur-sm dark:bg-card/50 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Actions
            </p>
            <p className="text-sm text-muted-foreground">
              Save pushes changes to the API and returns you to the list.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/homepage/careers">Cancel</Link>
            </Button>
            <Button type="submit" size="lg" className="min-w-[160px] gap-2" disabled={locked}>
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save className="size-4" />
                  Save changes
                </>
              )}
            </Button>
          </div>
        </div>

        <Card className="border-border/80 shadow-md">
          <CardHeader className="border-b border-border bg-muted/35 space-y-1">
            <CardTitle className="text-lg">Content</CardTitle>
            <CardDescription>Headline and body copy for this card.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 pt-6">
            <div className="space-y-2">
              <Label htmlFor="career-title">Title</Label>
              <Input
                id="career-title"
                value={career.title}
                onChange={(e) => handleChange("title", e.target.value)}
                placeholder="e.g. Industry-aligned curriculum"
                disabled={locked}
                className="h-11 text-base"
                required
              />
            </div>
            <Separator />
            <div className="space-y-2">
              <Label htmlFor="career-desc">Description</Label>
              <Textarea
                id="career-desc"
                value={career.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="Supporting text shown with this career card…"
                disabled={locked}
                className="min-h-[140px] resize-y"
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Images</h2>
            <p className="text-sm text-muted-foreground">
              Top and bottom layers in the homepage careers UI. Upload replaces the current URL.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 md:items-start">
            <ImageField
              id="file-top"
              label="Top image"
              hint="Displayed first / upper in the layout."
              tone="top"
              value={career.imageTop}
              disabled={locked}
              uploading={uploadingSlot === "imageTop"}
              onFile={(f) => uploadFile(f, "imageTop")}
            />
            <ImageField
              id="file-bottom"
              label="Bottom image"
              hint="Displayed second / lower in the layout."
              tone="bottom"
              value={career.imageBottom}
              disabled={locked}
              uploading={uploadingSlot === "imageBottom"}
              onFile={(f) => uploadFile(f, "imageBottom")}
            />
          </div>
        </div>
      </form>
    </div>
  );
}
