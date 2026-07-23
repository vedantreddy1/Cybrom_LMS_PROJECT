// components/admin/courseDetails/ImportSectionsModal.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { toast } from "sonner";

interface ImportSectionsModalProps {
  open: boolean;
  onClose: () => void;

  allCourseDetails: any;
  targetCourseIndex: number | null;

  courses: any[];
  setValue: any;
  allTopics:any[]
}

export default function ImportSectionsModal({
  open,
  onClose,

  allCourseDetails,
  targetCourseIndex,
  courses,
  setValue,
  allTopics
}: ImportSectionsModalProps) {
  const [sourceCourseId, setSourceCourseId] = useState("");
  const [sourceCourseIndex, setSourceCourseIndex] = useState<number | null>(
    null,
  );

  const [mode, setMode] = useState<"merge" | "replace">("merge");

  const [sections, setSections] = useState({
    technologies: true,
    topics: true,
    tools: true,
    careerOutcomes: false,
    highlights: false,
    projects: false,
  });
  if (!open) return null;

  // Save from duplication
  // const mergeUnique = (a: any[] = [], b: any[] = []) =>
  //   Array.from(new Set([...a, ...b]));
const mergeUnique = (a: any[] = [], b: any[] = []) => {
  const map = new Map();

  [...a, ...b].forEach((item) => {
    const id = typeof item === "string" ? item : item?._id?.toString();

    if (id) {
      map.set(id, item);
    }
  });

  return Array.from(map.values());
};
  const handleImport = () => {
    if (!selectedCourse) return;
    if (targetCourseIndex === null) return;

    // const sourceModule = selectedCourse.courses?.[0];
    const sourceModule = selectedCourse;
    const updatedCourses = [...courses];

    const targetModule = {
      ...updatedCourses[targetCourseIndex],
    };
    if (!sourceCourseId) {
      toast.error("Please select a source document");
      return;
    }

    if (sourceCourseIndex === null) {
      toast.error("Please select a source course");
      return;
    }

    if (!selectedCourse) {
      toast.error("Selected course not found");
      return;
    }

    if (targetCourseIndex === null) {
      toast.error("Target course not found");
      return;
    }
    // Technologies
    if (sections.technologies) {
      targetModule.technologies =
        mode === "replace"
          ? sourceModule.technologies || []
          : Array.from(
              new Set([
                ...(targetModule.technologies || []),
                ...(sourceModule.technologies || []),
              ]),
            );
    }
    // Auto-generate topics from imported technologies

    if (sections.technologies && allTopics?.length) {
      // const techIds = (targetModule.technologies || []).map((t: any) =>
      //   String(t._id || t),
      // );
const techIds = (targetModule.technologies || [])
  .filter(Boolean)
  .map((t: any) => String(t?._id || t));
      const autoTopics = allTopics
        .filter((topic: any) =>
          topic.technologyIds?.some((tech: any) =>
            techIds.includes(String(tech._id || tech)),
          ),
        )
        .map((topic: any) => topic._id);

      targetModule.topics = autoTopics;
    }
    // Topics
    // if (sections.topics) {
    //   targetModule.topics =
    //     mode === "replace"
    //       ? sourceModule.topics || []
    //       : Array.from(
    //           new Set([
    //             ...(targetModule.topics || []),
    //             ...(sourceModule.topics || []),
    //           ]),
    //         );
    // }
    if (sections.topics) {
  const importedTopics = sourceModule.topics || [];

  targetModule.topics =
    mode === "replace"
      ? Array.from(
          new Set([
            ...importedTopics,
            ...(targetModule.topics || []),
          ])
        )
      : Array.from(
          new Set([
            ...(targetModule.topics || []),
            ...importedTopics,
          ])
        );
}
    if (sections.tools) {
      targetModule.tools =
        mode === "replace"
          ? sourceModule.tools || []
          : mergeUnique(targetModule.tools, sourceModule.tools);
    }
    if (sections.careerOutcomes) {
      targetModule.careerOutcomes =
        mode === "replace"
          ? sourceModule.careerOutcomes || []
          : mergeUnique(
              targetModule.careerOutcomes,
              sourceModule.careerOutcomes,
            );
    }

    if (sections.highlights) {
      targetModule.highlights =
        mode === "replace"
          ? sourceModule.highlights || []
          : mergeUnique(targetModule.highlights, sourceModule.highlights);
    }
    if (sections.projects) {
      targetModule.projects =
        mode === "replace"
          ? sourceModule.projects || []
          : mergeUnique(targetModule.projects, sourceModule.projects);
    }

    updatedCourses[targetCourseIndex] = targetModule;

    setValue("courses", updatedCourses);
    toast.success("Sections imported successfully");
    setSourceCourseId("");
    setSourceCourseIndex(null);

    onClose();
    console.log("SOURCE MODULE", sourceModule);

    console.log("TOPICS", sourceModule.topics);
    console.log("CAREERS", sourceModule.careerOutcomes);
    console.log("HIGHLIGHTS", sourceModule.highlights);
    console.log("PROJECTS", sourceModule.projects);
  };;
  const selectedDocument = allCourseDetails.find(
    (item: any) => item._id === sourceCourseId,
  );

  const selectedCourse =
    sourceCourseIndex !== null
      ? selectedDocument?.courses?.[sourceCourseIndex]
      : null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      {/* <Card className="w-full max-w-2xl"> */}
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <CardTitle>📥 Import Selected Sections</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* <div>
            <label className="font-medium block mb-2">Source Course</label>

            <select
              value={sourceCourseId}
              onChange={(e) => setSourceCourseId(e.target.value)}
            >
              <option value="">Select Course</option>
              {selectedDocument && (
                <div>
                  <label className="font-medium block mb-2">
                    Source Course
                  </label>

                  <select
                    value={sourceCourseIndex ?? ""}
                    onChange={(e) =>
                      setSourceCourseIndex(Number(e.target.value))
                    }
                  >
                    <option value="">Select Course</option>

                    {selectedDocument.courses.map(
                      (course: any, index: number) => (
                        <option key={index} value={index}>
                          {course.title || `Course ${index + 1}`}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              )}
              {allCourseDetails.map((course:any) => (
                <option key={course._id} value={course._id}>
                  {course.type}
                </option>
              ))}
            </select>
          </div> */}
          <div>
            <label className="font-medium block mb-2">Source Document</label>

            <select
              className="w-full border rounded-lg p-2"
              value={sourceCourseId}
              onChange={(e) => {
                setSourceCourseId(e.target.value);
                setSourceCourseIndex(null);
              }}
            >
              <option value="">Select Document</option>

              {allCourseDetails.map((doc: any) => (
                <option key={doc._id} value={doc._id}>
                  {doc.type}
                </option>
              ))}
            </select>
          </div>
          {/* {selectedCourse && (
            <div className="border rounded-xl p-4 bg-gray-50">
              <h3 className="font-semibold mb-3">Course Preview</h3>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  Technologies:
                  {selectedCourse?.technologies?.length || 0}
                </div>

                <div>
                  Topics:
                  {selectedCourse?.topics?.length || 0}
                </div>

                <div>
                  Tools:
                  {selectedCourse?.tools?.length || 0}
                </div>

                <div>
                  Careers:
                  {selectedCourse?.careerOutcomes?.length || 0}
                </div>

                <div>
                  Highlights:
                  {selectedCourse?.highlights?.length || 0}
                </div>

                <div>
                  Projects:
                  {selectedCourse?.projects?.length || 0}
                </div>
              </div>
            </div>
          )} */}
          {selectedDocument && (
            <div>
              <label className="font-medium block mb-2">Source Course</label>

              <select
                className="w-full border rounded-lg p-2"
                value={sourceCourseIndex ?? ""}
                onChange={(e) => setSourceCourseIndex(Number(e.target.value))}
              >
                <option value="">Select Course</option>

                {selectedDocument.courses.map((course: any, index: number) => (
                  <option key={index} value={index}>
                    {course.title || `Course ${index + 1}`}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
            <h3 className="font-semibold mb-3">Sections To Import</h3>

            <div className="grid grid-cols-2 gap-3">
              <label>
                <input
                  type="checkbox"
                  checked={sections.technologies}
                  onChange={(e) =>
                    setSections({
                      ...sections,
                      technologies: e.target.checked,
                    })
                  }
                />
                <span className="ml-2">Technologies</span>
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={sections.topics}
                  onChange={(e) =>
                    setSections({
                      ...sections,
                      topics: e.target.checked,
                    })
                  }
                />
                <span className="ml-2">Topics</span>
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={sections.tools}
                  onChange={(e) =>
                    setSections({
                      ...sections,
                      tools: e.target.checked,
                    })
                  }
                />
                <span className="ml-2">Tools</span>
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={sections.careerOutcomes}
                  onChange={(e) =>
                    setSections({
                      ...sections,
                      careerOutcomes: e.target.checked,
                    })
                  }
                />
                <span className="ml-2">Career Outcomes</span>
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={sections.highlights}
                  onChange={(e) =>
                    setSections({
                      ...sections,
                      highlights: e.target.checked,
                    })
                  }
                />
                <span className="ml-2">Highlights</span>
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={sections.projects}
                  onChange={(e) =>
                    setSections({
                      ...sections,
                      projects: e.target.checked,
                    })
                  }
                />
                <span className="ml-2">Projects</span>
              </label>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Import Mode</h3>

            <div className="space-y-2">
              <label className="block">
                <input
                  type="radio"
                  name="mode"
                  checked={mode === "merge"}
                  onChange={() => setMode("merge")}
                />
                <span className="ml-2">Merge (Recommended)</span>
              </label>

              <label className="block">
                <input
                  type="radio"
                  name="mode"
                  checked={mode === "replace"}
                  onChange={() => setMode("replace")}
                />
                <span className="ml-2">Replace Existing</span>
              </label>
            </div>
          </div>
          {selectedCourse && (
            <div className="border rounded-lg p-3 bg-green-50">
              <p>Technologies: {selectedCourse.technologies?.length || 0}</p>

              <p>Topics: {selectedCourse.topics?.length || 0}</p>

              <p>Tools: {selectedCourse.tools?.length || 0}</p>

              <p>Projects: {selectedCourse.projects?.length || 0}</p>
            </div>
          )}

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>

            <Button onClick={handleImport}>Import</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
