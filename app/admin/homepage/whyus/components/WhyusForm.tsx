"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { getUploadedAssetUrl } from "@/lib/upload-response";
import DownloadCSVButton from "../components/csvfilecreator/page";
import Papa from "papaparse";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Film,
  ImageIcon,
  Layers,
  LayoutTemplate,
  Loader2,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Upload,
  Video,
  Eye,
} from "lucide-react";

type CardItem = { logo: string; description: string };

export type WhyUsPayload = {
  title: string;
  description: string;
  videourl: string;
  whyusimg: string;
  cards: CardItem[];
};

type WhyUsFormProps = {
  mode?: "create" | "edit";
  initialData?: Partial<WhyUsPayload> & { _id?: string };
  onSubmit?: (data: WhyUsPayload) => Promise<void>;
  /** Pass in edit mode for “View” link */
  recordId?: string;
};

async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: formData });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(typeof data?.error === "string" ? data.error : "Upload failed");
  }
  const url = getUploadedAssetUrl(data);
  if (!url) throw new Error("Upload response missing URL");
  return url;
}

export default function WhyUsForm({
  mode = "create",
  initialData,
  onSubmit,
  recordId,
}: WhyUsFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videourl, setVideoUrl] = useState("");
  const [videoInputType, setVideoInputType] = useState<"url" | "file">("url");
  const [whyusimg, setWhyusImg] = useState("");
  const [cards, setCards] = useState<CardItem[]>([{ logo: "", description: "" }]);

  const [loading, setLoading] = useState(false);
  const [uploadSlot, setUploadSlot] = useState<
    null | "hero" | "video" | number
  >(null);

  const isEdit = mode === "edit";
  const locked = loading || uploadSlot !== null;

  useEffect(() => {
    if (!isEdit || !initialData) return;
    setTitle(initialData.title ?? "");
    setDescription(initialData.description ?? "");
    setVideoUrl(initialData.videourl ?? "");
    setWhyusImg(initialData.whyusimg ?? "");
    const c = initialData.cards;
    setCards(
      Array.isArray(c) && c.length > 0
        ? c.map((x) => ({
            logo: x.logo ?? "",
            description: x.description ?? "",
          }))
        : [{ logo: "", description: "" }]
    );
    if (initialData.videourl && /^https?:\/\//i.test(initialData.videourl)) {
      setVideoInputType("url");
    }
  }, [initialData, isEdit]);

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadSlot("hero");
    try {
      setWhyusImg(await uploadFile(file));
      toast.success("Section image uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadSlot(null);
      e.target.value = "";
    }
  };

  const handleLogoUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadSlot(index);
    try {
      const url = await uploadFile(file);
      setCards((prev) =>
        prev.map((c, i) => (i === index ? { ...c, logo: url } : c))
      );
      toast.success("Logo uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadSlot(null);
      e.target.value = "";
    }
  };

  const handleVideoFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadSlot("video");
    try {
      setVideoUrl(await uploadFile(file));
      toast.success("Video uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadSlot(null);
      e.target.value = "";
    }
  };

  const handleCardDescription = (index: number, value: string) => {
    setCards((prev) =>
      prev.map((c, i) => (i === index ? { ...c, description: value } : c))
    );
  };

  const addCard = () => {
    setCards((prev) => [...prev, { logo: "", description: "" }]);
  };

  const removeCard = (index: number) => {
    setCards((prev) => (prev.length <= 1 ? prev : prev.filter((_, i) => i !== index)));
  };

  const handleFileUploadCsv = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results: Papa.ParseResult<Record<string, string>>) {
        if (!results.data?.length) {
          toast.error("Empty or invalid CSV");
          return;
        }
        const firstRow = results.data[0];
        try {
          const cardLogos = firstRow.card_logos?.split(";") ?? [];
          const cardDescriptions = firstRow.card_descriptions?.split(";") ?? [];
          if (cardLogos.length !== cardDescriptions.length) {
            toast.error("card_logos and card_descriptions counts must match");
            return;
          }
          const parsedCards = cardLogos.map((logo, i) => ({
            logo: logo.trim(),
            description: cardDescriptions[i]?.trim() ?? "",
          }));
          setTitle(firstRow.title ?? "");
          setDescription(firstRow.description ?? "");
          setVideoUrl(firstRow.videourl ?? "");
          setWhyusImg(firstRow.whyusimg ?? "");
          setCards(parsedCards.length ? parsedCards : [{ logo: "", description: "" }]);
          toast.success("Imported from CSV");
        } catch {
          toast.error("Failed to parse CSV");
        }
      },
      error(err) {
        console.error(err);
        toast.error("CSV read failed");
      },
    });
    e.target.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (locked) return;
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    const payload: WhyUsPayload = {
      title: title.trim(),
      description: description.trim(),
      videourl: videourl.trim(),
      whyusimg: whyusimg.trim(),
      cards: cards.map((c) => ({
        logo: c.logo.trim(),
        description: c.description.trim(),
      })),
    };

    setLoading(true);
    try {
      if (isEdit && onSubmit) {
        await onSubmit(payload);
      } else {
        const res = await fetch("/api/homepage/whyus", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
          const msg =
            typeof json?.error === "string"
              ? json.error
              : typeof json?.message === "string"
                ? json.message
                : "Save failed";
          toast.error(msg);
          return;
        }
        toast.success("Why Us section created");
        router.push("/admin/homepage/whyus");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const UploadBusy = ({ slot }: { slot: "hero" | "video" | number }) =>
    uploadSlot === slot ? (
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <Loader2 className="size-3.5 animate-spin" />
        Uploading…
      </p>
    ) : null;

  return (
    <div className="relative mx-auto max-w-5xl space-y-8 p-4 pb-20 sm:p-6">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-52 bg-gradient-to-b from-primary/[0.06] via-transparent to-transparent dark:from-primary/10"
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
            <Link href="/admin/homepage/whyus">
              <ArrowLeft className="size-4 shrink-0" />
              Why Us list
            </Link>
          </Button>
          <div className="flex flex-wrap items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-card shadow-sm">
              <Sparkles className="size-6 text-primary" aria-hidden />
            </span>
            <div className="space-y-2">
              <Badge variant="outline" className="font-normal">
                <LayoutTemplate className="mr-1 size-3" />
                {isEdit ? "Edit section" : "New section"}
              </Badge>
              <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                {isEdit ? "Edit Why Us" : "Create Why Us"}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Hero image, headline, video (URL or file), and up to four logo cards with short copy.
              </p>
              {isEdit && recordId ? (
                <code className="inline-block rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-xs text-muted-foreground">
                  {recordId}
                </code>
              ) : null}
            </div>
          </div>
        </div>
        {isEdit && recordId ? (
          <Button type="button" variant="outline" className="shrink-0 gap-2" asChild>
            <Link href={`/admin/homepage/whyus/${recordId}/view`}>
              <Eye className="size-4" />
              View
            </Link>
          </Button>
        ) : null}
      </div>

      <Card className="overflow-hidden border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/35 space-y-1">
          <CardTitle className="text-base">Import / export</CardTitle>
          <CardDescription>
            CSV with columns like title, description, videourl, whyusimg, card_logos, card_descriptions.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 pt-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="space-y-2">
            <Label htmlFor="whyus-csv">Import CSV</Label>
            <Input
              id="whyus-csv"
              type="file"
              accept=".csv,.txt"
              disabled={locked}
              onChange={handleFileUploadCsv}
              className="max-w-md cursor-pointer"
            />
          </div>
          <DownloadCSVButton />
        </CardContent>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card/90 p-5 shadow-sm backdrop-blur-sm dark:bg-card/60 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Actions
            </p>
            <p className="text-sm text-muted-foreground">
              {isEdit ? "PATCH saves and returns to the list." : "POST creates a new record."}
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/homepage/whyus">Cancel</Link>
            </Button>
            <Button type="submit" size="lg" className="min-w-[168px] gap-2" disabled={locked}>
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save className="size-4" />
                  {isEdit ? "Save changes" : "Publish section"}
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <Card className="overflow-hidden border-border/80 shadow-md lg:col-span-1">
            <CardHeader className="border-b border-border bg-muted/35">
              <CardTitle className="flex items-center gap-2 text-lg">
                <ImageIcon className="size-5 text-primary" />
                Section image
              </CardTitle>
              <CardDescription>Large visual beside or above copy on the homepage.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <Input
                type="file"
                accept="image/*"
                disabled={locked}
                onChange={handleHeroUpload}
                className="cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
              />
              <UploadBusy slot="hero" />
              {whyusimg ? (
                <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
                  <p className="border-b border-border/80 bg-muted/40 px-3 py-2 text-xs font-medium text-muted-foreground">
                    Preview
                  </p>
                  <img
                    src={whyusimg}
                    alt=""
                    className="max-h-56 w-full object-contain p-4"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
                  <Upload className="size-8 opacity-40" />
                  No image yet
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-border/80 shadow-md">
            <CardHeader className="border-b border-border bg-muted/35">
              <CardTitle className="text-lg">Copy</CardTitle>
              <CardDescription>Main heading and paragraph.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="space-y-2">
                <Label htmlFor="whyus-title">Title</Label>
                <Input
                  id="whyus-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Section headline"
                  disabled={locked}
                  required
                  className="h-11 text-base"
                />
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="whyus-desc">Description</Label>
                <Textarea
                  id="whyus-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Introductory text…"
                  disabled={locked}
                  className="min-h-[140px] resize-y"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="overflow-hidden border-border/80 shadow-md">
          <CardHeader className="border-b border-border bg-muted/35 space-y-1">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Film className="size-5 text-primary" />
              Video
            </CardTitle>
            <CardDescription>Embed URL (YouTube/Vimeo) or upload an MP4/WebM file.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 pt-6">
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant={videoInputType === "url" ? "default" : "outline"}
                size="sm"
                disabled={locked}
                onClick={() => setVideoInputType("url")}
              >
                <Video className="mr-2 size-4" />
                Video URL
              </Button>
              <Button
                type="button"
                variant={videoInputType === "file" ? "default" : "outline"}
                size="sm"
                disabled={locked}
                onClick={() => setVideoInputType("file")}
              >
                <Upload className="mr-2 size-4" />
                Upload file
              </Button>
            </div>

            {videoInputType === "url" ? (
              <div className="space-y-2">
                <Label htmlFor="whyus-video-url">URL</Label>
                <Input
                  id="whyus-video-url"
                  value={videourl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://…"
                  disabled={locked}
                  className="font-mono text-sm"
                />
              </div>
            ) : (
              <div className="space-y-3">
                <Label htmlFor="whyus-video-file">Video file</Label>
                <Input
                  id="whyus-video-file"
                  type="file"
                  accept="video/*"
                  disabled={locked}
                  onChange={handleVideoFileUpload}
                  className="cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                />
                <UploadBusy slot="video" />
                {videourl && videoInputType === "file" ? (
                  <video controls className="max-h-64 w-full max-w-xl rounded-lg border border-border bg-black/80">
                    <source src={videourl} />
                  </video>
                ) : null}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Logo cards</h2>
              <p className="text-sm text-muted-foreground">
                Up to four cards — logo image plus short description each.
              </p>
            </div>
            <Badge variant="secondary" className="tabular-nums">
              {cards.length} / 4
            </Badge>
          </div>

          <div className="space-y-6">
            {cards.map((card, index) => (
              <Card
                key={index}
                className="overflow-hidden border-border/80 shadow-sm ring-1 ring-border/40"
              >
                <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/25 py-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                      <Layers className="size-4 text-primary" />
                    </span>
                    <div>
                      <CardTitle className="text-base">Card {index + 1}</CardTitle>
                      <CardDescription className="text-xs">Logo + text</CardDescription>
                    </div>
                  </div>
                  {cards.length > 1 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => removeCard(index)}
                      disabled={locked}
                    >
                      <Trash2 className="mr-1 size-4" />
                      Remove
                    </Button>
                  ) : null}
                </CardHeader>
                <CardContent className="grid gap-6 pt-6 md:grid-cols-2 md:items-start">
                  <div className="space-y-3">
                    <Label htmlFor={`logo-${index}`}>Logo</Label>
                    <Input
                      id={`logo-${index}`}
                      type="file"
                      accept="image/*"
                      disabled={locked}
                      onChange={(e) => handleLogoUpload(index, e)}
                      className="cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                    />
                    <UploadBusy slot={index} />
                    {card.logo ? (
                      <img
                        src={card.logo}
                        alt=""
                        className="h-24 w-24 rounded-lg border border-border object-contain bg-muted/30 p-2"
                      />
                    ) : (
                      <div className="flex h-24 w-24 items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground">
                        <ImageIcon className="size-8 opacity-40" />
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`card-desc-${index}`}>Description</Label>
                    <Textarea
                      id={`card-desc-${index}`}
                      value={card.description}
                      onChange={(e) => handleCardDescription(index, e.target.value)}
                      placeholder="Short supporting line…"
                      disabled={locked}
                      className="min-h-[120px] resize-y"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={locked || cards.length >= 4}
            onClick={addCard}
            className="w-full sm:w-auto"
          >
            <Plus className="mr-2 size-4" />
            Add card {cards.length >= 4 ? "(max 4)" : ""}
          </Button>
        </div>
      </form>
    </div>
  );
}
