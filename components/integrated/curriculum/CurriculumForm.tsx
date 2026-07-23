"use client";

import React, { useEffect, useState, useRef, KeyboardEvent } from "react";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid"; // npm install uuid
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronRight } from "lucide-react";
import { getUploadedAssetUrl } from "@/lib/upload-response";

type CarouselItem = {
    id: string;
    title: string;
    image: string;
    file?: File | null;
    description: string;
};

type Year = {
    yearNumber: number;
    yearName: string;
    label: string;
    title: string;
    description: string;
    skills: string[];
    technologies: string[];
    carousel: CarouselItem[];
};

interface Props {
    initialData?: any;
    /** `edit` tightens copy for the slug edit route */
    mode?: "create" | "edit";
}

/* ---------------- TagInput component ---------------- */
function TagInput({ tags, onChange, placeholder }: { tags: string[], onChange: (tags: string[]) => void, placeholder?: string }) {
    const [value, setValue] = useState("");
    const inputRef = useRef<HTMLInputElement | null>(null);

    const parseAndAdd = (text: string) => {
        const items = text.split(/[,|;]/).map(t => t.trim()).filter(Boolean);
        if (!items.length) return;

        const next = [...tags];
        for (const it of items) {
            if (!next.includes(it)) next.push(it);
        }
        onChange(next);
        setValue("");
    };

    const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (["Enter", ",", ";"].includes(e.key)) {
            e.preventDefault();
            parseAndAdd(value);
        } else if (e.key === "Backspace" && value === "" && tags.length > 0) {
            onChange(tags.slice(0, -1));
        }
    };

    return (
        <div className="rounded-lg border border-border bg-background p-2">
            <div className="flex flex-wrap gap-2">
                {tags.map((t, i) => (
                    <Badge key={i} variant="secondary" className="flex items-center gap-2">
                        <span>{t}</span>
                        <button type="button" className="cursor-pointer opacity-80 hover:opacity-100 text-xs ml-2" onClick={() => onChange(tags.filter(x => x !== t))}>
                            ×
                        </button>
                    </Badge>
                ))}
                <input
                    ref={inputRef}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={onKeyDown}
                    onBlur={() => parseAndAdd(value)}
                    placeholder={placeholder || "Type and press Enter"}
                    className="min-w-[120px] flex-1 bg-transparent outline-none p-1"
                />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Press Enter or comma (,) to add tags.</p>
        </div>
    );
}

function ImagePreview({ file, image }: { file?: File | null; image?: string }) {
    const [previewUrl, setPreviewUrl] = useState<string>("");

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        }

        setPreviewUrl(image || "");
    }, [file, image]);

    if (!previewUrl) return null;

    return (
        <div className="mt-3 rounded-lg border border-border bg-muted/20 p-2">
            <p className="mb-2 text-xs font-medium text-muted-foreground">Preview</p>
            <img src={previewUrl} alt="Carousel preview" className="max-h-48 w-full rounded-md object-contain" />
        </div>
    );
}

