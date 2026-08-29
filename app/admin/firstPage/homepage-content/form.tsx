// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import { useForm } from "react-hook-form";
// import { HomepageContentSchema } from "@/lib/validations/homepageContentSchema";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { TrashIcon } from "@radix-ui/react-icons";
// import DynamicProgramSelector from "@/components/DynamicProgramSelector";
// import { fetchPrograms } from "@/app/admin/programs/components/actions"

// // ---------- Types ----------
// type TypeSlug = { title: string; slug: string };
// type Subprogram = { title: string; slug: string; types: TypeSlug[] };
// type ShorttermProgram = { title: string; slug: string };
// type Program = {
//   slug: string;
//   title: string;
//   subprograms: Subprogram[];
//   shorttermprograms: ShorttermProgram[];
// };

// // Extend schema to include program/subprogram/type/shortterm for form handling
// type FormValues = HomepageContentSchema & {
//   program?: string;
//   subprogram?: string;
//   type?: string;
//   shortterm?: string;
//   page?: string;
// };

// /**
//  * Maps stored homepage slug → DynamicProgramSelector fields (same priority as save: type > subprogram > program > shortterm).
//  */
// function resolveSelectorFromSlug(slug: string, programs: Program[]): Partial<FormValues> {
//   const s = slug?.trim();
//   if (!s || !programs.length) return {};

//   for (const p of programs) {
//     for (const st of p.shorttermprograms || []) {
//       if (st.slug === s) {
//         return {
//           page: "other",
//           shortterm: s,
//           program: "",
//           subprogram: "",
//           type: "",
//         };
//       }
//     }
//   }

//   for (const p of programs) {
//     for (const sp of p.subprograms || []) {
//       for (const t of sp.types || []) {
//         if (t.slug === s) {
//           return {
//             page: "third",
//             program: p.slug,
//             subprogram: sp.slug,
//             type: t.slug,
//             shortterm: "",
//           };
//         }
//       }
//     }
//   }

//   for (const p of programs) {
//     for (const sp of p.subprograms || []) {
//       if (sp.slug === s) {
//         return {
//           page: "second",
//           program: p.slug,
//           subprogram: sp.slug,
//           type: "",
//           shortterm: "",
//         };
//       }
//     }
//   }

//   for (const p of programs) {
//     if (p.slug === s) {
//       return {
//         page: "first",
//         program: p.slug,
//         subprogram: "",
//         type: "",
//         shortterm: "",
//       };
//     }
//   }

//   return {};
// }

// interface Props {
//   defaultValues?: Partial<HomepageContentSchema>;
//   onSubmit: (data: HomepageContentSchema & FormValues) => void;
//   /** Must match the modal footer submit button `form` attribute. */
//   formId?: string;
// }

// export function HomepageContentForm({ defaultValues, onSubmit, formId }: Props) {

//   const [copyFromSlug, setCopyFromSlug] = useState<string>("");

//   // Setup react-hook-form
//   const { control, watch, handleSubmit, setValue, register, reset } = useForm<FormValues>({
//     defaultValues: {
//       program: "",
//       subprogram: "",
//       type: "",
//       shortterm: "",
//       page: "",
//       slug: "",
//       seoTitle: "",
//       seoDescription: "",
//       certificationNote: "",
//       features: [""],
//       highlights: [{ count: "", label: "" }],
//       ...(defaultValues || {}),
//     },
//   });

//   const selectedProgram = watch("program");

//  // ⬆️ keep your states
// const [programs, setPrograms] = useState<Program[]>([]);
// const [contentMap, setContentMap] = useState<Record<string, HomepageContentSchema>>({});

// // 🔹 1st useEffect – only load Programs
// useEffect(() => {
//   const loadPrograms = async () => {
//     try {
//       const programData = await fetchPrograms();
//       setPrograms(programData);

//     } catch (err) {
//       console.error("Error loading programs:", err);
//       setPrograms([]);
//     }
//   };

//   loadPrograms();
// }, []);

// // 🔹 2nd useEffect – only load Homepage Content
// useEffect(() => {
//   const loadContents = async () => {
//     try {
//       const res = await fetch("/api/homepage-content");

//       const contents = res.ok ? await res.json() : [];

