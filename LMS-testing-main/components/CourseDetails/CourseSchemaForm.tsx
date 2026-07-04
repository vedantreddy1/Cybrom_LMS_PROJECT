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
type OverviewSection = { description: string };
type ProjectItem = { icon?: string; label?: string };

type CourseItem = {
  title: string;
  imageURL?: string;
  mainHeading?: string;
  colorCode?: string;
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
  const { control, register, handleSubmit, setValue, getValues, watch, reset } =
    useForm<CourseDetailsDoc>({
      defaultValues: {
        program: initialData?.program ?? "",
        subprogram: initialData?.subprogram ?? "",
        type: initialData?.type ?? "",
        typeId: initialData?.typeId ?? "",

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
        await axios.patch(`/api/coursedetails/${initialData._id}`, payload);
        toast.success("Updated successfully");
      } else {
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

    // Fill entire courses array
    replace(copied.courses || []);

    toast.success("Course type autofilled successfully!");
  };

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

      {/* Courses array */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Courses</h2>
          <div className="flex gap-2">
            <Button
              type="button"
              onClick={() =>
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
                })
              }
            >
              Add Course
            </Button>
          </div>
        </div>

        {courseFields.map((courseField, cIdx) => {
          const course = courses[cIdx] || ({} as CourseItem);
          return (
            <Card key={courseField.id}>
              <CardHeader className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Course #{cIdx + 1}</CardTitle>
                  <div className="text-sm text-neutral-500">
                    {course.title || "Untitled"}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => removeCourse(cIdx)}
                  >
                    Remove
                  </Button>
                </div>
              </CardHeader>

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
                      {...register(`courses.${cIdx}.mainHeading` as const)}
                      placeholder="Main heading"
                    />
                  </div>

                  <div>
                    <Label>Color</Label>
                    <Input
                      {...register(`courses.${cIdx}.colorCode` as const)}
                      type="color"
                    />
                  </div>

                  <div>
                    <Label>Image</Label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleCourseImageUpload(e, cIdx)}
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
                <div>
                  <h4 className="font-semibold">Overview</h4>
                  {/* <div className="mt-2">
                    <Label>Overview Title</Label>
                    <Input {...register(`courses.${cIdx}.overview.title` as const)} placeholder="Overview title" />
                  </div> */}

                  <div className="mt-3 space-y-2">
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
                    </Button>
                  </div>
                </div>

                {/* Projects & Cases */}
                <div>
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
                </div>
              </CardContent>
            </Card>
          );
        })}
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
    </form>
  );
}
