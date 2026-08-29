// CourseForm.tsx
"use client";

import React, { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { toast } from "sonner";
import { fetchPrograms } from "@/app/admin/programs/components/actions";
import DynamicProgramCourse from "./DynamicProgramCourse";
import { CourseDetails } from "@/types/CourseDetails";
import MultiSelectMaster from "./MultiSelectMaster";
import ImportSectionsModal from "@/app/admin/course-details/ImportSectionsModal";
import { DndContext, closestCenter, DragEndEvent } from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import SortableCourseCard from "../CourseDetailsV2/SortableCourseCard";
import InlineCreateMaster from "../CourseDetailsV2/ImpComponents/InlineCreateMaster";
type OverviewSection = { description: string };
type ProjectItem = { icon?: string; label?: string };

type CourseItem = {
  title: string;
  imageURL?: string;
  mainHeading?: string;
  colorCode?: string;

  technologies?: string[];
  tools?: string[];
  skills?: string[];
  careerOutcomes?: string[];
  highlights?: string[];
  projects?: string[];
  topics?: any[];

  overview: {
    title?: string;
    sections: OverviewSection[];
  };
  projectsAndCases: {
    title?: string;
    items: ProjectItem[];
  };
};

export type CourseDetailsDoc = {
  _id?: string;
  program?: string;
  subprogram?: string;
  type?: string;
  typeId?: string;
  imageBanner?: string;
  shorttermprogram?: string;
  courses?: CourseItem[];
};

interface Props {
  initialData?: Partial<CourseDetailsDoc>;
  onSuccess?: () => void;
}

export default function CourseForm({ initialData, onSuccess }: Props) {
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [programs, setPrograms] = useState<any[]>([]);
  const [allCourses, setAllCourses] = useState<CourseDetails[]>([]);
  const [bulkImportText, setBulkImportText] = useState<Record<number, string>>(
    {},
  );
  const [openCourse, setOpenCourse] = useState<number | null>(0);
  const [masters, setMasters] = useState({
    technologies: [],
    tools: [],
    skills: [],
    careers: [],
    highlights: [],
    projects: [],
    topics: [],
  });
  const [showBulkImport, setShowBulkImport] = useState<Record<number, boolean>>(
    {},
  );
  const { control, register, handleSubmit, setValue, getValues, watch, reset } =
    useForm<CourseDetailsDoc>({
      defaultValues: {
        program: initialData?.program ?? "",
        subprogram: initialData?.subprogram ?? "",
        type: initialData?.type ?? "",
        typeId: initialData?.typeId ?? "",
        shorttermprogram: initialData?.shorttermprogram ?? "",
        imageBanner: initialData?.imageBanner ?? "",
        courses:
          initialData?.courses && initialData.courses.length > 0
            ? initialData.courses
            : [
                {
                  title: "",
                  imageURL: "",
                  mainHeading: "",
                  colorCode: "#ffffff",
                  overview: { title: "", sections: [{ description: "" }] },
                  projectsAndCases: {
                    title: "",
                    items: [{ icon: "", label: "" }],
                  },
                },
              ],
      },
    });
  useEffect(() => {
    fetchPrograms().then(setPrograms);

    axios
      .get("/api/coursedetails")
      .then((res) => setAllCourses(res.data))
      .catch(() => toast.error("Failed to load courses"));
  }, []);
  // top-level courses field array
  const {
    fields: courseFields,
    append: appendCourse,
    remove: removeCourse,
    replace,
    move,
  } = useFieldArray({
    control,
    name: "courses",
  });

  // watch full courses array for nested helpers
  const courses = watch("courses") || [];

  useEffect(() => {
    // if initialData changes, reset form
    if (initialData) {
      reset({
        program: initialData.program ?? "",
        subprogram: initialData.subprogram ?? "",
        type: initialData.type ?? "",
        typeId: initialData.typeId ?? "",
        imageBanner: initialData?.imageBanner ?? "",
        courses:
          initialData.courses && initialData.courses.length > 0
            ? initialData.courses
            : [
                {
                  title: "",
                  imageURL: "",
                  mainHeading: "",
                  colorCode: "#ffffff",
                  overview: { title: "", sections: [{ description: "" }] },
                  projectsAndCases: {
                    title: "",
                    items: [{ icon: "", label: "" }],
                  },
                },
              ],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData]);

  // ------ Helpers for nested arrays (sections & project items) ------
  const addSection = (courseIndex: number) => {
    const current = getValues("courses") || [];
    const next = [...current];
    if (!next[courseIndex].overview)
      next[courseIndex].overview = { title: "", sections: [] };
    next[courseIndex].overview.sections =
      next[courseIndex].overview.sections || [];
    next[courseIndex].overview.sections.push({ description: "" });
    setValue("courses", next);
  };

  const updateCourseField = (
    courseIndex: number,
    field: string,
    value: any,
  ) => {
    const current = getValues("courses") || [];
    const next = [...current];

    next[courseIndex] = {
      ...next[courseIndex],
      [field]: value,
    };

    setValue("courses", next);
  };

  const removeSection = (courseIndex: number, sectionIndex: number) => {
    const current = getValues("courses") || [];
    const next = [...current];
    next[courseIndex].overview.sections =
      next[courseIndex].overview.sections || [];
    next[courseIndex].overview.sections.splice(sectionIndex, 1);
    // ensure at least one section (optional, you can change)
    if (next[courseIndex].overview.sections.length === 0)
      next[courseIndex].overview.sections = [{ description: "" }];
    setValue("courses", next);
  };

  const addProjectItem = (courseIndex: number) => {
    const current = getValues("courses") || [];
    const next = [...current];
    if (!next[courseIndex].projectsAndCases)
      next[courseIndex].projectsAndCases = { title: "", items: [] };
    next[courseIndex].projectsAndCases.items =
      next[courseIndex].projectsAndCases.items || [];
    next[courseIndex].projectsAndCases.items.push({ icon: "", label: "" });
    setValue("courses", next);
  };

  const removeProjectItem = (courseIndex: number, itemIndex: number) => {
    const current = getValues("courses") || [];
    const next = [...current];
    next[courseIndex].projectsAndCases.items =
      next[courseIndex].projectsAndCases.items || [];
    next[courseIndex].projectsAndCases.items.splice(itemIndex, 1);
    if (next[courseIndex].projectsAndCases.items.length === 0)
      next[courseIndex].projectsAndCases.items = [{ icon: "", label: "" }];
    setValue("courses", next);
  };

  // upload file helper (POST /api/upload) - adapt to your upload API
  async function uploadFile(file: File) {
    if (!file) return "";
    setLoadingUpload(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      return data.secure_url as string;
    } finally {
      setLoadingUpload(false);
    }
  }

  // handle image upload for a particular course index
  const handleCourseImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    courseIndex: number,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadFile(file);
      const current = getValues("courses") || [];
      const next = [...current];
      next[courseIndex].imageURL = url;
      setValue("courses", next);
      toast.success("Image uploaded");
    } catch (err) {
      toast.error("Upload failed");
    }
  };

  // handle icon upload for a specific project item
  const handleProjectIconUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    courseIndex: number,
    itemIndex: number,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadFile(file);
      const current = getValues("courses") || [];
      const next = [...current];
      next[courseIndex].projectsAndCases.items[itemIndex].icon = url;
      setValue("courses", next);
      toast.success("Icon uploaded");
    } catch {
      toast.error("Upload failed");
    }
  };

  // Submit (create or update)
  const onSubmit = async (payload: CourseDetailsDoc) => {
    try {
      setSubmitLoading(true);

      // If initialData has _id -> update (PATCH) else create (POST)
      if (initialData?._id) {
       console.log("SUBMIT PAYLOAD", payload);
        await axios.patch(`/api/coursedetails/${initialData._id}`, payload);
        toast.success("Updated successfully");
      } else {
          console.log("SUBMIT PAYLOAD", payload);
        await axios.post(`/api/coursedetails`, payload);
        toast.success("Created successfully");
      }

      onSuccess?.();
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "Something went wrong");
    } finally {
      setSubmitLoading(false);
    }
  };
  const handleCopyType = (docId: string) => {
    if (!docId) return;

    const document = allCourses.find((d) => d._id === docId);
    if (!document) {
      toast.error("Type not found");
      return;
    }

    // Deep copy
    const copied = JSON.parse(JSON.stringify(document));

    // Fill main fields
    setValue("program", copied.program || "");
    setValue("subprogram", copied.subprogram || "");
    setValue("type", copied.type || "");
    setValue("typeId", copied.typeId || "");
    const importedCourses = (copied.courses || []).map((course: any) => {
      const matchingTopics = masters.topics
        .filter((topic: any) =>
          topic.technologyIds?.some((tech: any) =>
            (course.technologies || []).includes(String(tech._id || tech)),
          ),
        )
        .map((topic: any) => topic._id);

      return {
        ...course,
        topics: matchingTopics,
      };
    });

    replace(importedCourses);
    // Fill entire courses array
    // replace(copied.courses || []);

    toast.success("Course type autofilled successfully!");
    // setTimeout(() => {
    //   const currentCourses = getValues("courses") || [];

    //   const updatedCourses = currentCourses.map((course: any) => {
    //     const matchingTopics = masters.topics
    //       .filter((topic: any) =>
    //         topic.technologyIds?.some((tech: any) =>
    //           (course.technologies || []).includes(String(tech._id || tech)),
    //         ),
    //       )
    //       .map((topic: any) => topic._id);

    //     return {
    //       ...course,
    //       topics: course.topics?.length > 0 ? course.topics : matchingTopics,
    //     };
    //   });

    //   setValue("courses", updatedCourses);
    // }, 0);
  };

  const parseBulkTopics = (text: string) => {
    return text
      .split("\n")
      .map((line) =>
        line
          .replace(/^[-•*]\s*/, "") // remove bullets
          .trim(),
      )
      .filter(Boolean);
  };

  const importTopics = (courseIndex: number) => {
    const text = bulkImportText[courseIndex] || "";

    const importedTopics = parseBulkTopics(text);

    if (!importedTopics.length) {
      toast.error("No valid topics found");
      return;
    }

    const current = getValues("courses") || [];
    const next = [...current];

    // const existingSections = next[courseIndex]?.overview?.sections || [];
    const existingSections = (
      next[courseIndex]?.overview?.sections || []
    ).filter((s) => s.description.trim() !== "");
    const existingDescriptions = new Set(
      existingSections.map((s) => s.description.trim().toLowerCase()),
    );

    const newSections = importedTopics
      .filter((topic) => !existingDescriptions.has(topic.trim().toLowerCase()))
      .map((topic) => ({
        description: topic,
      }));

    next[courseIndex].overview.sections = [...existingSections, ...newSections];

    setValue("courses", next);

    // toast.success(`${newSections.length} topics imported`);
    const duplicatesSkipped = importedTopics.length - newSections.length;

    toast.success(
      `Imported: ${newSections.length}, Duplicates Skipped: ${duplicatesSkipped}`,
    );

    // setBulkImportText((prev) => ({
    //   ...prev,
    //   [courseIndex]: "",
    // }));
    setShowBulkImport((prev) => ({
      ...prev,
      [courseIndex]: false,
    }));
  };
  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = await uploadFile(file);

    setValue("imageBanner", url);

    toast.success("Banner uploaded");
  };
  useEffect(() => {
    loadMasters();
  }, []);

  useEffect(() => {
    const currentCourses = getValues("courses") || [];

    const updatedCourses = currentCourses.map((course: any) => {
      const matchingTopics = masters.topics
        .filter((topic: any) =>
          topic.technologyIds?.some((tech: any) =>
            (course.technologies || []).includes(String(tech._id || tech)),
          ),
        )
        .map((topic: any) => topic._id);

      return {
        ...course,
        topics: course.topics?.length > 0 ? course.topics : matchingTopics,
      };
    });

    setValue("courses", updatedCourses);
  }, [masters.topics]);
  const loadMasters = async () => {
    try {
      const res = await axios.get("/api/course-masters");

      setMasters(res.data);
    } catch (error) {
      console.error(error);
    }
  };
  const [importSections, setImportSections] = useState({
    technologies: true,
    topics: true,
    tools: true,

    skills: false,
    projects: false,
    highlights: false,
    careerOutcomes: false,
  });

  const [showImportModal, setShowImportModal] = useState(false);

  const [importCourseIndex, setImportCourseIndex] = useState<number | null>(
    null,
  );
  console.log("MASTERS", masters);
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = courseFields.findIndex((item) => item.id === active.id);

    const newIndex = courseFields.findIndex((item) => item.id === over.id);

    move(oldIndex, newIndex);
  };
   console.log(handleSubmit)

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 max-w-6xl mx-auto p-4"
    >
      {/* Top-level meta */}
      <Card>
        <CardHeader>
          <CardTitle>Copy From Existing Type</CardTitle>
        </CardHeader>

        <CardContent>
          <select
            className="border p-2 rounded w-full"
            onChange={(e) => handleCopyType(e.target.value)}
          >
            <option value="">-- Select Type --</option>

            {allCourses.map((doc) => (
              <option key={doc._id} value={doc._id}>
                {doc.type}
              </option>
            ))}
          </select>
        </CardContent>

        <CardHeader>
          <CardTitle>Programs</CardTitle>
        </CardHeader>
        <CardContent>
          <DynamicProgramCourse control={control} programs={programs} />
        </CardContent>
      </Card>
      {/* <Label>Banner Image</Label> */}
      <Label>Banner Image</Label>

      <input type="file" accept="image/*" onChange={handleBannerUpload} />

      {watch("imageBanner") && (
        <img src={watch("imageBanner")} className="h-24 rounded mt-2" />
      )}
      {/* Courses array */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Courses</h2>
          <div className="flex gap-2">
            <Button
              type="button"
              onClick={() => {
                appendCourse({
                  title: "",
                  imageURL: "",
                  mainHeading: "",
                  colorCode: "#ffffff",
                  overview: { title: "", sections: [{ description: "" }] },
                  projectsAndCases: {
                    title: "",
                    items: [{ icon: "", label: "" }],
                  },
                  technologies: [],
                  tools: [],
                  skills: [],
                  careerOutcomes: [],
                  highlights: [],
                  projects: [],
                  topics: [],
                });
                setOpenCourse(courseFields.length);
              }}
            >
              Add Course
            </Button>
          </div>
        </div>
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={courseFields.map((f) => f.id)}
            strategy={verticalListSortingStrategy}
          >
            {courseFields.map((courseField, cIdx) => {
              const course = courses[cIdx] || ({} as CourseItem);
              // const filteredTopics = masters.topics.filter((topic: any) =>
              //   topic.technologyIds?.some((techId: any) =>
              //     (course.technologies || []).includes(String(techId)),
              //   ),
              // );
              const filteredTopics = masters.topics.filter((topic: any) =>
                topic.technologyIds?.some((tech: any) =>
                  (course.technologies || []).includes(
                    String(tech._id || tech),
                  ),
                ),
              );
              console.log(filteredTopics);

              return (
                <SortableCourseCard key={courseField.id} id={courseField.id}>
                  {({ attributes, listeners }) => (
                    <Card>
                      <CardHeader
                        className="flex items-center  justify-between cursor-pointer"
                        onClick={() =>
                          setOpenCourse(openCourse === cIdx ? null : cIdx)
                        }
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <div
                              {...attributes}
                              {...listeners}
                              className="cursor-grab active:cursor-grabbing select-none text-lg"
                              onClick={(e) => e.stopPropagation()}
                            >
                              ☰
                            </div>

                            <span>{openCourse === cIdx ? "▼" : "▶"}</span>
                            <CardTitle className="text-lg">
                              {/* Course #{cIdx + 1} */}
                              {course.title || `Course #${cIdx + 1}`}
                            </CardTitle>
                            <div className="text-sm text-neutral-500">
                              {course.title || "Untitled"}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              setImportCourseIndex(cIdx);
                              setShowImportModal(true);
                            }}
                          >
                            📥 Import Sections
                          </Button>
                          <Button
                            type="button"
                            variant="destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeCourse(cIdx);
                            }}
                          >
                            Remove
                          </Button>
                        </div>
                      </CardHeader>
                      {openCourse === cIdx && (
                        <CardContent className="space-y-3">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <Label>Title</Label>
                              <Input
                                {...register(`courses.${cIdx}.title` as const)}
                                placeholder="Course title"
                              />
                            </div>

                            <div>
                              <Label>Main Heading</Label>
                              <Input
                                {...register(
                                  `courses.${cIdx}.mainHeading` as const,
                                )}
                                placeholder="Main heading"
                              />
                            </div>

                            <div>
                              <Label>Color</Label>
                              <Input
                                {...register(
                                  `courses.${cIdx}.colorCode` as const,
                                )}
                                type="color"
                              />
                            </div>

                            <div>
                              <Label>Image</Label>
                              <div className="flex gap-2 items-center">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) =>
                                    handleCourseImageUpload(e, cIdx)
                                  }
                                  className="border p-1 rounded"
                                />
                                {course?.imageURL ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={course.imageURL}
                                    alt="preview"
                                    className="h-14 w-14 object-cover rounded"
                                  />
                                ) : (
                                  <div className="h-14 w-14 bg-gray-100 rounded flex items-center justify-center text-xs text-neutral-500">
                                    No image
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Overview */}
                          {/* <div>
                  <h4 className="font-semibold">Overview</h4> */}
                          {/* <div className="mt-2">
                    <Label>Overview Title</Label>
                    <Input {...register(`courses.${cIdx}.overview.title` as const)} placeholder="Overview title" />
                  </div> */}

                          {/* <div className="mt-3 space-y-2">
                    <Label>Sections</Label>
                    {(course?.overview?.sections || []).map((s, sIdx) => (
                      <div key={sIdx} className="flex gap-2 items-start">
                        <Textarea
                          {...register(
                            `courses.${cIdx}.overview.sections.${sIdx}.description` as const,
                          )}
                          placeholder="Section description"
                        />
                        <div className="flex flex-col gap-2">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => removeSection(cIdx, sIdx)}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    ))}

                    <Button type="button" onClick={() => addSection(cIdx)}>
                      Add Section
                    </Button> */}
                          {/* <div className="mt-6 border rounded-lg p-4 bg-gray-50">
                      <Label className="font-semibold">
                        Bulk Import Topics
                      </Label>

                      <Textarea
                        value={bulkImportText[cIdx] || ""}
                        onChange={(e) =>
                          setBulkImportText((prev) => ({
                            ...prev,
                            [cIdx]: e.target.value,
                          }))
                        }
                        placeholder={`HTML\nCSS\nJavaScript\nReact`}
                        className="mt-2"
                        rows={8}
                      />

                      <div className="mt-3 flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          Topics Found:{" "}
                          {parseBulkTopics(bulkImportText[cIdx] || "").length}
                        </span>

                        <Button
                          type="button"
                          onClick={() => importTopics(cIdx)}
                        >
                          Import Topics
                        </Button>
                      </div>
                    </div> */}
                          {/* <div className="mt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          setShowBulkImport((prev) => ({
                            ...prev,
                            [cIdx]: !prev[cIdx],
                          }))
                        }
                      >
                        {showBulkImport[cIdx]
                          ? "Hide Bulk Import"
                          : "Bulk Import Topics"}
                      </Button>

                      {showBulkImport[cIdx] && (
                        <div className="mt-4 border rounded-lg p-4 bg-gray-50">
                          <Label className="font-semibold">
                            Bulk Import Topics
                          </Label>

                          <Textarea
                            value={bulkImportText[cIdx] || ""}
                            onChange={(e) =>
                              setBulkImportText((prev) => ({
                                ...prev,
                                [cIdx]: e.target.value,
                              }))
                            }
                            placeholder={`HTML\nCSS\nJavaScript\nReact`}
                            className="mt-2"
                            rows={8}
                          />

                          <div className="mt-3 flex justify-between items-center">
                            <span className="text-sm text-gray-500">
                              Topics Found:{" "}
                              {
                                parseBulkTopics(bulkImportText[cIdx] || "")
                                  .length
                              }
                            </span>

                            <Button
                              type="button"
                              onClick={() => importTopics(cIdx)}
                            >
                              Import Topics
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div> */}

                          {/* <MultiSelectMaster
                  label="Technologies"
                  options={masters.technologies}
                  value={course.technologies || []}
                  onChange={(value) => {
                    const current = getValues("courses") || [];
                    const next = [...current];

                    next[cIdx] = {
                      ...next[cIdx],
                      technologies: value,
                    };

                    setValue("courses", next);
                  }}
                /> */}
                          <Card>
                            <CardHeader>
                              <CardTitle>📚 Learning Content</CardTitle>
                            </CardHeader>

                            <CardContent>
                              <MultiSelectMaster
                                label="Technologies"
                                options={masters.technologies}
                                value={course.technologies || []}
                                createUrl="/admin/masters/technologies"
                                onRefresh={loadMasters}
                                // onChange={(value) => {
                                //   updateCourseField(
                                //     cIdx,
                                //     "technologies",
                                //     value,
                                //   );

                                //   updateCourseField(cIdx, "topics", []);
                                // }}
                                onChange={(techIds) => {
                                  updateCourseField(
                                    cIdx,
                                    "technologies",
                                    techIds,
                                  );

                                  const matchingTopics = masters.topics
                                    .filter((topic: any) =>
                                      topic.technologyIds?.some((tech: any) =>
                                        techIds.includes(
                                          String(tech._id || tech),
                                        ),
                                      ),
                                    )
                                    .map((topic: any) => topic._id);

                                  updateCourseField(
                                    cIdx,
                                    "topics",
                                    matchingTopics,
                                  );
                                }}
                              />
                              <InlineCreateMaster
                                masterType="technologies"
                                label="Technology"
                                // endpoint="/api/masters/technology"
                                onCreated={async (newTech) => {
                                  await loadMasters();

                                  updateCourseField(cIdx, "technologies", [
                                    ...(course.technologies || []),
                                    newTech._id,
                                  ]);
                                }}
                              />

                              {(course.technologies || []).length > 0 ? (
                                <MultiSelectMaster
                                  label="Topics"
                                  options={filteredTopics}
                                  createUrl="/admin/masters/topics"
                                  onRefresh={loadMasters}
                                  value={course.topics || []}
                                  onChange={(value) =>
                                    updateCourseField(cIdx, "topics", value)
                                  }
                                />
                              ) : (
                                <div className="border border-dashed rounded-xl p-4 text-sm text-gray-500">
                                  Select technologies first to view topics
                                </div>
                              )}
                            </CardContent>
                          </Card>
                          <Card>
                            <CardHeader>
                              <CardTitle>🛠 Tools & Careers </CardTitle>
                            </CardHeader>

                            <CardContent>
                              <MultiSelectMaster
                                label="Tools"
                                options={masters.tools}
                                createUrl="/admin/masters/tools"
                                onRefresh={loadMasters}
                                value={course.tools || []}
                                onChange={(value) =>
                                  updateCourseField(cIdx, "tools", value)
                                }
                              />
                              <InlineCreateMaster
                                masterType="tools"
                                label="Tool"
                                onCreated={async (newTool) => {
                                  await loadMasters();

                                  updateCourseField(cIdx, "tools", [
                                    ...(course.tools || []),
                                    newTool._id,
                                  ]);
                                }}
                              />

                              {/* <MultiSelectMaster
                  label="Skills"
                  options={masters.skills}
                  value={course.skills || []}
                  createUrl="/admin/masters/skills"
                  onRefresh={loadMasters}
                  onChange={(value) => updateCourseField(cIdx, "skills", value)}
                /> */}

                              <MultiSelectMaster
                                label="Career Outcomes"
                                options={masters.careers}
                                value={course.careerOutcomes || []}
                                createUrl="/admin/masters/careers"
                                onRefresh={loadMasters}
                                onChange={(value) =>
                                  updateCourseField(
                                    cIdx,
                                    "careerOutcomes",
                                    value,
                                  )
                                }
                              />
                              <InlineCreateMaster
                                masterType="careers"
                                label="Career"
                                onCreated={async (newCareer) => {
                                  await loadMasters();

                                  updateCourseField(cIdx, "careerOutcomes", [
                                    ...(course.careerOutcomes || []),
                                    newCareer._id,
                                  ]);
                                }}
                              />
                            </CardContent>
                          </Card>
                          <Card>
                            <CardHeader>
                              <CardTitle>💼 Highlights & Projects</CardTitle>
                            </CardHeader>

                            <CardContent>
                              <MultiSelectMaster
                                label="Highlights"
                                options={masters.highlights}
                                value={course.highlights || []}
                                createUrl="/admin/masters/highlights"
                                onRefresh={loadMasters}
                                onChange={(value) =>
                                  updateCourseField(cIdx, "highlights", value)
                                }
                              />
                              <InlineCreateMaster
                                masterType="highlights"
                                label="Highlight"
                                onCreated={async (newHighlight) => {
                                  await loadMasters();

                                  updateCourseField(cIdx, "highlights", [
                                    ...(course.highlights || []),
                                    newHighlight._id,
                                  ]);
                                }}
                              />

                              <MultiSelectMaster
                                label="Projects"
                                options={masters.projects}
                                value={course.projects || []}
                                createUrl="/admin/masters/projects"
                                onRefresh={loadMasters}
                                onChange={(value) =>
                                  updateCourseField(cIdx, "projects", value)
                                }
                              />
                              <InlineCreateMaster
                                masterType="projects"
                                label="Project"
                                onCreated={async (newProject) => {
                                  await loadMasters();

                                  updateCourseField(cIdx, "projects", [
                                    ...(course.projects || []),
                                    newProject._id,
                                  ]);
                                }}
                              />
                            </CardContent>
                          </Card>
                          {/* Projects & Cases */}
                          {/* <div>
                  <h4 className="font-semibold">Projects & Cases</h4>
                  <div className="mt-2">
                    <Label>Projects Title</Label>
                    <Input
                      {...register(
                        `courses.${cIdx}.projectsAndCases.title` as const,
                      )}
                      placeholder="Projects title"
                    />
                  </div>

                  <div className="mt-3 space-y-2">
                    {(course?.projectsAndCases?.items || []).map(
                      (it, itIdx) => (
                        <div key={itIdx} className="flex gap-2 items-center">
                          <div className="flex-1">
                            <Label>Label</Label>
                            <Input
                              {...register(
                                `courses.${cIdx}.projectsAndCases.items.${itIdx}.label` as const,
                              )}
                              placeholder="Label"
                            />
                          </div>

                          <div>
                            <Label>Icon</Label>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleProjectIconUpload(e, cIdx, itIdx)
                              }
                              className="border p-1 rounded"
                            />
                          </div>

                          <div>
                            {course?.projectsAndCases?.items?.[itIdx]?.icon ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={course.projectsAndCases.items[itIdx].icon}
                                alt="icon"
                                className="h-10 w-10 object-cover rounded"
                              />
                            ) : (
                              <div className="h-10 w-10 bg-gray-100 rounded flex items-center justify-center text-xs text-neutral-500">
                                No icon
                              </div>
                            )}
                          </div>

                          <div className="flex flex-col gap-2">
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => removeProjectItem(cIdx, itIdx)}
                            >
                              Remove
                            </Button>
                          </div>
                        </div>
                      ),
                    )}

                    <Button type="button" onClick={() => addProjectItem(cIdx)}>
                      Add Project Item
                    </Button>
                  </div>
                </div> */}
                        </CardContent>
                      )}
                    </Card>
                  )}
                </SortableCourseCard>
              );
            })}
          </SortableContext>
        </DndContext>
      </div>

      <div className="text-right">
        <Button type="submit" disabled={submitLoading}>
          {submitLoading
            ? "Please wait..."
            : initialData
              ? "Update Course Document"
              : "Create Course Document"}
        </Button>
      </div>
      <ImportSectionsModal
        open={showImportModal}
        onClose={() => setShowImportModal(false)}
        allCourseDetails={allCourses}
        targetCourseIndex={importCourseIndex}
        courses={courses}
        setValue={setValue}
        allTopics={masters.topics}
      />
    </form>
  );
}
