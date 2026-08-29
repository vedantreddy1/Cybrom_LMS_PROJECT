// "use client";

// import React, { useEffect, useState } from "react";
// import { useForm, useFieldArray } from "react-hook-form";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent,
//   CardDescription,
// } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label";
// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectTrigger,
//   SelectValue,
//   SelectContent,
//   SelectItem,
// } from "@/components/ui/select";
// import { toast } from "sonner";
// import axios from "axios";
// import * as XLSX from "xlsx";
// import { fetchPrograms } from "@/app/admin/programs/components/actions";
// import DynamicProgramCourse from "./DynamicProgramCourse";
// import { CourseFormValues } from "@/types/CourseFormValues";
// import Link from "next/link";
// import SortableOverviewSections from "./SortableOverviewSections";
// import { Loader2, ArrowLeft, FileSpreadsheet, Palette, Library } from "lucide-react";
// import { cn } from "@/lib/utils";

// function programFieldToSlug(program: unknown): string {
//   if (program && typeof program === "object" && "slug" in program) {
//     return String((program as { slug?: string }).slug ?? "");
//   }
//   if (typeof program === "string") return program;
//   return "";
// }

// interface Props {
//   initialData?: Partial<CourseFormValues>;
//   onSuccess?: () => void;
//   mode?: "create" | "edit";
//   /** Compact layout (edit screen): minimal vertical space and padding. */
//   dense?: boolean;
// }

// export default function CourseForm({
//   initialData,
//   onSuccess,
//   mode,
//   dense = false,
// }: Props) {
//   const effectiveMode =
//     mode ?? (initialData?._id ? "edit" : "create");
//   const [programs, setPrograms] = useState<any[]>([]);
//   const [allCourses, setAllCourses] = useState<CourseFormValues[]>([]);
//   const [submitting, setSubmitting] = useState(false);
// const [masters, setMasters] = useState({
//   technologies: [],
//   tools: [],
//   skills: [],
//   careers: [],
//   highlights: [],
//   projects: [],
//   topics: [],
//   mediaAssets: [],
// });
//   const [loading, setLoading] = useState(false);
//   const { control, handleSubmit, setValue, watch, register } =
//     useForm<CourseFormValues>({
//       defaultValues: {
//         selectedCourseId: "",
//         title: "",
//         page: "",
//         program: "",
//         imageURL: "",
//         subprogram: "",
//         type: "",
//         shortterm: "",
//         bgColor: "",
//         duration: { course: "", internship: "", total: "" },
//         overview: { title: "", sections: [] },
//         projectsAndCases: { title: "", items: [] },
//         benefits: { title: "", items: [] },
//         toolsAndTechnologies: { title: "", items: [] },
//       },
//     });

//   // field arrays
//   const overviewSections = useFieldArray({ control, name: "overview.sections" });
//   const projectItems = useFieldArray({
//     control,
//     name: "projectsAndCases.items",
//   });
//   const benefitsItems = useFieldArray({ control, name: "benefits.items" });
//   const toolsItems = useFieldArray({
//     control,
//     name: "toolsAndTechnologies.items",
//   });

//   const values = watch();

//   // helper for file upload
//   async function uploadFile(file: File) {
//     try {
//       setLoading(true); // start loading
//       const fd = new FormData();
//       fd.append("file", file);
//       const res = await fetch("/api/upload", { method: "POST", body: fd });
//       if (!res.ok) throw new Error("Upload failed");
//       const data = await res.json();
//       return data.secure_url as string;
//     } finally {
//       setLoading(false); // stop loading
//     }
//   }
// const loadMasters = async () => {
//   try {
//     const res = await axios.get("/api/course-masters");

//     setMasters({
//       technologies: res.data.technologies || [],
//       tools: res.data.tools || [],
//       skills: res.data.skills || [],
//       careers: res.data.careers || [],
//       highlights: res.data.highlights || [],
//       projects: res.data.projects || [],
//       topics: res.data.topics || [],
//       mediaAssets: res.data.mediaAssets || [],
//     });
//   } catch (error) {
//     console.error(error);
//   }
// };

//   // fetch programs + courses once
//   useEffect(() => {
//     fetchPrograms().then(setPrograms);
//     axios
//       .get("/api/courseschema")
//       .then((res) => setAllCourses(res.data))
//       .catch(() => toast.error("Failed to load courses"));
//   }, []);

//   // auto-fill from selected course OR initialData
//   useEffect(() => {
//     let courseToLoad = initialData;
//     if (values.selectedCourseId) {
//       const selectedCourse = allCourses.find(
//         (c) => c._id === values.selectedCourseId
//       );
//       if (selectedCourse) courseToLoad = selectedCourse;
//     }

//     if (courseToLoad) {
//       // simple fields
//       setValue("title", courseToLoad.title || "");
//       setValue("page", courseToLoad.page || "");
//       setValue("program", programFieldToSlug(courseToLoad.program));
//       setValue("subprogram", courseToLoad.subprogram || "");
//       setValue("type", courseToLoad.type || "");
//       setValue("shortterm", courseToLoad.shortterm || "");
//       setValue("bgColor", courseToLoad.bgColor || "");
//       setValue("duration", courseToLoad.duration || {
//         course: "",
//         internship: "",
//         total: "",
//       });

//       // nested fields
//       setValue("overview.title", courseToLoad.overview?.title || "");
//       overviewSections.replace(courseToLoad.overview?.sections || []);

//       setValue("projectsAndCases.title", courseToLoad.projectsAndCases?.title || "");
//       projectItems.replace(courseToLoad.projectsAndCases?.items || []);

//       setValue("benefits.title", courseToLoad.benefits?.title || "");
//       benefitsItems.replace(courseToLoad.benefits?.items || []);

//       setValue("toolsAndTechnologies.title", courseToLoad.toolsAndTechnologies?.title || "");
//       toolsItems.replace(courseToLoad.toolsAndTechnologies?.items || []);
//     }
//   }, [initialData, values.selectedCourseId, allCourses]);

