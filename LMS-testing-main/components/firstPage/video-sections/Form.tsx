"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Film, ImageIcon, Type, Link2 } from "lucide-react";

type FormState = {
  highlightWord: string;
  title: string;
  subTitle: string;
  videoUrl: string;
  label: string;
  thumbnailUrl: string;
};

const emptyForm: FormState = {
  highlightWord: "",
  title: "",
  subTitle: "",
  videoUrl: "",
  label: "",
  thumbnailUrl: "",
};

function mapFromApi(data: unknown): FormState {
  if (!data || typeof data !== "object") return { ...emptyForm };
  const d = data as Record<string, unknown>;
  return {
    highlightWord: String(d.highlightWord ?? ""),
    title: String(d.title ?? ""),
    subTitle: String(d.subTitle ?? ""),
    videoUrl: String(d.videoUrl ?? ""),
    label: String(d.label ?? ""),
    thumbnailUrl: String(d.thumbnailUrl ?? ""),
  };
}

export default function VideoSectionForm({
  initialData,
  isEdit = false,
}: {
  initialData?: Record<string, unknown>;
  isEdit?: boolean;
}) {
  const [form, setForm] = useState<FormState>(() => mapFromApi(initialData));
  const [loading, setLoading] = useState(false);
  const [uploadingThumbnail, setUploadingThumbnail] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (initialData) {
      setForm(mapFromApi(initialData));
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const uploadToCloudinary = async (file: File, kind: "thumbnail" | "video") => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error(await res.text());

    const data = await res.json();

    if (!data.secure_url) {
      throw new Error("No URL returned");
    }

    if (kind === "thumbnail") {
      setForm((prev) => ({ ...prev, thumbnailUrl: data.secure_url }));
      toast.success("Thumbnail uploaded");
    } else {
      setForm((prev) => ({ ...prev, videoUrl: data.secure_url }));
      toast.success("Video uploaded");
    }
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingThumbnail(true);
    try {
      await uploadToCloudinary(file, "thumbnail");
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Something went wrong while uploading the image.");
    } finally {
      setUploadingThumbnail(false);
      e.target.value = "";
    }
  };

  const handleVideoFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingVideo(true);
    try {
      await uploadToCloudinary(file, "video");
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Something went wrong while uploading the video.");
    } finally {
      setUploadingVideo(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.videoUrl.trim()) {
      toast.error("Add a video URL or upload a video file.");
      return;
    }

    setLoading(true);

    const method = isEdit ? "PUT" : "POST";
    const id = initialData && typeof initialData._id === "string" ? initialData._id : "";
    const url = isEdit ? `/api/firstpage/video-sections/${id}` : `/api/firstpage/video-sections`;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        console.error("API Error:", res.status, await res.text());
        toast.error("Something went wrong. Check the console for details.");
        return;
      }

      toast.success(isEdit ? "Video section updated" : "Video section created");
      router.push("/admin/firstPage/video-sections");
      router.refresh();
    } catch (err) {
      console.error("Request failed:", err);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const highlight = form.highlightWord.trim();
  const isValidHighlight =
    highlight.length > 0 && form.title.toLowerCase().includes(highlight.toLowerCase());

  const renderTitlePreview = () => {
    if (!highlight || !isValidHighlight) {
      return <span>{form.title || "Title preview"}</span>;
    }
    const lowerTitle = form.title.toLowerCase();
    const lowerHighlight = highlight.toLowerCase();
    const idx = lowerTitle.indexOf(lowerHighlight);
    if (idx === -1) {
      return <span>{form.title}</span>;
    }
    const before = form.title.slice(0, idx);
    const match = form.title.slice(idx, idx + highlight.length);
    const after = form.title.slice(idx + highlight.length);
    return (
      <>
        <span>{before}</span>
        <span className="text-primary">{match}</span>
        <span>{after}</span>
      </>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/25">
          <div className="flex items-start gap-2">
            <Type className="mt-0.5 size-4 text-muted-foreground" aria-hidden />
            <div>
              <CardTitle className="text-base">Headline</CardTitle>
              <CardDescription>
                Main title and the word to emphasize (must appear inside the title).
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5 pt-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Learn from industry experts"
              required
              autoComplete="off"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="highlightWord">Highlight word</Label>
            <Input
              id="highlightWord"
              name="highlightWord"
              value={form.highlightWord}
              onChange={handleChange}
              placeholder="Word or phrase that appears in the title"
              required
              autoComplete="off"
            />
            {highlight && !isValidHighlight ? (
              <p className="text-xs text-amber-600 dark:text-amber-500">
                This phrase should appear in the title (case-insensitive match).
              </p>
            ) : null}
          </div>
          <div className="rounded-lg border border-border/80 bg-muted/30 px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Preview
            </p>
            <p className={cn("mt-2 text-xl font-semibold tracking-tight sm:text-2xl")}>
              {renderTitlePreview()}
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subTitle">Subtitle</Label>
            <Textarea
              id="subTitle"
              name="subTitle"
              value={form.subTitle}
              onChange={handleChange}
              placeholder="Supporting line under the headline"
              rows={3}
              className="resize-y min-h-[80px]"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/25">
          <div className="flex items-start gap-2">
            <Film className="mt-0.5 size-4 text-muted-foreground" aria-hidden />
            <div>
              <CardTitle className="text-base">Media & label</CardTitle>
              <CardDescription>
                Upload a video or paste a URL, then set the label and thumbnail.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5 pt-6">
          <div className="space-y-2">
            <Label htmlFor="videoFile">Upload video</Label>
            <Input
              id="videoFile"
              type="file"
              accept="video/*,.mp4,.webm,.mov,.mkv"
              onChange={handleVideoFileUpload}
              disabled={uploadingVideo || uploadingThumbnail}
              className="cursor-pointer sm:max-w-lg"
            />
            {uploadingVideo ? (
              <p className="text-xs text-muted-foreground">Uploading video…</p>
            ) : (
              <p className="text-xs text-muted-foreground">
                MP4, WebM, MOV, etc. Uses the same Cloudinary upload as images.
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="videoUrl">Or paste video URL</Label>
            <div className="relative">
              <Link2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="videoUrl"
                name="videoUrl"
                value={form.videoUrl}
                onChange={handleChange}
                placeholder="https://…"
                className="pl-9"
                type="url"
                autoComplete="off"
              />
            </div>
          </div>
          {form.videoUrl.trim() ? (
            <div className="overflow-hidden rounded-lg border border-border bg-black/90">
              <video
                key={form.videoUrl}
                src={form.videoUrl}
                controls
                className="max-h-56 w-full object-contain"
                preload="metadata"
              />
            </div>
          ) : null}
          <div className="space-y-2">
            <Label htmlFor="label">Label</Label>
            <Input
              id="label"
              name="label"
              value={form.label}
              onChange={handleChange}
              placeholder="e.g. Intro · Tutorial"
              required
              autoComplete="off"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="thumbnailFile">Upload image</Label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Input
                type="file"
                id="thumbnailFile"
                accept="image/*"
                onChange={handleThumbnailUpload}
                disabled={uploadingThumbnail || uploadingVideo}
                className="cursor-pointer sm:max-w-md"
              />
              {uploadingThumbnail ? (
                <span className="text-xs text-muted-foreground">Uploading…</span>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="thumbnailUrl">Or paste image URL</Label>
              <Input
                id="thumbnailUrl"
                name="thumbnailUrl"
                value={form.thumbnailUrl}
                onChange={handleChange}
                placeholder="https://…"
                type="url"
                autoComplete="off"
              />
            </div>
            {form.thumbnailUrl ? (
              <div className="mt-2 overflow-hidden rounded-lg border border-border bg-muted/40">
                <img
                  src={form.thumbnailUrl}
                  alt="Thumbnail preview"
                  className="max-h-48 w-full object-contain object-center"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
                <ImageIcon className="size-8 opacity-50" aria-hidden />
                <span>No thumbnail preview yet — upload above or paste a URL.</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" asChild>
          <Link href="/admin/firstPage/video-sections">Cancel</Link>
        </Button>
        <Button type="submit" disabled={loading} className="min-w-[8rem]">
          {loading ? "Saving…" : isEdit ? "Save changes" : "Create section"}
        </Button>
      </div>
    </form>
  );
}