//       const map: Record<string, HomepageContentSchema> = {};
//       contents.forEach((item: any) => {
//         map[item.slug] = {
//           slug: item.slug,
//           seoTitle: item.seoTitle,
//           seoDescription: item.seoDescription,
//           certificationNote: item.certificationNote || "",
//           features: item.features || [""],
//           highlights: item.highlights || [{ count: "", label: "" }],
//         };
//       });
//       setContentMap(map);
//     } catch (err) {
//       console.error("Error loading homepage content:", err);
//       setContentMap({});
//     }
//   };

//   loadContents();
// }, []);

//   /** When editing (or import), map saved slug → page / program / subprogram / type so selects show the right value. */
//   useEffect(() => {
//     if (!programs.length || !defaultValues?.slug?.trim()) return;
//     const slug = defaultValues.slug.trim();
//     const resolved = resolveSelectorFromSlug(slug, programs);
//     reset({
//       program: "",
//       subprogram: "",
//       type: "",
//       shortterm: "",
//       page: "",
//       seoTitle: defaultValues.seoTitle ?? "",
//       seoDescription: defaultValues.seoDescription ?? "",
//       certificationNote: defaultValues.certificationNote ?? "",
//       features: defaultValues.features?.length ? defaultValues.features : [""],
//       highlights: defaultValues.highlights?.length
//         ? defaultValues.highlights
//         : [{ count: "", label: "" }],
//       ...resolved,
//       slug,
//     });
//   }, [programs, defaultValues?.slug, reset]);

//   const typeVal = watch("type");
//   const subVal = watch("subprogram");
//   const progVal = watch("program");
//   const shortVal = watch("shortterm");

//   const effectiveSlugForMap = useMemo(
//     () =>
//       typeVal?.trim() ||
//       subVal?.trim() ||
//       progVal?.trim() ||
//       shortVal?.trim() ||
//       "",
//     [typeVal, subVal, progVal, shortVal]
//   );

//   const prevEffectiveRef = useRef<string | undefined>(undefined);

//   /** Load SEO from contentMap when the effective slug matches saved rows (keys are full slugs, not program-only). */
//   useEffect(() => {
//     if (!effectiveSlugForMap) return;

//     const entry = contentMap[effectiveSlugForMap];
//     const prev = prevEffectiveRef.current;
//     prevEffectiveRef.current = effectiveSlugForMap;

//     if (entry) {
//       setValue("seoTitle", entry.seoTitle);
//       setValue("seoDescription", entry.seoDescription);
//       setValue("certificationNote", entry.certificationNote || "");
//       setValue("features", entry.features?.length ? entry.features : [""]);
//       setValue(
//         "highlights",
//         entry.highlights?.length ? entry.highlights : [{ count: "", label: "" }]
//       );
//       setValue("slug", effectiveSlugForMap);
//     } else if (prev !== undefined && prev !== effectiveSlugForMap) {
//       setValue("seoTitle", "");
//       setValue("seoDescription", "");
//       setValue("certificationNote", "");
//       setValue("features", [""]);
//       setValue("highlights", [{ count: "", label: "" }]);
//       setValue("slug", effectiveSlugForMap);
//     }

//     setCopyFromSlug("");
//   }, [effectiveSlugForMap, contentMap, setValue]);

//   // Handle copy from old course
//   useEffect(() => {
//     if (copyFromSlug && contentMap[copyFromSlug]) {
//       const copied = { ...contentMap[copyFromSlug], program: selectedProgram };
//       Object.keys(copied).forEach((key) => {
//         setValue(key as keyof FormValues, (copied as any)[key]);
//       });
//     }
//   }, [copyFromSlug]);

//   const handleFormSubmit = (data: FormValues) => {
//     onSubmit(data);
//   };