//   /** Excel download sample */
//   const downloadSampleExcel = () => {
//     const sample = [
//       {
//         title: "Sample Course",
//         program: "program-slug",
//         subprogram: "subprogram-slug",
//         type: "type-slug",
//         shortterm: "Yes",
//         courseDuration: "3 Months",
//         internshipDuration: "2 Months",
//         totalDuration: "5 Months",
//         overviewTitle: "Overview title",
//         overviewSections: JSON.stringify([
//           { heading: "Section 1", description: "desc" },
//         ]),
//         projectsTitle: "Projects title",
//         projectsItems: JSON.stringify([{ icon: "📦", label: "Project 1" }]),
//         benefitsTitle: "Benefits title",
//         benefitsItems: JSON.stringify([{ icon: "✅", label: "Benefit 1" }]),
//         toolsTitle: "Tools title",
//         toolsItems: JSON.stringify([{ name: "React", media: "url" }]),
//       },
//     ];
//     const worksheet = XLSX.utils.json_to_sheet(sample);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Courses");
//     XLSX.writeFile(workbook, "course-sample.xlsx");
//   };

//   /** Excel upload to auto fill */
//   const handleUploadExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = (event) => {
//       const data = event.target?.result;
//       if (!data) return;

//       const workbook = XLSX.read(data, { type: "binary" });
//       const worksheet = workbook.Sheets[workbook.SheetNames[0]];
//       const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);

//       if (jsonData.length > 0) {
//         const row = jsonData[0];
//         setValue("title", row.title || "");
//         setValue("program", row.program || "");
//         setValue("subprogram", row.subprogram || "");
//         setValue("type", row.type || "");
//         setValue("shortterm", row.shortterm || "");
//         setValue("duration", {
//           course: row.courseDuration || "",
//           internship: row.internshipDuration || "",
//           total: row.totalDuration || "",
//         });

//         setValue("overview.title", row.overviewTitle || "");
//         try {
//           overviewSections.replace(JSON.parse(row.overviewSections || "[]"));
//         } catch { }
//         setValue("projectsAndCases.title", row.projectsTitle || "");
//         try {
//           projectItems.replace(JSON.parse(row.projectsItems || "[]"));
//         } catch { }
//         setValue("benefits.title", row.benefitsTitle || "");
//         try {
//           benefitsItems.replace(JSON.parse(row.benefitsItems || "[]"));
//         } catch { }
//         setValue("toolsAndTechnologies.title", row.toolsTitle || "");
//         try {
//           toolsItems.replace(JSON.parse(row.toolsItems || "[]"));
//         } catch { }

//         toast.success("Excel data loaded into form");
//       }
//     };
//     reader.readAsBinaryString(file);
//   };


// const onSubmit = async (data: CourseFormValues) => {
//   try {
//     setSubmitting(true); // Start submitting

//     // --- Top-level validations ---
//     if (!data.title) return toast.error("Course title is required");
//     if (!data.program) return toast.error("Program is required");
//     if (!data.subprogram) return toast.error("Subprogram is required");
//     if (!data.type) return toast.error("Type is required");

//     // Duration check
//     if (!data.duration?.course) return toast.error("Course duration is required");
//     if (!data.duration?.internship) return toast.error("Internship duration is required");
//     if (!data.duration?.total) return toast.error("Total duration is required");

//     // Overview
//     if (!data.overview?.title) return toast.error("Overview title is required");
//     if (!data.overview?.sections || data.overview.sections.length === 0)
//       return toast.error("Add at least one overview section");
//     for (const [i, section] of data.overview.sections.entries()) {
//       if (!section.heading) return toast.error(`Overview section ${i + 1} heading is required`);
//       if (!section.description)
//         return toast.error(`Overview section ${i + 1} description is required`);
//     }


   
  
  

//     // Benefits
//     if (!data.benefits?.title) return toast.error("Benefits title is required");
//     if (!data.benefits?.items || data.benefits.items.length === 0)
//       return toast.error("Add at least one benefit item");
//     for (const [i, item] of data.benefits.items.entries()) {
//       if (!item.label) return toast.error(`Benefit item ${i + 1} label is required`);
//       if (!item.icon) return toast.error(`Benefit item ${i + 1} icon is required`);
//     }

//     // Tools & Technologies
//     if (!data.toolsAndTechnologies?.title) return toast.error("Tools title is required");
//     if (!data.toolsAndTechnologies?.items || data.toolsAndTechnologies.items.length === 0)
//       return toast.error("Add at least one tool");
//     for (const [i, item] of data.toolsAndTechnologies.items.entries()) {
//       if (!item.name) return toast.error(`Tool ${i + 1} name is required`);
//       if (!item.media) return toast.error(`Tool ${i + 1} media is required`);
//     }

//     // --- Check program structure ---
//     const selectedProgram = programs.find((p) => p.slug === data.program);
//     if (!selectedProgram) return toast.error("Selected program not found");

//     const selectedSubprogram = selectedProgram.subprograms?.find(
//       (s: any) => s.slug === data.subprogram
//     );
//     if (!selectedSubprogram) return toast.error("Selected subprogram not found");

//     const selectedType = selectedSubprogram.types?.find((t: any) => t.slug === data.type || t.urlslug === data.type);
//     if (!selectedType) return toast.error("Selected type not found");

//     const payload = {
//       ...data,
//       program: selectedProgram._id,
//       typeId: selectedType._id,
//     };

//     // --- API request ---
//     if (initialData?._id) {
//       await axios.patch(`/api/courseschema/${initialData._id}`, payload);
//       toast.success("Course updated successfully!");
//     } else {
//       await axios.post(`/api/courseschema`, payload);
//       toast.success("Course created successfully!");
//     }

//     onSuccess?.();
//   } catch (err: any) {
//     if (err.response?.status === 400) {
//       toast.error(err.response.data.error);
//     } else {
//       toast.error("Unexpected error occurred");
//       console.error(err);
//     }
//   } finally {
//     setSubmitting(false); // Stop submitting
//   }
// };



//  const bgColor = watch("bgColor") || "#ffffff";

