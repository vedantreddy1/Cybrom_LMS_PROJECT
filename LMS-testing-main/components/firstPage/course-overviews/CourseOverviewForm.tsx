"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useForm,
  useFieldArray,
  Controller,
  UseFormReturn,
  useWatch,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import DynamicProgramSelectorCourse, {
  Program,
} from "@/components/DynamicProgramSelectorCourse";
import { fetchPrograms } from "@/app/admin/programs/components/actions";

interface HeadingContent {
  heading: string;
  content: string;
}

interface Section {
  _id?: string;
  page?: string;
  program?: string;
  subprogram?: string;
  type?: string;
  title?: string;
  subHeading?: string;
  headingContents: HeadingContent[];
  imageUrls: string[];
}

type FormValues = { sections: Section[] };

interface CourseOverview {
  _id?: string;
  slug?: string;
  title?: string;
  subHeading?: string;
  items?: { heading?: string; content: string }[];
  imageUrls?: string[];
}

type CourseOverviewFormInitialData = { sections: Section[] } | CourseOverview | Record<string, unknown>;

const hasValidSlug = (course: CourseOverview): course is CourseOverview & { slug: string } =>
  typeof course.slug === "string" && course.slug.trim().length > 0;

/** Matches API POST: slug = type || subprogram || program */
function resolveSelectorsFromSlug(slug: string, programs: Program[]): Pick<
  Section,
  "page" | "program" | "subprogram" | "type"
> {
  const s = slug?.trim();
  if (!s || !programs?.length) {
    return { page: "", program: "", subprogram: "", type: "" };
  }

  for (const p of programs) {
    for (const sp of p.subprograms || []) {
      for (const t of sp.types || []) {
        if (t.slug === s) {
          return {
            page: "third",
            program: p.slug,
            subprogram: sp.slug,
            type: t.slug,
          };
        }
      }
    }
  }

  for (const p of programs) {
    for (const sp of p.subprograms || []) {
      if (sp.slug === s) {
        return {
          page: "second",
          program: p.slug,
          subprogram: sp.slug,
          type: "",
        };
      }
    }
  }

  for (const p of programs) {
    if (p.slug === s) {
      return {
        page: "first",
        program: p.slug,
        subprogram: "",
        type: "",
      };
    }
  }

  return { page: "", program: "", subprogram: "", type: "" };
}

function mapDocumentToSection(doc: Record<string, unknown>, programs: Program[]): Section {
  const slug = String(doc.slug ?? "");
  const resolved = resolveSelectorsFromSlug(slug, programs);
  const rawItems = doc.items;
  const items = Array.isArray(rawItems) ? rawItems : [];
  const headingContents: HeadingContent[] =
    items.length > 0
      ? items.map((item: unknown) => {
          const it = item as { heading?: string; content?: string };
          return {
            heading: String(it?.heading ?? ""),
            content: String(it?.content ?? ""),
          };
        })
      : [{ heading: "", content: "" }];

  const imgs = doc.imageUrls;
  const imageUrls = Array.isArray(imgs) ? imgs.map((u) => String(u)) : [];

  return {
    page: resolved.page,
    program: resolved.program,
    subprogram: resolved.subprogram,
    type: resolved.type,
    title: String(doc.title ?? ""),
    subHeading: String(doc.subHeading ?? ""),
    headingContents,
    imageUrls,
  };
}

const emptySection = (): Section => ({
  page: "",
  program: "",
  subprogram: "",
  type: "",
  title: "",
  subHeading: "",
  headingContents: [{ heading: "", content: "" }],
  imageUrls: [],
});

function isSectionInitialData(
  data: CourseOverviewFormInitialData | undefined
): data is { sections: Section[] } {
  return !!data && "sections" in data && Array.isArray((data as { sections: unknown }).sections);
}

function mapSectionToPayload(section: Section) {
  return {
    slug:
      section.type?.trim() ||
      section.subprogram?.trim() ||
      section.program?.trim() ||
      "",
    title: section.title || "",
    subHeading: section.subHeading || "",
    items: section.headingContents.map((hc) => ({
      heading: hc.heading,
      content: hc.content,
    })),
    imageUrls: section.imageUrls || [],
  };
}

interface SectionFormProps {
  control: UseFormReturn<FormValues>["control"];
  sectionIndex: number;
  programs: Program[];
  getValues: UseFormReturn<FormValues>["getValues"];
  setValue: UseFormReturn<FormValues>["setValue"];
  removeSection: (index: number) => void;
  appendSection: (section: Section) => void;
  totalSections: number;
}