//   return (
//     <form
//       id={formId}
//       onSubmit={handleSubmit(handleFormSubmit)}
//       className="space-y-6"
//     >
//       <Card className="gap-0 overflow-hidden border-border/80 py-0 shadow-sm">
//         <CardHeader className="border-b border-border/60 bg-muted/25 px-4 py-3 sm:px-5">
//           <CardTitle className="text-base">Program & page</CardTitle>
//           <CardDescription>
//             Select which course or slug this homepage block belongs to.
//           </CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4 px-4 py-4 sm:px-5 sm:py-5">
//           <DynamicProgramSelector control={control} programs={programs} />
//           <div className="space-y-2">
//             <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
//               Copy from existing course
//             </Label>
//             <select
//               className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//               value={copyFromSlug}
//               onChange={(e) => setCopyFromSlug(e.target.value)}
//             >
//               <option value="">Choose a slug to copy from…</option>
//               {Object.keys(contentMap)
//                 .filter((slug) => slug !== selectedProgram)
//                 .map((slug) => (
//                   <option key={slug} value={slug}>
//                     {slug}
//                   </option>
//                 ))}
//             </select>
//           </div>
//         </CardContent>
//       </Card>

//       <Card className="gap-0 overflow-hidden border-border/80 py-0 shadow-sm">
//         <CardHeader className="border-b border-border/60 bg-muted/25 px-4 py-3 sm:px-5">
//           <CardTitle className="text-base">SEO & notes</CardTitle>
//           <CardDescription>Title, meta description, and optional certification line.</CardDescription>
//         </CardHeader>
//         <CardContent className="grid gap-5 px-4 py-4 sm:grid-cols-2 sm:px-5 sm:py-5">
//           <div className="space-y-2 sm:col-span-1">
//             <Label htmlFor="seoTitle">Title</Label>
//             <Input id="seoTitle" {...register("seoTitle")} maxLength={56} />
//           </div>
//           <div className="space-y-2 sm:col-span-1">
//             <Label htmlFor="seoDescription">Meta description</Label>
//             <Textarea
//               id="seoDescription"
//               {...register("seoDescription")}
//               className="min-h-[88px] resize-y"
//             />
//           </div>
//           <div className="space-y-2 sm:col-span-2">
//             <Label htmlFor="certificationNote">Certification note</Label>
//             <Textarea
//               id="certificationNote"
//               {...register("certificationNote")}
//               className="min-h-[72px] resize-y"
//             />
//           </div>
//         </CardContent>
//       </Card>

//       <Card className="gap-0 overflow-hidden border-border/80 py-0 shadow-sm">
//         <CardHeader className="border-b border-border/60 bg-muted/25 px-4 py-3 sm:px-5">
//           <CardTitle className="text-base">Feature bullets</CardTitle>
//           <CardDescription>Short selling points shown on the page (max 32 chars each).</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-3 px-4 py-4 sm:px-5 sm:py-5">
//           {watch("features").map((feature, idx) => (
//             <div key={idx} className="flex flex-col gap-2 sm:flex-row sm:items-center">
//               <Input
//                 className="min-w-0 flex-1"
//                 maxLength={32}
//                 value={feature}
//                 onChange={(e) => {
//                   const updated = [...watch("features")];
//                   updated[idx] = e.target.value;
//                   setValue("features", updated);
//                 }}
//               />
//               <Button
//                 type="button"
//                 className="shrink-0 sm:w-10"
//                 onClick={() =>
//                   setValue(
//                     "features",
//                     watch("features").filter((_, i) => i !== idx)
//                   )
//                 }
//                 variant="destructive"
//                 size="icon"
//                 aria-label="Remove feature"
//               >
//                 <TrashIcon className="h-4 w-4" />
//               </Button>
//             </div>
//           ))}
//           <Button
//             type="button"
//             onClick={() => setValue("features", [...watch("features"), ""])}
//             size="sm"
//             variant="outline"
//           >
//             + Add feature
//           </Button>
//         </CardContent>
//       </Card>