//   const sectionCard = dense
//     ? "gap-2 rounded-lg border-border/60 py-3 shadow-sm"
//     : "rounded-2xl border-border/70 shadow-sm";
//   const titleClass = dense ? "text-base" : "";
//   const descClass = dense ? "hidden" : "";

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className={cn(
//         "mx-auto w-full",
//         dense ? "max-w-full space-y-3" : "max-w-5xl space-y-8 px-1"
//       )}
//     >
//       {(loading || submitting) && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 backdrop-blur-sm">
//           <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-8 py-6 shadow-lg">
//             <Loader2 className="h-8 w-8 animate-spin text-primary" />
//             <p className="text-sm font-medium text-foreground">
//               {submitting ? "Saving course…" : "Uploading…"}
//             </p>
//           </div>
//         </div>
//       )}

//       {!dense ? (
//         <div className="flex flex-wrap gap-3">
//           <Button variant="outline" size="sm" className="gap-2" type="button" asChild>
//             <Link href="/admin/course-over-view/ui">
//               <ArrowLeft className="h-4 w-4" />
//               Back to list
//             </Link>
//           </Button>
//         </div>
//       ) : null}

//       {/* Load Existing Course — create only */}
//       {effectiveMode === "create" ? (
//       <Card className={sectionCard}>
//         <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
//           <CardTitle className={cn("text-lg", titleClass)}>Import or clone</CardTitle>
//           <CardDescription className={descClass}>
//             Load another schema as a starting point, or fill the sheet from an Excel
//             file.
//           </CardDescription>
//         </CardHeader>

//         <CardContent className={cn(dense ? "space-y-3 px-4 pb-3" : "space-y-6")}>
//           {/* Select Course */}
//           <div className="space-y-2">
//             <Label>Select Course</Label>
//             <Select
//               value={values.selectedCourseId}
//               onValueChange={(val) => setValue("selectedCourseId", val)}
//             >
//               <SelectTrigger className="w-full">
//                 <SelectValue placeholder="Select a course to load" />
//               </SelectTrigger>
//               <SelectContent>
//                 {allCourses?.map((course) => (
//                   <SelectItem key={course._id ?? ""} value={course._id ?? ""}>
//                     {course.title} {"(" +course.type+")"}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>

//           {/* Excel Actions */}
//           <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
//             <Button
//               type="button"
//               variant="secondary"
//               onClick={downloadSampleExcel}
//               className="w-full gap-2 sm:w-auto"
//             >
//               <FileSpreadsheet className="h-4 w-4" />
//               Download sample Excel
//             </Button>

//             <div className="w-full flex-1">
//               <Label htmlFor="file-upload">Upload Excel</Label>
//               <input
//                 id="file-upload"
//                 type="file"
//                 accept=".xlsx,.xls"
//                 onChange={handleUploadExcel}
//                 className="mt-1.5 block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-sm file:font-medium hover:file:bg-secondary/80"
//               />
//             </div>
//           </div>
//         </CardContent>
//       </Card>
//       ) : null}

//       {!dense ? <Separator className="opacity-60" /> : null}

//       {/* Basic details */}
//       <Card className={sectionCard}>
//         <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
//           <div
//             className={cn(
//               "flex items-start gap-2",
//               !dense && "gap-3"
//             )}
//           >
//             {!dense ? (
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
//                 <Palette className="h-5 w-5" />
//               </div>
//             ) : null}
//             <div className="min-w-0">
//               <CardTitle className={titleClass}>Basic details</CardTitle>
//               <CardDescription className={descClass}>
//                 Title, brand colors, and hero image for this course block.
//               </CardDescription>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className={dense ? "px-4 pb-3" : undefined}>
//           <div
//             className={cn(
//               "flex flex-col lg:flex-row lg:items-start",
//               dense ? "gap-3" : "gap-6"
//             )}
//           >
//             <div className="min-w-0 flex-1 space-y-2">
//               <Label htmlFor="course-title">Course title</Label>
//               <Input
//                 id="course-title"
//                 {...register("title")}
//                 placeholder="e.g. Full Stack Web Development"
//                 className={dense ? "h-9 text-sm" : undefined}
//               />
//             </div>

//             <div className="space-y-2">
//               <Label>Background color</Label>
//               <div className="flex flex-wrap items-center gap-2">
//                 <input
//                   type="color"
//                   value={bgColor}
//                   onChange={(e) => setValue("bgColor", e.target.value)}
//                   className="h-11 w-14 cursor-pointer rounded-md border border-input bg-background p-1"
//                   title="Pick a background color"
//                 />
//                 <Input
//                   type="text"
//                   value={bgColor}
//                   onChange={(e) => setValue("bgColor", e.target.value)}
//                   placeholder="#ffffff"
//                   className={cn("font-mono text-sm", dense ? "h-9 w-24" : "w-28")}
//                 />
//               </div>
//             </div>

//             <div className="space-y-2 lg:max-w-xs">
//               <Label>Course image</Label>
//               <input
//                 type="file"
//                 accept="image/*"
//                 className="block w-full cursor-pointer rounded-lg border border-dashed border-input bg-muted/30 px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-sm"
//                 onChange={async (e) => {
//                   const file = e.target.files?.[0];
//                   if (file) {
//                     const url = await uploadFile(file);
//                     setValue("imageURL", url);
//                   }
//                 }}
//               />
//               {watch("imageURL") ? (
//                 <img
//                   src={watch("imageURL")}
//                   alt="Course preview"
//                   className={cn(
//                     "mt-2 rounded-lg border object-cover",
//                     dense ? "h-16 w-16" : "h-24 w-24"
//                   )}
//                 />
//               ) : null}
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Program hierarchy */}
//       <Card className={sectionCard}>
//         <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
//           <div className={cn("flex items-start", !dense && "gap-3")}>
//             {!dense ? (
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300">
//                 <Library className="h-5 w-5" />
//               </div>
//             ) : null}
//             <div className="min-w-0">
//               <CardTitle className={titleClass}>Program &amp; type</CardTitle>
//               <CardDescription className={descClass}>
//                 Pick program → subprogram → type. This maps to the correct program and
//                 type IDs on save.
//               </CardDescription>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className={dense ? "px-4 pb-3" : undefined}>
//           <DynamicProgramCourse
//             control={control}
//             programs={programs}
//             embedded
//             dense={dense}
//           />
//         </CardContent>
//       </Card>

//       {/* Duration */}
//       <Card className={sectionCard}>
//         <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
//           <CardTitle className={titleClass}>Duration</CardTitle>
//           <CardDescription className={descClass}>
//             Shown on the course overview (course, internship, total).
//           </CardDescription>
//         </CardHeader>
//         <CardContent className={dense ? "px-4 pb-3" : undefined}>
//           <div
//             className={cn(
//               "grid grid-cols-1 md:grid-cols-3",
//               dense ? "gap-2" : "gap-4"
//             )}
//           >
//             {(
//               [
//                 ["course", "Course duration"],
//                 ["internship", "Internship"],
//                 ["total", "Total duration"],
//               ] as const
//             ).map(([key, label]) => (
//               <div key={key} className="space-y-2">
//                 <Label className="capitalize">{label}</Label>
//                 <Input
//                   {...register(`duration.${key}`)}
//                   placeholder={label}
//                   className={dense ? "h-9 text-sm" : undefined}
//                 />
//               </div>
//             ))}
//           </div>
//         </CardContent>
//       </Card>

//       {/* Overview */}
//       <Card className={sectionCard}>
//         <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
//           <CardTitle className={titleClass}>Overview</CardTitle>
//           <CardDescription className={descClass}>
//             Main overview title and reorderable sections below.
//           </CardDescription>
//         </CardHeader>
//         <CardContent className={cn(dense ? "space-y-2 px-4 pb-3" : "space-y-4")}>
//           <div className="space-y-1.5">
//             <Label htmlFor="overview-title" className={dense ? "text-xs" : undefined}>
//               Overview section title
//             </Label>
//             <Input
//               id="overview-title"
//               {...register("overview.title")}
//               placeholder="Overview title"
//               className={dense ? "h-9 text-sm" : undefined}
//             />
//           </div>
//           <SortableOverviewSections
//             fields={overviewSections.fields}
//             append={overviewSections.append}
//             remove={overviewSections.remove}
//             move={overviewSections.move}
//             register={register}
//             compact={dense}
//           />
//         </CardContent>
//       </Card>

    
//       {/* Benefits */}
//       <Card className={sectionCard}>
//         <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
//           <CardTitle className={titleClass}>Benefits</CardTitle>
//           <CardDescription className={descClass}>
//             Icon image + label for each benefit row on the page.
//           </CardDescription>
//         </CardHeader>
//         <CardContent className={cn(dense ? "space-y-2 px-4 pb-3" : "space-y-4")}>
//           <div className="space-y-2">
//             <Label htmlFor="benefits-title">Benefits block title</Label>
//             <Input
//               id="benefits-title"
//               {...register("benefits.title")}
//               placeholder="Benefits title"
//               className={dense ? "h-9 text-sm" : undefined}
//             />
//           </div>
//           {benefitsItems.fields.map((item, index) => (
//             <Card
//               key={item.id}
//               className={cn(
//                 "border-border/60 bg-muted/15 shadow-none",
//                 dense ? "p-3" : "p-4"
//               )}
//             >
//               <div className={dense ? "space-y-2" : "space-y-3"}>
//                 <div className="flex flex-wrap items-center justify-between gap-2">
//                   <span className="text-sm font-medium text-muted-foreground">
//                     Benefit {index + 1}
//                   </span>
//                   <Button
//                     type="button"
//                     variant="destructive"
//                     size="sm"
//                     onClick={() => benefitsItems.remove(index)}
//                   >
//                     Remove
//                   </Button>
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Icon image</Label>
//                   <input
//                     className="block w-full cursor-pointer rounded-lg border border-dashed border-input bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5"
//                     type="file"
//                     accept="image/*"
//                     onChange={async (e) => {
//                       const file = e.target.files?.[0];
//                       if (file) {
//                         const url = await uploadFile(file);
//                         setValue(`benefits.items.${index}.icon`, url);
//                       }
//                     }}
//                   />
//                   {watch(`benefits.items.${index}.icon`) ? (
//                     <img
//                       src={watch(`benefits.items.${index}.icon`)}
//                       alt=""
//                       className="h-12 w-12 rounded-md border object-cover"
//                     />
//                   ) : null}
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Label</Label>
//                   <Input
//                     {...register(`benefits.items.${index}.label` as const)}
//                     placeholder="Benefit label"
//                     className={dense ? "h-9 text-sm" : undefined}
//                   />
//                 </div>
//               </div>
//             </Card>
//           ))}
//           <Button
//             type="button"
//             variant="secondary"
//             size={dense ? "sm" : "default"}
//             className={dense ? "h-8 text-xs" : undefined}
//             onClick={() => benefitsItems.append({ icon: "", label: "" })}
//           >
//             Add benefit
//           </Button>
//         </CardContent>
//       </Card>

//       {/* Tools */}
//       <Card className="rounded-2xl border-border/70 shadow-sm">
//         <CardHeader>
//           <CardTitle>Tools &amp; technologies</CardTitle>
//           <CardDescription>
//             Upload media (image/GIF) and name for each tool tile.
//           </CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="space-y-2">
//             <Label htmlFor="tools-title">Tools block title</Label>
//             <Input
//               id="tools-title"
//               {...register("toolsAndTechnologies.title")}
//               placeholder="Tools title"
//               className={dense ? "h-9 text-sm" : undefined}
//             />
//           </div>
//           {toolsItems.fields.map((item, index) => (
//             <Card
//               key={item.id}
//               className={cn(
//                 "border-border/60 bg-muted/15 shadow-none",
//                 dense ? "p-3" : "p-4"
//               )}
//             >
//               <div className={dense ? "space-y-2" : "space-y-3"}>
//                 <div className="flex flex-wrap items-center justify-between gap-2">
//                   <span className="text-sm font-medium text-muted-foreground">
//                     Tool {index + 1}
//                   </span>
//                   <Button
//                     type="button"
//                     variant="destructive"
//                     size="sm"
//                     onClick={() => toolsItems.remove(index)}
//                   >
//                     Remove
//                   </Button>
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Media</Label>
//                   <input
//                     className="block w-full cursor-pointer rounded-lg border border-dashed border-input bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5"
//                     type="file"
//                     accept="image/*"
//                     onChange={async (e) => {
//                       const file = e.target.files?.[0];
//                       if (file) {
//                         const url = await uploadFile(file);
//                         setValue(`toolsAndTechnologies.items.${index}.media`, url);
//                       }
//                     }}
//                   />
//                   {watch(`toolsAndTechnologies.items.${index}.media`) ? (
//                     <img
//                       src={watch(`toolsAndTechnologies.items.${index}.media`)}
//                       alt=""
//                       className="h-12 w-12 rounded-md border object-cover"
//                     />
//                   ) : null}
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Name</Label>
//                   <Input
//                     {...register(`toolsAndTechnologies.items.${index}.name` as const)}
//                     placeholder="Tool name"
//                     className={dense ? "h-9 text-sm" : undefined}
//                   />
//                 </div>
//               </div>
//             </Card>
//           ))}
//           <Button
//             type="button"
//             variant="secondary"
//             size={dense ? "sm" : "default"}
//             className={dense ? "h-8 text-xs" : undefined}
//             onClick={() => toolsItems.append({ name: "", media: "" })}
//           >
//             Add tool
//           </Button>
//         </CardContent>
//       </Card>

//       <div
//         className={cn(
//           "sticky bottom-0 z-10 -mx-1 mt-3 flex flex-col gap-2 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:flex-row sm:justify-end",
//           dense ? "py-2" : "py-4 gap-3"
//         )}
//       >
//         <Button
//           variant="outline"
//           type="button"
//           size={dense ? "sm" : "default"}
//           asChild
//         >
//           <Link href="/admin/course-over-view/ui">Cancel</Link>
//         </Button>
//         <Button
//           type="submit"
//           disabled={submitting}
//           size={dense ? "sm" : "default"}
//           className={cn("gap-2", dense ? "min-w-[8rem]" : "min-w-[10rem]")}
//         >
//           {submitting ? (
//             <>
//               <Loader2 className="h-4 w-4 animate-spin" />
//               Saving…
//             </>
//           ) : effectiveMode === "edit" ? (
//             "Save changes"
//           ) : (
//             "Create course"
//           )}
//         </Button>
//       </div>
//     </form>
//   );
// }


"use client";

import React, { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { toast } from "sonner";
import axios from "axios";
import * as XLSX from "xlsx";
import { fetchPrograms } from "@/app/admin/programs/components/actions";
import DynamicProgramCourse from "./DynamicProgramCourse";
import { CourseFormValues } from "@/types/CourseFormValues";
import Link from "next/link";
import SortableOverviewSections from "./SortableOverviewSections";
import {
  Loader2,
  ArrowLeft,
  FileSpreadsheet,
  Palette,
  Library,
} from "lucide-react";
import { cn } from "@/lib/utils";
import AssetSelector from "@/app/admin/mediaIcon/AssetSelector";

function programFieldToSlug(program: unknown): string {
  if (program && typeof program === "object" && "slug" in program) {
    return String((program as { slug?: string }).slug ?? "");
  }
  if (typeof program === "string") return program;
  return "";
}

interface Props {
  initialData?: Partial<CourseFormValues>;
  onSuccess?: () => void;
  mode?: "create" | "edit";
  /** Compact layout (edit screen): minimal vertical space and padding. */
  dense?: boolean;
}

export default function CourseForm({
  initialData,
  onSuccess,
  mode,
  dense = false,
}: Props) {
  const effectiveMode = mode ?? (initialData?._id ? "edit" : "create");
  const [programs, setPrograms] = useState<any[]>([]);
  const [allCourses, setAllCourses] = useState<CourseFormValues[]>([]);
  const [mediaAssets, setMediaAssets] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const { control, handleSubmit, setValue, watch, register } =
    useForm<CourseFormValues>({
      defaultValues: {
        selectedCourseId: "",
        title: "",
        page: "",
        program: "",
        imageURL: "",
        subprogram: "",
        type: "",
        shortterm: "",
        bgColor: "",
        duration: { course: "", internship: "", total: "" },
        overview: { title: "", sections: [] },
        projectsAndCases: { title: "", items: [] },
        benefits: { title: "", items: [] },
        toolsAndTechnologies: { title: "", items: [] },
      },
    });

  // field arrays
  const overviewSections = useFieldArray({
    control,
    name: "overview.sections",
  });
  const projectItems = useFieldArray({
    control,
    name: "projectsAndCases.items",
  });
  const benefitsItems = useFieldArray({ control, name: "benefits.items" });
  const toolsItems = useFieldArray({
    control,
    name: "toolsAndTechnologies.items",
  });

  const values = watch();

  // helper for file upload
  async function uploadFile(file: File) {
    try {
      setLoading(true); // start loading
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      return data.secure_url as string;
    } finally {
      setLoading(false); // stop loading
    }
  }
  const loadMediaAssets = async () => {
    try {
      const res = await axios.get("/api/masters/media");
      setMediaAssets(res.data.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load media assets");
    }
  };

  // fetch programs + courses once
  useEffect(() => {
    fetchPrograms().then(setPrograms);
    loadMediaAssets();

    axios
      .get("/api/courseschema")
      .then((res) => setAllCourses(res.data))
      .catch(() => toast.error("Failed to load courses"));
  }, []);

  // auto-fill from selected course OR initialData
  useEffect(() => {
    let courseToLoad = initialData;
    if (values.selectedCourseId) {
      const selectedCourse = allCourses.find(
        (c) => c._id === values.selectedCourseId,
      );
      if (selectedCourse) courseToLoad = selectedCourse;
    }

    if (courseToLoad) {
      // simple fields
      setValue("title", courseToLoad.title || "");
      setValue("page", courseToLoad.page || "");
      setValue("program", programFieldToSlug(courseToLoad.program));
      setValue("subprogram", courseToLoad.subprogram || "");
      setValue("type", courseToLoad.type || "");
      setValue("shortterm", courseToLoad.shortterm || "");
      setValue("bgColor", courseToLoad.bgColor || "");
      setValue("imageURL", courseToLoad.imageURL || "");
      setValue(
        "duration",
        courseToLoad.duration || {
          course: "",
          internship: "",
          total: "",
        },
      );

      // nested fields
      setValue("overview.title", courseToLoad.overview?.title || "");
      overviewSections.replace(courseToLoad.overview?.sections || []);

      setValue(
        "projectsAndCases.title",
        courseToLoad.projectsAndCases?.title || "",
      );
      projectItems.replace(courseToLoad.projectsAndCases?.items || []);

      setValue("benefits.title", courseToLoad.benefits?.title || "");
      benefitsItems.replace(courseToLoad.benefits?.items || []);

      setValue(
        "toolsAndTechnologies.title",
        courseToLoad.toolsAndTechnologies?.title || "",
      );
      toolsItems.replace(courseToLoad.toolsAndTechnologies?.items || []);
    }
  }, [initialData, values.selectedCourseId, allCourses]);

  /** Excel download sample */
  const downloadSampleExcel = () => {
    const sample = [
      {
        title: "Sample Course",
        program: "program-slug",
        subprogram: "subprogram-slug",
        type: "type-slug",
        shortterm: "Yes",
        courseDuration: "3 Months",
        internshipDuration: "2 Months",
        totalDuration: "5 Months",
        overviewTitle: "Overview title",
        overviewSections: JSON.stringify([
          { heading: "Section 1", description: "desc" },
        ]),
        projectsTitle: "Projects title",
        projectsItems: JSON.stringify([{ icon: "📦", label: "Project 1" }]),
        benefitsTitle: "Benefits title",
        benefitsItems: JSON.stringify([{ icon: "✅", label: "Benefit 1" }]),
        toolsTitle: "Tools title",
        toolsItems: JSON.stringify([{ name: "React", media: "url" }]),
      },
    ];
    const worksheet = XLSX.utils.json_to_sheet(sample);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Courses");
    XLSX.writeFile(workbook, "course-sample.xlsx");
  };

  /** Excel upload to auto fill */
  const handleUploadExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const data = event.target?.result;
      if (!data) return;

      const workbook = XLSX.read(data, { type: "binary" });
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);

      if (jsonData.length > 0) {
        const row = jsonData[0];
        setValue("title", row.title || "");
        setValue("program", row.program || "");
        setValue("subprogram", row.subprogram || "");
        setValue("type", row.type || "");
        setValue("shortterm", row.shortterm || "");
        setValue("duration", {
          course: row.courseDuration || "",
          internship: row.internshipDuration || "",
          total: row.totalDuration || "",
        });

        setValue("overview.title", row.overviewTitle || "");
        try {
          overviewSections.replace(JSON.parse(row.overviewSections || "[]"));
        } catch {}
        setValue("projectsAndCases.title", row.projectsTitle || "");
        try {
          projectItems.replace(JSON.parse(row.projectsItems || "[]"));
        } catch {}
        setValue("benefits.title", row.benefitsTitle || "");
        try {
          benefitsItems.replace(JSON.parse(row.benefitsItems || "[]"));
        } catch {}
        setValue("toolsAndTechnologies.title", row.toolsTitle || "");
        try {
          toolsItems.replace(JSON.parse(row.toolsItems || "[]"));
        } catch {}

        toast.success("Excel data loaded into form");
      }
    };
    reader.readAsBinaryString(file);
  };

  const onSubmit = async (data: CourseFormValues) => {
    try {
      setSubmitting(true); // Start submitting

      // --- Top-level validations ---
      if (!data.title) return toast.error("Course title is required");
      if (!data.program) return toast.error("Program is required");
      if (!data.subprogram) return toast.error("Subprogram is required");
      if (!data.type) return toast.error("Type is required");

      // Duration check
      if (!data.duration?.course)
        return toast.error("Course duration is required");
      if (!data.duration?.internship)
        return toast.error("Internship duration is required");
      if (!data.duration?.total)
        return toast.error("Total duration is required");

      // Overview
      if (!data.overview?.title)
        return toast.error("Overview title is required");
      if (!data.overview?.sections || data.overview.sections.length === 0)
        return toast.error("Add at least one overview section");
      for (const [i, section] of data.overview.sections.entries()) {
        if (!section.heading)
          return toast.error(`Overview section ${i + 1} heading is required`);
        if (!section.description)
          return toast.error(
            `Overview section ${i + 1} description is required`,
          );
      }

      // Benefits
      if (!data.benefits?.title)
        return toast.error("Benefits title is required");
      if (!data.benefits?.items || data.benefits.items.length === 0)
        return toast.error("Add at least one benefit item");
      for (const [i, item] of data.benefits.items.entries()) {
        if (!item.label)
          return toast.error(`Benefit item ${i + 1} label is required`);
        if (!item.icon)
          return toast.error(`Benefit item ${i + 1} icon is required`);
      }

      // Tools & Technologies
      if (!data.toolsAndTechnologies?.title)
        return toast.error("Tools title is required");
      if (
        !data.toolsAndTechnologies?.items ||
        data.toolsAndTechnologies.items.length === 0
      )
        return toast.error("Add at least one tool");
      for (const [i, item] of data.toolsAndTechnologies.items.entries()) {
        if (!item.name) return toast.error(`Tool ${i + 1} name is required`);
        if (!item.media) return toast.error(`Tool ${i + 1} media is required`);
      }

      // --- Check program structure ---
      const selectedProgram = programs.find((p) => p.slug === data.program);
      if (!selectedProgram) return toast.error("Selected program not found");

      const selectedSubprogram = selectedProgram.subprograms?.find(
        (s: any) => s.slug === data.subprogram,
      );
      if (!selectedSubprogram)
        return toast.error("Selected subprogram not found");

      const selectedType = selectedSubprogram.types?.find(
        (t: any) => t.slug === data.type || t.urlslug === data.type,
      );
      if (!selectedType) return toast.error("Selected type not found");

      const payload = {
        ...data,
        program: selectedProgram._id,
        typeId: selectedType._id,
      };

      // --- API request ---
      if (initialData?._id) {
        await axios.patch(`/api/courseschema/${initialData._id}`, payload);
        toast.success("Course updated successfully!");
      } else {
        await axios.post(`/api/courseschema`, payload);
        toast.success("Course created successfully!");
      }

      onSuccess?.();
    } catch (err: any) {
      if (err.response?.status === 400) {
        toast.error(err.response.data.error);
      } else {
        toast.error("Unexpected error occurred");
        console.error(err);
      }
    } finally {
      setSubmitting(false); // Stop submitting
    }
  };

  const bgColor = watch("bgColor") || "#ffffff";

  const sectionCard = dense
    ? "gap-2 rounded-lg border-border/60 py-3 shadow-sm"
    : "rounded-2xl border-border/70 shadow-sm";
  const titleClass = dense ? "text-base" : "";
  const descClass = dense ? "hidden" : "";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn(
        "mx-auto w-full",
        dense ? "max-w-full space-y-3" : "max-w-5xl space-y-8 px-1",
      )}
    >
      {(loading || submitting) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-8 py-6 shadow-lg">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm font-medium text-foreground">
              {submitting ? "Saving course…" : "Uploading…"}
            </p>
          </div>
        </div>
      )}

      {!dense ? (
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            type="button"
            asChild
          >
            <Link href="/admin/course-over-view/ui">
              <ArrowLeft className="h-4 w-4" />
              Back to list
            </Link>
          </Button>
        </div>
      ) : null}

      {/* Load Existing Course — create only */}
      {effectiveMode === "create" ? (
        <Card className={sectionCard}>
          <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
            <CardTitle className={cn("text-lg", titleClass)}>
              Import or clone
            </CardTitle>
            <CardDescription className={descClass}>
              Load another schema as a starting point, or fill the sheet from an
              Excel file.
            </CardDescription>
          </CardHeader>

          <CardContent
            className={cn(dense ? "space-y-3 px-4 pb-3" : "space-y-6")}
          >
            {/* Select Course */}
            <div className="space-y-2">
              <Label>Select Course</Label>
              <Select
                value={values.selectedCourseId}
                onValueChange={(val) => setValue("selectedCourseId", val)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a course to load" />
                </SelectTrigger>
                <SelectContent>
                  {allCourses?.map((course) => (
                    <SelectItem key={course._id ?? ""} value={course._id ?? ""}>
                      {course.title} {"(" + course.type + ")"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Excel Actions */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <Button
                type="button"
                variant="secondary"
                onClick={downloadSampleExcel}
                className="w-full gap-2 sm:w-auto"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Download sample Excel
              </Button>

              <div className="w-full flex-1">
                <Label htmlFor="file-upload">Upload Excel</Label>
                <input
                  id="file-upload"
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleUploadExcel}
                  className="mt-1.5 block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-sm file:font-medium hover:file:bg-secondary/80"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {!dense ? <Separator className="opacity-60" /> : null}

      {/* Basic details */}
      <Card className={sectionCard}>
        <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
          <div className={cn("flex items-start gap-2", !dense && "gap-3")}>
            {!dense ? (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Palette className="h-5 w-5" />
              </div>
            ) : null}
            <div className="min-w-0">
              <CardTitle className={titleClass}>Basic details</CardTitle>
              <CardDescription className={descClass}>
                Title, brand colors, and hero image for this course block.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className={dense ? "px-4 pb-3" : undefined}>
          <div
            className={cn(
              "flex flex-col lg:flex-row lg:items-start",
              dense ? "gap-3" : "gap-6",
            )}
          >
            <div className="min-w-0 flex-1 space-y-2">
              <Label htmlFor="course-title">Course title</Label>
              <Input
                id="course-title"
                {...register("title")}
                placeholder="e.g. Full Stack Web Development"
                className={dense ? "h-9 text-sm" : undefined}
              />
            </div>

            <div className="space-y-2">
              <Label>Background color</Label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setValue("bgColor", e.target.value)}
                  className="h-11 w-14 cursor-pointer rounded-md border border-input bg-background p-1"
                  title="Pick a background color"
                />
                <Input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setValue("bgColor", e.target.value)}
                  placeholder="#ffffff"
                  className={cn(
                    "font-mono text-sm",
                    dense ? "h-9 w-24" : "w-28",
                  )}
                />
              </div>
            </div>

            <div className="space-y-2 lg:max-w-xs">
              <Label>Course image</Label>
              <input
                type="file"
                accept="image/*"
                className="block w-full cursor-pointer rounded-lg border border-dashed border-input bg-muted/30 px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-sm"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const url = await uploadFile(file);
                    setValue("imageURL", url);
                  }
                }}
              />
              {watch("imageURL") ? (
                <img
                  src={watch("imageURL")}
                  alt="Course preview"
                  className={cn(
                    "mt-2 rounded-lg border object-cover",
                    dense ? "h-16 w-16" : "h-24 w-24",
                  )}
                />
              ) : null}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Program hierarchy */}
      <Card className={sectionCard}>
        <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
          <div className={cn("flex items-start", !dense && "gap-3")}>
            {!dense ? (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300">
                <Library className="h-5 w-5" />
              </div>
            ) : null}
            <div className="min-w-0">
              <CardTitle className={titleClass}>Program &amp; type</CardTitle>
              <CardDescription className={descClass}>
                Pick program → subprogram → type. This maps to the correct
                program and type IDs on save.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className={dense ? "px-4 pb-3" : undefined}>
          <DynamicProgramCourse
            control={control}
            programs={programs}
            embedded
            dense={dense}
          />
        </CardContent>
      </Card>

      {/* Duration */}
      <Card className={sectionCard}>
        <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
          <CardTitle className={titleClass}>Duration</CardTitle>
          <CardDescription className={descClass}>
            Shown on the course overview (course, internship, total).
          </CardDescription>
        </CardHeader>
        <CardContent className={dense ? "px-4 pb-3" : undefined}>
          <div
            className={cn(
              "grid grid-cols-1 md:grid-cols-3",
              dense ? "gap-2" : "gap-4",
            )}
          >
            {(
              [
                ["course", "Course duration"],
                ["internship", "Internship"],
                ["total", "Total duration"],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="space-y-2">
                <Label className="capitalize">{label}</Label>
                <Input
                  {...register(`duration.${key}`)}
                  placeholder={label}
                  className={dense ? "h-9 text-sm" : undefined}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Overview */}
      <Card className={sectionCard}>
        <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
          <CardTitle className={titleClass}>Overview</CardTitle>
          <CardDescription className={descClass}>
            Main overview title and reorderable sections below.
          </CardDescription>
        </CardHeader>
        <CardContent
          className={cn(dense ? "space-y-2 px-4 pb-3" : "space-y-4")}
        >
          <div className="space-y-1.5">
            <Label
              htmlFor="overview-title"
              className={dense ? "text-xs" : undefined}
            >
              Overview section title
            </Label>
            <Input
              id="overview-title"
              {...register("overview.title")}
              placeholder="Overview title"
              className={dense ? "h-9 text-sm" : undefined}
            />
          </div>
          <SortableOverviewSections
            fields={overviewSections.fields}
            append={overviewSections.append}
            remove={overviewSections.remove}
            move={overviewSections.move}
            register={register}
            compact={dense}
          />
        </CardContent>
      </Card>

      {/* Benefits */}
      <Card className={sectionCard}>
        <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
          <CardTitle className={titleClass}>Benefits</CardTitle>
          <CardDescription className={descClass}>
            Icon image + label for each benefit row on the page.
          </CardDescription>
        </CardHeader>
        <CardContent
          className={cn(dense ? "space-y-2 px-4 pb-3" : "space-y-4")}
        >
          <div className="space-y-2">
            <Label htmlFor="benefits-title">Benefits block title</Label>
            <Input
              id="benefits-title"
              {...register("benefits.title")}
              placeholder="Benefits title"
              className={dense ? "h-9 text-sm" : undefined}
            />
          </div>
          {benefitsItems.fields.map((item, index) => (
            <Card
              key={item.id}
              className={cn(
                "border-border/60 bg-muted/15 shadow-none",
                dense ? "p-3" : "p-4",
              )}
            >
              <div className={dense ? "space-y-2" : "space-y-3"}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium text-muted-foreground">
                    Benefit {index + 1}
                  </span>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => benefitsItems.remove(index)}
                  >
                    Remove
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label>Icon image</Label>
                  <input
                    className="block w-full cursor-pointer rounded-lg border border-dashed border-input bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5"
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const url = await uploadFile(file);
                        setValue(`benefits.items.${index}.icon`, url);
                      }
                    }}
                  />
                  {watch(`benefits.items.${index}.icon`) ? (
                    <img
                      src={watch(`benefits.items.${index}.icon`)}
                      alt=""
                      className="h-12 w-12 rounded-md border object-cover"
                    />
                  ) : null}
                </div>
                <div className="space-y-2">
                  <Label>Label</Label>
                  <Input
                    {...register(`benefits.items.${index}.label` as const)}
                    placeholder="Benefit label"
                    className={dense ? "h-9 text-sm" : undefined}
                  />
                </div>
              </div>
            </Card>
          ))}
          <Button
            type="button"
            variant="secondary"
            size={dense ? "sm" : "default"}
            className={dense ? "h-8 text-xs" : undefined}
            onClick={() => benefitsItems.append({ icon: "", label: "" })}
          >
            Add benefit
          </Button>
        </CardContent>
      </Card>

      {/* Tools */}
      <Card className={sectionCard}>
        <CardHeader className={dense ? "px-4 pb-2 pt-2" : undefined}>
          <CardTitle className={titleClass}>Tools &amp; technologies</CardTitle>
          <CardDescription className={descClass}>
            Add each tool and select its image from your Media Assets library.
          </CardDescription>
        </CardHeader>

        <CardContent
          className={cn(dense ? "space-y-2 px-4 pb-3" : "space-y-4")}
        >
          <div className="space-y-2">
            <Label htmlFor="tools-title">Tools block title</Label>
            <Input
              id="tools-title"
              {...register("toolsAndTechnologies.title")}
              placeholder="Tools title"
              className={dense ? "h-9 text-sm" : undefined}
            />
          </div>

          {toolsItems.fields.map((item, index) => {
            const mediaValue =
              watch(`toolsAndTechnologies.items.${index}.media`) || "";

            // Course schema stores the media URL.
            // AssetSelector works with the MediaAsset _id.
            // Resolve the existing URL back to its asset id for edit mode.
            const selectedAsset = mediaAssets.find(
              (asset: any) =>
                String(asset?._id) === String(mediaValue) ||
                String(asset?.fileUrl || "") === String(mediaValue),
            );

            const selectedAssetId = selectedAsset?._id
              ? String(selectedAsset._id)
              : "";

            return (
              <Card
                key={item.id}
                className={cn(
                  "border-border/60 bg-muted/15 shadow-none",
                  dense ? "p-3" : "p-4",
                )}
              >
                <div className={dense ? "space-y-2" : "space-y-3"}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-muted-foreground">
                      Tool {index + 1}
                    </span>

                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => toolsItems.remove(index)}
                    >
                      Remove
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label>Name</Label>
                    <Input
                      {...register(
                        `toolsAndTechnologies.items.${index}.name` as const,
                      )}
                      placeholder="e.g. React, Python, Docker"
                      className={dense ? "h-9 text-sm" : undefined}
                    />
                  </div>

                  <div className="space-y-3">
                    <div>
                      <Label>Media Asset</Label>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Select the image/GIF already saved in your Media Assets.
                      </p>
                    </div>

                    <AssetSelector
                      value={selectedAssetId}
                      onChange={(assetId) => {
                        const asset = mediaAssets.find(
                          (candidate: any) =>
                            String(candidate?._id) === String(assetId),
                        );

                        if (!asset) {
                          toast.error("Selected media asset not found.");
                          return;
                        }

                        if (!asset.fileUrl) {
                          toast.error(
                            "Selected media asset does not have a file URL.",
                          );
                          return;
                        }

                        setValue(
                          `toolsAndTechnologies.items.${index}.media`,
                          asset.fileUrl,
                          {
                            shouldDirty: true,
                            shouldValidate: true,
                          },
                        );
                      }}
                    />

                    {mediaValue ? (
                      <div className="flex items-center gap-3 rounded-xl border bg-background p-3">
                        <img
                          src={mediaValue}
                          alt={selectedAsset?.name || "Selected media"}
                          className="h-16 w-16 rounded-lg border bg-muted object-contain p-1"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium">
                            {selectedAsset?.name || "Selected media"}
                          </p>
                          <p className="mt-1 truncate text-xs text-muted-foreground">
                            {mediaValue}
                          </p>
                        </div>

                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setValue(
                              `toolsAndTechnologies.items.${index}.media`,
                              "",
                              {
                                shouldDirty: true,
                                shouldValidate: true,
                              },
                            )
                          }
                        >
                          Clear
                        </Button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </Card>
            );
          })}

          <Button
            type="button"
            variant="secondary"
            size={dense ? "sm" : "default"}
            className={dense ? "h-8 text-xs" : undefined}
            onClick={() => toolsItems.append({ name: "", media: "" })}
          >
            Add tool
          </Button>
        </CardContent>
      </Card>

      <div
        className={cn(
          "sticky bottom-0 z-10 -mx-1 mt-3 flex flex-col gap-2 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:flex-row sm:justify-end",
          dense ? "py-2" : "py-4 gap-3",
        )}
      >
        <Button
          variant="outline"
          type="button"
          size={dense ? "sm" : "default"}
          asChild
        >
          <Link href="/admin/course-over-view/ui">Cancel</Link>
        </Button>
        <Button
          type="submit"
          disabled={submitting}
          size={dense ? "sm" : "default"}
          className={cn("gap-2", dense ? "min-w-[8rem]" : "min-w-[10rem]")}
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving…
            </>
          ) : effectiveMode === "edit" ? (
            "Save changes"
          ) : (
            "Create course"
          )}
        </Button>
      </div>
    </form>
  );
}