/* ---------------- Main Component ---------------- */
export default function CurriculumFormWithUpload({ initialData, mode = "create" }: Props) {
    const [curriculumName, setCurriculumName] = useState(initialData?.curriculumName || "");
    const [curriculumCode, setCurriculumCode] = useState(initialData?.curriculumCode || "");
    const [bgColor, setBgColor] = useState(initialData?.bgColor || "#ffffff");

    const [durations, setDurations] = useState<Year[]>(initialData?.durations ? JSON.parse(JSON.stringify(initialData.durations)) : []);
    const [collapsed, setCollapsed] = useState<Record<number, boolean>>(() => (durations || []).reduce((acc, _, idx) => ({ ...acc, [idx]: false }), {}));

    const [saving, setSaving] = useState(false);
    const [uploadingCount, setUploadingCount] = useState(0);

    // Ensure unique IDs for loaded carousel items
    useEffect(() => {
        if (!initialData?.durations) return;

        setDurations(prevDurations => {
            const updated = prevDurations.map(year => ({
                ...year,
                carousel: year.carousel.map(item => ({
                    ...item,
                    id: item.id || uuidv4()
                }))
            }));
            return updated;
        });
    }, [initialData]);

    /* ---------------- Year helpers ---------------- */
    const addYear = () => {
        setDurations(prev => {
            const next = [...prev, { yearNumber: prev.length + 1, yearName: "", label: "", title: "", description: "", skills: [], technologies: [], carousel: [] }];
            setCollapsed(c => ({ ...c, [prev.length]: false }));
            return next;
        });
    };

    const removeYear = (index: number) => {
        setDurations(prev => {
            const updated = prev.filter((_, i) => i !== index).map((y, i) => ({ ...y, yearNumber: i + 1 }));
            const newCollapsed: Record<number, boolean> = {};
            updated.forEach((_, i) => newCollapsed[i] = collapsed[i] ?? false);
            setCollapsed(newCollapsed);
            return updated;
        });
    };

    const updateYearField = (index: number, field: keyof Year, value: any) => {
        setDurations((prev) =>
            prev.map((y, i) => (i === index ? { ...y, [field]: value } : y))
        );
    };

    /* ---------------- Carousel helpers (immutable updates — avoid duplicate rows / stale UI) ---------------- */
    const addCarouselItem = (yearIndex: number) => {
        const newItem: CarouselItem = {
            id: uuidv4(),
            title: "",
            image: "",
            file: undefined,
            description: "",
        };
        setDurations((prev) =>
            prev.map((y, i) =>
                i === yearIndex ? { ...y, carousel: [...y.carousel, newItem] } : y
            )
        );
    };

    const updateCarousel = (yearIndex: number, itemId: string, field: keyof CarouselItem | "file", value: any) => {
        setDurations((prev) =>
            prev.map((y, i) =>
                i === yearIndex
                    ? {
                          ...y,
                          carousel: y.carousel.map((item) => {
                              if (item.id !== itemId) return item;
                              return field === "file" ? { ...item, file: value } : { ...item, [field]: value };
                          }),
                      }
                    : y
            )
        );
    };

    const removeCarouselItem = (yearIndex: number, itemId: string) => {
        setDurations((prev) =>
            prev.map((y, i) =>
                i === yearIndex
                    ? { ...y, carousel: y.carousel.filter((item) => item.id !== itemId) }
                    : y
            )
        );
    };

    /* ---------------- Tags handlers ---------------- */
    const setTags = (yearIndex: number, key: "skills" | "technologies", tags: string[]) => {
        setDurations((prev) =>
            prev.map((y, i) => (i === yearIndex ? { ...y, [key]: tags } : y))
        );
    };

    const toggleCollapse = (index: number) => {
        setCollapsed(c => ({ ...c, [index]: !c[index] }));
    };

    /* ---------------- File upload ---------------- */
    async function uploadFileToServer(file: File) {
        const form = new FormData();
        form.append("file", file);

        const res = await fetch("/api/upload", { method: "POST", body: form });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Upload failed");

        const url = getUploadedAssetUrl(data);
        if (!url) throw new Error("Upload response missing image URL");
        return url;
    }

    /* ---------------- Submit ---------------- */
   const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    if (!curriculumName.trim()) return toast.error("Please enter curriculum name");

    setSaving(true);
    toast.loading("Uploading images & saving...", { id: "save" });

    try {
        const durationsClone: Year[] = durations.map((year) => ({
            ...year,
            carousel: (year.carousel || []).map((item) => ({ ...item })),
        }));

        const cleanedDurations = durationsClone.map((year) => ({
            ...year,
            carousel: (year.carousel || []).filter((item: any) => {
                const hasContent = Boolean(
                    item.file ||
                    item.image?.toString().trim() ||
                    item.title?.toString().trim() ||
                    item.description?.toString().trim()
                );
                return hasContent;
            }),
        }));

        // Validate year and carousel data before submitting
        for (const year of cleanedDurations) {
            const yearName = year.yearName?.toString().trim();
            const label = year.label?.toString().trim();
            const title = year.title?.toString().trim();
            const description = year.description?.toString().trim();

            if (!yearName || !label || !title || !description) {
                throw new Error("Please complete all year fields or remove empty years before saving.");
            }

            year.carousel = year.carousel.map((item: any) => ({
                ...item,
                title: item.title?.toString().trim() || "",
                description: item.description?.toString().trim() || "",
                image: item.image?.toString().trim() || "",
            }));

            for (const item of year.carousel) {
                if (!item.title) {
                    throw new Error("Please complete all carousel item title fields.");
                }
                if (!item.description) {
                    throw new Error("Please complete all carousel item description fields or remove incomplete items.");
                }
                if (!item.image && !item.file) {
                    throw new Error("Please provide an image URL or upload a file for each carousel item.");
                }
            }
        }

        // Upload carousel files
        for (let yi = 0; yi < cleanedDurations.length; yi++) {
            const year = cleanedDurations[yi];
            for (let ci = 0; ci < year.carousel.length; ci++) {
                const item = year.carousel[ci] as any;
                if (item.file && item.file instanceof File) {
                    setUploadingCount((c) => c + 1);
                    try {
                        const url = await uploadFileToServer(item.file);
                        item.image = url;
                        delete item.file;
                    } catch (err: any) {
                        console.error(err);
                        throw new Error(err?.message || "Image upload failed");
                    } finally {
                        setUploadingCount((c) => Math.max(0, c - 1));
                    }
                }
            }
        }

        const payload = {
            curriculumName: curriculumName.trim(),
            curriculumCode: curriculumCode.trim() || undefined,
            bgColor,
            durations: cleanedDurations.map((d, i) => ({ ...d, yearNumber: i + 1 }))
        };

        // Decide POST or PUT
        if (initialData?.slug) {
            // Edit / Update
            await fetch(`/api/integrated/curriculums/${initialData.slug}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
        } else {
            // New / Create
            await fetch("/api/integrated/curriculums", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
        }

        toast.success("Saved successfully!", { id: "save" });
    } catch (err: any) {
        console.error(err);
        toast.error(err?.message || "Failed to save", { id: "save" });
    } finally {
        setSaving(false);
        setUploadingCount(0);
    }
};


    /* ---------------- UI ---------------- */
    return (
        <form onSubmit={handleSubmit} className="mx-auto max-w-6xl space-y-8 pb-12">
            <div className="flex flex-col gap-4 rounded-xl border border-border/80 bg-card p-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-5">
                <div className="space-y-1">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">
                        {mode === "edit" ? "Quick actions" : "Editor toolbar"}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {mode === "edit"
                            ? "Theme background, add years, then save. PUT keeps the same URL slug."
                            : "Background color applies to the curriculum section on the site."}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 shadow-inner dark:bg-muted/25">
                        <Label className="text-xs font-medium text-muted-foreground">Background</Label>
                        <input
                            type="color"
                            value={bgColor}
                            onChange={(e) => setBgColor(e.target.value)}
                            className="h-9 w-14 cursor-pointer rounded-md border border-border bg-background p-0.5"
                            disabled={saving}
                            aria-label="Background color"
                        />
                        <span className="font-mono text-xs text-muted-foreground">{bgColor}</span>
                    </div>

                    <Button type="button" variant="outline" onClick={addYear} disabled={saving}>
                        + Add year
                    </Button>

                    <Button type="submit" disabled={saving} size="lg" className="min-w-[160px]">
                        {saving ? (
                            <span className="flex items-center gap-2">
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                                {uploadingCount > 0 ? `Uploading ${uploadingCount}…` : "Saving…"}
                            </span>
                        ) : mode === "edit" ? (
                            "Save changes"
                        ) : (
                            "Save curriculum"
                        )}
                    </Button>
                </div>
            </div>

            <Card className="overflow-hidden border-border/80 shadow-sm">
                <CardHeader className="border-b border-border bg-muted/40 space-y-1">
                    <CardTitle className="text-lg">Curriculum information</CardTitle>
                    <CardDescription>
                        {mode === "edit" && initialData?.slug ? (
                            <>
                                Editing record <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">{initialData.slug}</code>. Name is
                                required; code optional.
                            </>
                        ) : (
                            <>Name is required; code is optional. Slug is generated when saving.</>
                        )}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="curriculum-name">Curriculum name</Label>
                            <Input
                                id="curriculum-name"
                                placeholder="e.g. Full Stack Integrated"
                                value={curriculumName}
                                onChange={(e) => setCurriculumName(e.target.value)}
                                disabled={saving}
                                className="h-10"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="curriculum-code">Code (optional)</Label>
                            <Input
                                id="curriculum-code"
                                placeholder="FS-2025"
                                value={curriculumCode}
                                onChange={(e) => setCurriculumCode(e.target.value)}
                                disabled={saving}
                                className="h-10 font-mono text-sm"
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-5">
                {durations.length === 0 && (
                    <div className="rounded-xl border border-dashed border-border/80 bg-muted/20 px-6 py-10 text-center text-sm text-muted-foreground">
                        No years yet. Use <strong className="font-medium text-foreground">Add year</strong> above to start.
                    </div>
                )}

                {durations.map((year, idx) => {
                    const isCollapsed = !!collapsed[idx];
                    return (
                        <Card key={idx} className="overflow-hidden border-border/80 shadow-sm ring-1 ring-border/40">
                            <CardHeader className="flex flex-col gap-3 border-b border-border bg-muted/25 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex min-w-0 flex-1 items-start gap-3">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon"
                                        className="mt-0.5 shrink-0"
                                        onClick={() => toggleCollapse(idx)}
                                        disabled={saving}
                                        aria-expanded={!isCollapsed}
                                        aria-label={isCollapsed ? "Expand year" : "Collapse year"}
                                    >
                                        {isCollapsed ? <ChevronRight className="size-4" /> : <ChevronDown className="size-4" />}
                                    </Button>

                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="font-semibold text-foreground">Year {year.yearNumber}</h3>
                                            {year.label ? (
                                                <Badge variant="secondary" className="text-xs font-normal">
                                                    {year.label}
                                                </Badge>
                                            ) : null}
                                        </div>
                                        <p className="truncate text-sm text-muted-foreground">{year.title || "Untitled year"}</p>
                                    </div>
                                </div>

                                <Button type="button" variant="destructive" size="sm" onClick={() => removeYear(idx)} disabled={saving}>
                                    Remove year
                                </Button>
                            </CardHeader>

                            {!isCollapsed && (
                                <CardContent className="space-y-6 pt-6">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                        <div className="space-y-2">
                                            <Label>Year name</Label>
                                            <Input
                                                placeholder="Year 1"
                                                value={year.yearName}
                                                onChange={(e) => updateYearField(idx, "yearName", e.target.value)}
                                                disabled={saving}
                                                className="h-10"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Label</Label>
                                            <Input placeholder="Foundation" value={year.label} onChange={(e) => updateYearField(idx, "label", e.target.value)} disabled={saving} className="h-10" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Title</Label>
                                            <Input placeholder="Display title" value={year.title} onChange={(e) => updateYearField(idx, "title", e.target.value)} disabled={saving} className="h-10" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Description</Label>
                                        <Textarea
                                            placeholder="Full description for this year"
                                            value={year.description}
                                            onChange={(e) => updateYearField(idx, "description", e.target.value)}
                                            disabled={saving}
                                            className="min-h-[120px] resize-y"
                                        />
                                    </div>

                                    <Separator />

                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label className="text-sm font-medium">Skills</Label>
                                            <TagInput tags={year.skills} onChange={(tags) => setTags(idx, "skills", tags)} placeholder="Type skill and press Enter" />
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="text-sm font-medium">Technologies</Label>
                                            <TagInput tags={year.technologies} onChange={(tags) => setTags(idx, "technologies", tags)} placeholder="Type tech and press Enter" />
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="space-y-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <h4 className="font-semibold text-foreground">Carousel items</h4>
                                            <Button type="button" size="sm" variant="outline" onClick={() => addCarouselItem(idx)} disabled={saving}>
                                                + Add item
                                            </Button>
                                        </div>

                                        <div className="space-y-4">
                                            {year.carousel.map((c, cIndex) => (
                                                <Card
                                                    key={c.id || `carousel-${idx}-${cIndex}`}
                                                    className={cn("border-border/80 bg-muted/15 p-4 shadow-none")}
                                                >
                                                    <div className="mb-3 flex justify-end">
                                                        <Button type="button" variant="destructive" size="sm" onClick={() => removeCarouselItem(idx, c.id)} disabled={saving}>
                                                            Remove item
                                                        </Button>
                                                    </div>
                                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                                        <div className="space-y-2">
                                                            <Label className="text-xs text-muted-foreground">Item title</Label>
                                                            <Input
                                                                placeholder="Capstone project…"
                                                                value={c.title}
                                                                onChange={(e) => updateCarousel(idx, c.id, "title", e.target.value)}
                                                                disabled={saving}
                                                                className="h-10"
                                                            />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <Label className="text-xs text-muted-foreground">Image URL</Label>
                                                            <Input
                                                                placeholder="https://…"
                                                                value={c.image}
                                                                onChange={(e) => updateCarousel(idx, c.id, "image", e.target.value)}
                                                                disabled={saving}
                                                                className="h-10 font-mono text-xs"
                                                            />
                                                            <p className="text-xs text-muted-foreground">Optional if you upload below.</p>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <Label className="text-xs text-muted-foreground">Upload image</Label>
                                                            <input
                                                                type="file"
                                                                accept="image/*"
                                                                onChange={async (e) => {
                                                                    const file = e.target.files?.[0];
                                                                    if (!file) return;
                                                                    setUploadingCount((c) => c + 1);
                                                                    try {
                                                                        const url = await uploadFileToServer(file);
                                                                        updateCarousel(idx, c.id, "image", url);
                                                                        updateCarousel(idx, c.id, "file", undefined);
                                                                        toast.success("Image uploaded and URL field updated");
                                                                    } catch (err: any) {
                                                                        console.error(err);
                                                                        toast.error(err?.message || "Upload failed");
                                                                    } finally {
                                                                        setUploadingCount((c) => Math.max(0, c - 1));
                                                                    }
                                                                }}
                                                                disabled={saving}
                                                                className="h-10 w-full cursor-pointer rounded-md border border-input bg-background px-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                                                            />
                                                            <p className="text-xs text-muted-foreground">Fills the image URL field.</p>
                                                        </div>
                                                    </div>

                                                    <ImagePreview file={c.file} image={c.image} />

                                                    <div className="mt-4 space-y-2">
                                                        <Label className="text-xs text-muted-foreground">Item description</Label>
                                                        <Textarea
                                                            placeholder="Short carousel caption"
                                                            value={c.description}
                                                            onChange={(e) => updateCarousel(idx, c.id, "description", e.target.value)}
                                                            disabled={saving}
                                                            className="min-h-[88px] resize-y"
                                                        />
                                                    </div>
                                                </Card>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            )}
                        </Card>
                    );
                })}
            </div>
        </form>
    );
}