//       <Card className="gap-0 overflow-hidden border-border/80 py-0 shadow-sm">
//         <CardHeader className="border-b border-border/60 bg-muted/25 px-4 py-3 sm:px-5">
//           <CardTitle className="text-base">Highlight stats</CardTitle>
//           <CardDescription>Numbers and labels (e.g. students, courses).</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4 px-4 py-4 sm:px-5 sm:py-5">
//           {watch("highlights").map((hl, idx) => (
//             <div
//               key={idx}
//               className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,7rem)_1fr_auto] sm:items-center"
//             >
//               <Input
//                 placeholder="Count"
//                 value={hl.count}
//                 onChange={(e) => {
//                   const updated = [...watch("highlights")];
//                   updated[idx] = { ...updated[idx], count: e.target.value };
//                   setValue("highlights", updated);
//                 }}
//               />
//               <Input
//                 placeholder="Label"
//                 className="min-w-0"
//                 value={hl.label}
//                 onChange={(e) => {
//                   const updated = [...watch("highlights")];
//                   updated[idx] = { ...updated[idx], label: e.target.value };
//                   setValue("highlights", updated);
//                 }}
//               />
//               <Button
//                 type="button"
//                 className="justify-self-start sm:justify-self-center"
//                 onClick={() =>
//                   setValue(
//                     "highlights",
//                     watch("highlights").filter((_, i) => i !== idx)
//                   )
//                 }
//                 variant="destructive"
//                 size="icon"
//                 aria-label="Remove highlight"
//               >
//                 <TrashIcon className="h-4 w-4" />
//               </Button>
//             </div>
//           ))}
//           <Button
//             type="button"
//             onClick={() =>
//               setValue("highlights", [...watch("highlights"), { count: "", label: "" }])
//             }
//             size="sm"
//             variant="outline"
//           >
//             + Add highlight
//           </Button>
//         </CardContent>
//       </Card>
//     </form>
//   );
// }

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { HomepageContentSchema } from "@/lib/validations/homepageContentSchema";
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
import { TrashIcon } from "@radix-ui/react-icons";
import DynamicProgramSelector from "@/components/DynamicProgramSelector";
import { fetchPrograms } from "@/app/admin/programs/components/actions";

// ---------- Types ----------
type TypeSlug = {
  title: string;
  slug: string;
  urlslug?: string;
};

type ShorttermProgram = {
  title: string;
  slug: string;
  urlslug: string;
  description?: string;
};

type Subprogram = {
  title: string;
  slug: string;
  types: TypeSlug[];
  shorttermprograms: ShorttermProgram[];
};

type Program = {
  slug: string;
  title: string;
  subprograms: Subprogram[];
};

// Extend schema to include program/subprogram/type/shortterm for form handling
type FormValues = HomepageContentSchema & {
  program?: string;
  subprogram?: string;
  type?: string;
  shortterm?: string;
  page?: string;
};

/**
 * Maps stored homepage slug → DynamicProgramSelector fields (same priority as save: type > subprogram > program > shortterm).
 */
function resolveSelectorFromSlug(
  slug: string,
  programs: Program[],
): Partial<FormValues> {
  const s = slug?.trim();
  if (!s || !programs.length) return {};

  for (const p of programs) {
    for (const sp of p.subprograms || []) {
      for (const st of sp.shorttermprograms || []) {
        if (st.slug === s) {
          return {
            page: "other",
            program: p.slug,
            subprogram: sp.slug,
            shortterm: st.slug,
            type: "",
          };
        }
      }
    }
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
            shortterm: "",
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
          shortterm: "",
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
        shortterm: "",
      };
    }
  }

  return {};
}

interface Props {
  defaultValues?: Partial<HomepageContentSchema>;
  onSubmit: (data: HomepageContentSchema & FormValues) => void;
  /** Must match the modal footer submit button `form` attribute. */
  formId?: string;
}