function SectionForm({
  control,
  sectionIndex,
  programs,
  getValues,
  setValue,
  removeSection,
  appendSection,
  totalSections,
}: SectionFormProps) {
  const headingArray = useFieldArray({
    control,
    name: `sections.${sectionIndex}.headingContents`,
  });

  const [uploading, setUploading] = useState(false);

  const pageValue = useWatch({ control, name: `sections.${sectionIndex}.page` });
  const programValue = useWatch({ control, name: `sections.${sectionIndex}.program` });
  const subprogramValue = useWatch({ control, name: `sections.${sectionIndex}.subprogram` });
  const typeValue = useWatch({ control, name: `sections.${sectionIndex}.type` });
  const imageUrls = useWatch({ control, name: `sections.${sectionIndex}.imageUrls` });

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.secure_url) {
        setValue(`sections.${sectionIndex}.imageUrls`, [...(imageUrls || []), data.secure_url]);
        toast.success("Image uploaded");
      } else toast.error(data.error || "Upload failed");
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className="border-border/80 shadow-sm">
      <CardHeader className="border-b border-border bg-muted/25">
        <CardTitle className="text-base">Section {sectionIndex + 1}</CardTitle>
        <CardDescription>Program path, copy blocks, and images for this overview.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 pt-6">
        <Controller
          control={control}
          name={`sections.${sectionIndex}.page`}
          render={() => (
            <DynamicProgramSelectorCourse
              programs={programs}
              pageValue={pageValue || ""}
              onPageChange={(val) => {
                if (val !== pageValue) {
                  setValue(`sections.${sectionIndex}.page`, val);
                  setValue(`sections.${sectionIndex}.program`, "");
                  setValue(`sections.${sectionIndex}.subprogram`, "");
                  setValue(`sections.${sectionIndex}.type`, "");
                }
              }}
              programValue={programValue || ""}
              onProgramChange={(val) => {
                if (val !== programValue) {
                  setValue(`sections.${sectionIndex}.program`, val);
                  setValue(`sections.${sectionIndex}.subprogram`, "");
                  setValue(`sections.${sectionIndex}.type`, "");
                }
              }}
              subprogramValue={subprogramValue || ""}
              onSubprogramChange={(val) => {
                if (val !== subprogramValue) {
                  setValue(`sections.${sectionIndex}.subprogram`, val);
                  setValue(`sections.${sectionIndex}.type`, "");
                }
              }}
              typeValue={typeValue || ""}
              onTypeChange={(val) => setValue(`sections.${sectionIndex}.type`, val)}
            />
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor={`sec-${sectionIndex}-title`}>Section title</Label>
            <Controller
              control={control}
              name={`sections.${sectionIndex}.title`}
              render={({ field }) => (
                <Input
                  id={`sec-${sectionIndex}-title`}
                  {...field}
                  placeholder="Main heading"
                  value={field.value ?? ""}
                />
              )}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor={`sec-${sectionIndex}-sub`}>Subtitle</Label>
            <Controller
              control={control}
              name={`sections.${sectionIndex}.subHeading`}
              render={({ field }) => (
                <Input
                  id={`sec-${sectionIndex}-sub`}
                  {...field}
                  placeholder="Optional supporting line"
                  value={field.value ?? ""}
                />
              )}
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-muted-foreground">Heading & content blocks</Label>
          {headingArray.fields.map((hc, hcIdx) => (
            <div
              key={hc.id}
              className="space-y-3 rounded-lg border border-border/80 bg-muted/20 p-4"
            >
              <div className="space-y-2">
                <Label htmlFor={`sec-${sectionIndex}-h-${hcIdx}`}>Heading</Label>
                <Controller
                  control={control}
                  name={`sections.${sectionIndex}.headingContents.${hcIdx}.heading`}
                  render={({ field }) => (
                    <Input
                      id={`sec-${sectionIndex}-h-${hcIdx}`}
                      {...field}
                      placeholder="Block heading"
                      value={field.value ?? ""}
                    />
                  )}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`sec-${sectionIndex}-c-${hcIdx}`}>Content</Label>
                <Controller
                  control={control}
                  name={`sections.${sectionIndex}.headingContents.${hcIdx}.content`}
                  render={({ field }) => (
                    <Textarea
                      id={`sec-${sectionIndex}-c-${hcIdx}`}
                      {...field}
                      placeholder="Body copy (required)"
                      rows={5}
                      className="min-h-[120px] resize-y"
                      value={field.value ?? ""}
                    />
                  )}
                />
              </div>
              {headingArray.fields.length > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10"
                  onClick={() => headingArray.remove(hcIdx)}
                >
                  Remove this block
                </Button>
              ) : null}
            </div>
          ))}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => headingArray.append({ heading: "", content: "" })}
          >
            + Add heading / content block
          </Button>
        </div>

        <div className="space-y-2">
          <Label>Images</Label>
          <div className="flex flex-wrap gap-3">
            {imageUrls?.map((img, imgIdx) => (
              <div key={`${img}-${imgIdx}`} className="relative">
                <img
                  src={img}
                  alt=""
                  className="h-28 w-28 rounded-lg border object-cover"
                />
                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  className="absolute -right-2 -top-2 h-7 w-7"
                  onClick={() => {
                    const imgs = [...(imageUrls || [])];
                    imgs.splice(imgIdx, 1);
                    setValue(`sections.${sectionIndex}.imageUrls`, imgs);
                  }}
                >
                  ×
                </Button>
              </div>
            ))}
            <Input
              type="file"
              accept="image/*"
              disabled={uploading}
              className="max-w-xs cursor-pointer"
              onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])}
            />
          </div>
          {uploading ? (
            <p className="text-xs text-muted-foreground">Uploading…</p>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2 border-t border-border pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              appendSection({
                ...emptySection(),
              })
            }
          >
            + Add section
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              const current = getValues(`sections.${sectionIndex}`);
              appendSection({
                ...current,
                headingContents: current.headingContents.map((hc) => ({ ...hc })),
                imageUrls: [...(current.imageUrls || [])],
              });
            }}
          >
            Copy section
          </Button>

          {totalSections > 1 && (
            <Button type="button" variant="destructive" onClick={() => removeSection(sectionIndex)}>
              Delete section
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function CourseOverviewForm({
  initialData,
  courseId,
}: {
  initialData?: CourseOverviewFormInitialData;
  courseId?: string;
}) {
  const router = useRouter();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [allCourses, setAllCourses] = useState<CourseOverview[]>([]);
  const { control, handleSubmit, getValues, setValue, reset } = useForm<FormValues>({
    defaultValues: { sections: [] },
  });
  const {
    fields: sectionFields,
    append: appendSection,
    remove: removeSection,
  } = useFieldArray({ control, name: "sections" });

  const createInitRef = useRef(false);
  const editHydratedRef = useRef<string | null>(null);

  useEffect(() => {
    editHydratedRef.current = null;
  }, [courseId]);

  useEffect(() => {
    fetchPrograms()
      .then((data) => setPrograms(data || []))
      .catch((err) => console.error("Failed to fetch programs:", err));

    fetch("/api/firstpage/course-overview")
      .then((res) => res.json())
      .then((data: CourseOverview[]) => setAllCourses(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to fetch courses:", err));
  }, []);

  useEffect(() => {
    if (courseId && initialData && typeof initialData === "object") {
      const id = String((initialData as { _id?: string })._id ?? courseId);
      if (!programs.length) return;

      if (isSectionInitialData(initialData)) {
        reset({ sections: initialData.sections });
        editHydratedRef.current = id;
        return;
      }

      if (editHydratedRef.current === id) return;

      const section = mapDocumentToSection(initialData as Record<string, unknown>, programs);
      reset({ sections: [section] });
      editHydratedRef.current = id;
      return;
    }

    if (!courseId && !createInitRef.current) {
      createInitRef.current = true;
      reset({ sections: [emptySection()] });
    }
  }, [courseId, initialData, programs, reset]);

  const handleCourseSelect = (slug: string) => {
    const course = allCourses.find((c) => c.slug === slug);
    if (!course) return;

    appendSection({
      ...resolveSelectorsFromSlug(course.slug || "", programs),
      title: course.title || "",
      subHeading: course.subHeading || "",
      headingContents:
        course.items?.map((i) => ({
          heading: i.heading || "",
          content: i.content || "",
        })) || [{ heading: "", content: "" }],
      imageUrls: course.imageUrls || [],
    });
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const url = courseId
        ? `/api/firstpage/course-overview/${courseId}`
        : "/api/firstpage/course-overview";
      const method = courseId ? "PUT" : "POST";
      const body = courseId
        ? mapSectionToPayload(data.sections[0] ?? emptySection())
        : { sections: data.sections };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result?.error || result?.message || "Failed");
      toast.success(courseId ? "Overview updated" : "Overview created");
      router.push("/admin/firstPage/course-overviews");
      router.refresh();
    } catch (err: unknown) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Card className="border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/25">
          <CardTitle className="text-base">Copy from existing overview</CardTitle>
          <CardDescription>
            Adds a new section pre-filled from a saved overview (does not replace current sections).
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <Select onValueChange={handleCourseSelect}>
            <SelectTrigger className="max-w-md">
              <SelectValue placeholder="Select an overview to duplicate into a new section" />
            </SelectTrigger>
            <SelectContent>
              {allCourses.filter(hasValidSlug).map((course, index) => (
                <SelectItem
                  key={course._id ?? `${course.slug}-${index}`}
                  value={course.slug as string}
                >
                  {course.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {sectionFields.map((section, idx) => (
        <SectionForm
          key={section.id}
          control={control}
          sectionIndex={idx}
          programs={programs}
          getValues={getValues}
          setValue={setValue}
          appendSection={appendSection}
          removeSection={removeSection}
          totalSections={sectionFields.length}
        />
      ))}

      <div
        className={cn(
          "flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end"
        )}
      >
        <Button type="button" variant="outline" asChild>
          <Link href="/admin/firstPage/course-overviews">Cancel</Link>
        </Button>
        <Button type="submit" className="min-w-[10rem]">
          {courseId ? "Save changes" : "Create overview"}
        </Button>
      </div>
    </form>
  );
}