export function HomepageContentForm({
  defaultValues,
  onSubmit,
  formId,
}: Props) {
  const [copyFromSlug, setCopyFromSlug] = useState<string>("");

  // Setup react-hook-form
  const { control, watch, handleSubmit, setValue, register, reset } =
    useForm<FormValues>({
      defaultValues: {
        program: "",
        subprogram: "",
        type: "",
        shortterm: "",
        page: "",
        slug: "",
        seoTitle: "",
        seoDescription: "",
        certificationNote: "",
        features: [""],
        highlights: [{ count: "", label: "" }],
        ...(defaultValues || {}),
      },
    });

  const selectedProgram = watch("program");

  // ⬆️ keep your states
  const [programs, setPrograms] = useState<Program[]>([]);
  const [contentMap, setContentMap] = useState<
    Record<string, HomepageContentSchema>
  >({});

  // 🔹 1st useEffect – only load Programs
  useEffect(() => {
    const loadPrograms = async () => {
      try {
        const programData = await fetchPrograms();
        setPrograms(programData);
      } catch (err) {
        console.error("Error loading programs:", err);
        setPrograms([]);
      }
    };

    loadPrograms();
  }, []);

  // 🔹 2nd useEffect – only load Homepage Content
  useEffect(() => {
    const loadContents = async () => {
      try {
        const res = await fetch("/api/homepage-content");

        const contents = res.ok ? await res.json() : [];

        const map: Record<string, HomepageContentSchema> = {};
        contents.forEach((item: any) => {
          map[item.slug] = {
            slug: item.slug,
            seoTitle: item.seoTitle,
            seoDescription: item.seoDescription,
            certificationNote: item.certificationNote || "",
            features: item.features || [""],
            highlights: item.highlights || [{ count: "", label: "" }],
          };
        });
        setContentMap(map);
      } catch (err) {
        console.error("Error loading homepage content:", err);
        setContentMap({});
      }
    };

    loadContents();
  }, []);

  /** When editing (or import), map saved slug → page / program / subprogram / type so selects show the right value. */
  useEffect(() => {
    if (!programs.length || !defaultValues?.slug?.trim()) return;
    const slug = defaultValues.slug.trim();
    const resolved = resolveSelectorFromSlug(slug, programs);
    reset({
      program: "",
      subprogram: "",
      type: "",
      shortterm: "",
      page: "",
      seoTitle: defaultValues.seoTitle ?? "",
      seoDescription: defaultValues.seoDescription ?? "",
      certificationNote: defaultValues.certificationNote ?? "",
      features: defaultValues.features?.length ? defaultValues.features : [""],
      highlights: defaultValues.highlights?.length
        ? defaultValues.highlights
        : [{ count: "", label: "" }],
      ...resolved,
      slug,
    });
  }, [programs, defaultValues?.slug, reset]);

  const typeVal = watch("type");
  const subVal = watch("subprogram");
  const progVal = watch("program");
  const shortVal = watch("shortterm");

  const effectiveSlugForMap = useMemo(
    () =>
      typeVal?.trim() ||
      subVal?.trim() ||
      progVal?.trim() ||
      shortVal?.trim() ||
      "",
    [typeVal, subVal, progVal, shortVal],
  );

  const prevEffectiveRef = useRef<string | undefined>(undefined);

  /** Load SEO from contentMap when the effective slug matches saved rows (keys are full slugs, not program-only). */
  useEffect(() => {
    if (!effectiveSlugForMap) return;

    const entry = contentMap[effectiveSlugForMap];
    const prev = prevEffectiveRef.current;
    prevEffectiveRef.current = effectiveSlugForMap;

    if (entry) {
      setValue("seoTitle", entry.seoTitle);
      setValue("seoDescription", entry.seoDescription);
      setValue("certificationNote", entry.certificationNote || "");
      setValue("features", entry.features?.length ? entry.features : [""]);
      setValue(
        "highlights",
        entry.highlights?.length
          ? entry.highlights
          : [{ count: "", label: "" }],
      );
      setValue("slug", effectiveSlugForMap);
    } else if (prev !== undefined && prev !== effectiveSlugForMap) {
      setValue("seoTitle", "");
      setValue("seoDescription", "");
      setValue("certificationNote", "");
      setValue("features", [""]);
      setValue("highlights", [{ count: "", label: "" }]);
      setValue("slug", effectiveSlugForMap);
    }

    setCopyFromSlug("");
  }, [effectiveSlugForMap, contentMap, setValue]);

  // Handle copy from old course
  useEffect(() => {
    if (copyFromSlug && contentMap[copyFromSlug]) {
      const copied = { ...contentMap[copyFromSlug], program: selectedProgram };
      Object.keys(copied).forEach((key) => {
        setValue(key as keyof FormValues, (copied as any)[key]);
      });
    }
  }, [copyFromSlug]);

  const handleFormSubmit = (data: FormValues) => {
    onSubmit(data);
  };

  return (
    <form
      id={formId}
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-6"
    >
      <Card className="gap-0 overflow-hidden border-border/80 py-0 shadow-sm">
        <CardHeader className="border-b border-border/60 bg-muted/25 px-4 py-3 sm:px-5">
          <CardTitle className="text-base">Program & page</CardTitle>
          <CardDescription>
            Select which course or slug this homepage block belongs to.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 py-4 sm:px-5 sm:py-5">
          <DynamicProgramSelector control={control} programs={programs} />
          <div className="space-y-2">
            <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Copy from existing course
            </Label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={copyFromSlug}
              onChange={(e) => setCopyFromSlug(e.target.value)}
            >
              <option value="">Choose a slug to copy from…</option>
              {Object.keys(contentMap)
                .filter((slug) => slug !== selectedProgram)
                .map((slug) => (
                  <option key={slug} value={slug}>
                    {slug}
                  </option>
                ))}
            </select>
          </div>
        </CardContent>
      </Card>

      <Card className="gap-0 overflow-hidden border-border/80 py-0 shadow-sm">
        <CardHeader className="border-b border-border/60 bg-muted/25 px-4 py-3 sm:px-5">
          <CardTitle className="text-base">SEO & notes</CardTitle>
          <CardDescription>
            Title, meta description, and optional certification line.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 px-4 py-4 sm:grid-cols-2 sm:px-5 sm:py-5">
          <div className="space-y-2 sm:col-span-1">
            <Label htmlFor="seoTitle">Title</Label>
            <Input id="seoTitle" {...register("seoTitle")} maxLength={56} />
          </div>
          <div className="space-y-2 sm:col-span-1">
            <Label htmlFor="seoDescription">Meta description</Label>
            <Textarea
              id="seoDescription"
              {...register("seoDescription")}
              className="min-h-[88px] resize-y"
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="certificationNote">Certification note</Label>
            <Textarea
              id="certificationNote"
              {...register("certificationNote")}
              className="min-h-[72px] resize-y"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="gap-0 overflow-hidden border-border/80 py-0 shadow-sm">
        <CardHeader className="border-b border-border/60 bg-muted/25 px-4 py-3 sm:px-5">
          <CardTitle className="text-base">Feature bullets</CardTitle>
          <CardDescription>
            Short selling points shown on the page (max 32 chars each).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 px-4 py-4 sm:px-5 sm:py-5">
          {watch("features").map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-2 sm:flex-row sm:items-center"
            >
              <Input
                className="min-w-0 flex-1"
                maxLength={32}
                value={feature}
                onChange={(e) => {
                  const updated = [...watch("features")];
                  updated[idx] = e.target.value;
                  setValue("features", updated);
                }}
              />
              <Button
                type="button"
                className="shrink-0 sm:w-10"
                onClick={() =>
                  setValue(
                    "features",
                    watch("features").filter((_, i) => i !== idx),
                  )
                }
                variant="destructive"
                size="icon"
                aria-label="Remove feature"
              >
                <TrashIcon className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button
            type="button"
            onClick={() => setValue("features", [...watch("features"), ""])}
            size="sm"
            variant="outline"
          >
            + Add feature
          </Button>
        </CardContent>
      </Card>

      <Card className="gap-0 overflow-hidden border-border/80 py-0 shadow-sm">
        <CardHeader className="border-b border-border/60 bg-muted/25 px-4 py-3 sm:px-5">
          <CardTitle className="text-base">Highlight stats</CardTitle>
          <CardDescription>
            Numbers and labels (e.g. students, courses).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 py-4 sm:px-5 sm:py-5">
          {watch("highlights").map((hl, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,7rem)_1fr_auto] sm:items-center"
            >
              <Input
                placeholder="Count"
                value={hl.count}
                onChange={(e) => {
                  const updated = [...watch("highlights")];
                  updated[idx] = { ...updated[idx], count: e.target.value };
                  setValue("highlights", updated);
                }}
              />
              <Input
                placeholder="Label"
                className="min-w-0"
                value={hl.label}
                onChange={(e) => {
                  const updated = [...watch("highlights")];
                  updated[idx] = { ...updated[idx], label: e.target.value };
                  setValue("highlights", updated);
                }}
              />
              <Button
                type="button"
                className="justify-self-start sm:justify-self-center"
                onClick={() =>
                  setValue(
                    "highlights",
                    watch("highlights").filter((_, i) => i !== idx),
                  )
                }
                variant="destructive"
                size="icon"
                aria-label="Remove highlight"
              >
                <TrashIcon className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button
            type="button"
            onClick={() =>
              setValue("highlights", [
                ...watch("highlights"),
                { count: "", label: "" },
              ])
            }
            size="sm"
            variant="outline"
          >
            + Add highlight
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}
