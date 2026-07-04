"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { fetchPrograms } from "@/app/admin/programs/components/actions";
import DynamicProgramProjectCourse, { Program } from "@/components/DynamicProgramSelectorProject";
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Image as ImageIcon,
  Layers3,
  Plus,
  Save,
  Tags,
  Trash2,
  Upload,
} from "lucide-react";

const api = process.env.NEXT_PUBLIC_BASE_URL || "";

type ImageType = { url: string };
type ContentItem = { title: string; description: string };
type Tab = { tabHeading: string; tabSubheading?: string; contents: ContentItem[]; images: ImageType[] };
type InnerProject = { tabtitle: string; types: string[]; tabs: Tab[] };

const getTotals = (projects: InnerProject[]) => ({
  projects: projects.length,
  tabs: projects.reduce((total, project) => total + project.tabs.length, 0),
  contents: projects.reduce(
    (total, project) =>
      total +
      project.tabs.reduce((tabTotal, tab) => tabTotal + tab.contents.length, 0),
    0
  ),
  images: projects.reduce(
    (total, project) =>
      total +
      project.tabs.reduce((tabTotal, tab) => tabTotal + tab.images.length, 0),
    0
  ),
});

function StatPill({
  label,
  value,
  icon: Icon,
  className,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  className: string;
}) {
  return (
    <div className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${className}`}>
      <span className="rounded-md bg-white/70 p-1">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div>
        <p className="text-[10px] font-medium opacity-80">{label}</p>
        <p className="text-base font-semibold leading-none">{value}</p>
      </div>
    </div>
  );
}

export default function EditProject() {
  const params = useParams();
  const id = params.id as string;

  const router = useRouter();

  // states
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [programs, setPrograms] = useState<Program[]>([]);
  const [program, setProgram] = useState("");
  const [subprogram, setSubprogram] = useState("");

  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [projects, setProjects] = useState<InnerProject[]>([]);

  // -----------------------------
  // LOAD PROGRAMS
  // -----------------------------
  useEffect(() => {
    fetchPrograms()
      .then((res) => Array.isArray(res) && setPrograms(res))
      .catch(() => toast.error("Failed loading programs"));
  }, []);

  // -----------------------------
  // LOAD PROJECT BY ID
  // -----------------------------
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${api}/api/secondPage/projects/${id}`);
        const json = await res.json();

        if (!json.success) return toast.error("Project not found");

        const doc = json.data;

        // Set Program/Subprogram
        setProgram(doc.program);
        setSubprogram(doc.subprogram);

        // Extract Projects
        const mapped: InnerProject[] = (doc.projects || []).map((p: any) => ({
          tabtitle: p.tabtitle || "",
          types: p.types || [],
          tabs: (p.tabs || []).map((t: any) => ({
            tabHeading: t.tabHeading || "",
            tabSubheading: t.tabSubheading || "",
            contents: (t.contents || []).map((c: any) => ({
              title: c.title || "",
              description: c.description || ""
            })),
            images: (t.images || []).map((i: any) => ({ url: i.url || "" }))
          }))
        }));

        setProjects(mapped);
        setSelectedTypes(mapped[0]?.types || []);

      } catch (err) {
        toast.error("Failed loading project");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  // -----------------------------
  // UI HELPERS
  // -----------------------------
  const updateProjectField = (pIndex: number, field: keyof InnerProject, value: any) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      (clone[pIndex] as any)[field] = value;
      return clone;
    });
  };

  const updateTabField = (pIndex: number, tIndex: number, field: keyof Tab, value: any) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      (clone[pIndex].tabs[tIndex] as any)[field] = value;
      return clone;
    });
  };

  const updateContentField = (
    pIndex: number,
    tIndex: number,
    cIndex: number,
    field: keyof ContentItem,
    value: string
  ) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].contents[cIndex][field] = value;
      return clone;
    });
  };

  const addTab = (pIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs.push({
        tabHeading: "",
        tabSubheading: "",
        contents: [{ title: "", description: "" }],
        images: []
      });
      return clone;
    });
  };

  const removeTab = (pIndex: number, tIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs.splice(tIndex, 1);
      return clone;
    });
  };

  const addContent = (pIndex: number, tIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].contents.push({ title: "", description: "" });
      return clone;
    });
  };

  const removeContent = (pIndex: number, tIndex: number, cIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].contents.splice(cIndex, 1);
      return clone;
    });
  };

  const addImage = (pIndex: number, tIndex: number, url: string) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].images.push({ url });
      return clone;
    });
  };

  const removeImage = (pIndex: number, tIndex: number, iIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].images.splice(iIndex, 1);
      return clone;
    });
  };

  // -----------------------------
  // FILE UPLOAD
  // -----------------------------
  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    pIndex: number,
    tIndex: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch(`${api}/api/upload`, {
        method: "POST",
        body: fd
      });
      const json = await res.json();

      if (json.url) addImage(pIndex, tIndex, json.url);
      else toast.error("Upload failed");
    } catch (err) {
      toast.error("Upload error");
    }
  };

  // -----------------------------
  // SUBMIT UPDATE
  // -----------------------------
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      program,
      subprogram,
      projects
    };

    try {
      const res = await fetch(`${api}/api/secondPage/projects/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json();

      if (json.success) {
        toast.success("Project Updated Successfully");
        router.push("/admin/secondPage/projects");
      } else toast.error(json.message || "Update failed");

    } catch (err) {
      toast.error("Server error");
    } finally {
      setSaving(false);
    }
  };

  const totals = getTotals(projects);

  if (loading) {
    return (
      <section className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-violet-50 p-2">
        <Card className="mx-auto max-w-5xl rounded-2xl border-sky-100 bg-white/90 shadow-sm shadow-sky-100">
          <CardContent className="space-y-3 p-4">
            <div className="h-7 w-48 animate-pulse rounded bg-sky-100" />
            <div className="grid gap-3 md:grid-cols-3">
              <div className="h-24 animate-pulse rounded-xl bg-sky-50" />
              <div className="h-24 animate-pulse rounded-xl bg-indigo-50" />
              <div className="h-24 animate-pulse rounded-xl bg-violet-50" />
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-violet-50 p-2">
      <form onSubmit={handleSubmit} className="mx-auto max-w-7xl space-y-2 pb-16">
        <Card className="overflow-hidden rounded-2xl border-sky-100 bg-white/90 py-0 shadow-sm shadow-sky-100/70">
          <CardHeader className="gap-2 p-3">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="rounded-full border-sky-200 bg-sky-100 text-sky-700">
                    <Layers3 className="h-3.5 w-3.5" />
                    Project editor
                  </Badge>
                  <Badge className="rounded-full border-violet-200 bg-violet-100 text-violet-700">
                    {program || "No program"}
                  </Badge>
                </div>
                <CardTitle className="mt-1 bg-gradient-to-r from-sky-700 via-indigo-700 to-violet-700 bg-clip-text text-xl font-semibold tracking-tight text-transparent">
                  Edit Project Section
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  Update project tabs, content blocks, type filters, and image assets in one place.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline" className="border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100">
                  <Link href="/admin/secondPage/projects">
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Link>
                </Button>
                <Button
                  type="submit"
                  disabled={saving}
                  className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-sm shadow-sky-200 hover:from-sky-700 hover:to-indigo-700"
                >
                  <Save className="h-4 w-4" />
                  {saving ? "Updating..." : "Update Project"}
                </Button>
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
              <StatPill label="Projects" value={totals.projects} icon={Layers3} className="bg-sky-100 text-sky-800" />
              <StatPill label="Tabs" value={totals.tabs} icon={BookOpen} className="bg-indigo-100 text-indigo-800" />
              <StatPill label="Content" value={totals.contents} icon={FileText} className="bg-emerald-100 text-emerald-800" />
              <StatPill label="Images" value={totals.images} icon={ImageIcon} className="bg-violet-100 text-violet-800" />
            </div>
          </CardHeader>
        </Card>

        <Card className="rounded-xl border-indigo-100 bg-white/90 p-2 shadow-sm shadow-indigo-100/70">
          <div className="mb-2 flex items-center gap-2">
            <Tags className="h-4 w-4 text-indigo-600" />
            <h3 className="text-sm font-semibold text-indigo-950">Program & Type Mapping</h3>
          </div>
          <DynamicProgramProjectCourse
            programs={programs}
            selectedProgram={program}
            selectedSubprogram={subprogram}
            selectedTypes={selectedTypes}
            onProgramChange={(val) => setProgram(val)}
            onSubprogramChange={(val) => setSubprogram(val)}
            onTypesChange={(vals) => setSelectedTypes(vals)}
            compact
          />
        </Card>

        {projects.map((proj, pIndex) => (
          <Card
            key={pIndex}
            className="overflow-hidden rounded-xl border-sky-100 bg-white/95 py-0 shadow-sm shadow-sky-100/70"
          >
            <CardHeader className="border-b border-sky-100 bg-gradient-to-r from-sky-50 to-indigo-50 p-3">
              <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-1">
                  <Badge className="border-sky-200 bg-white text-sky-700">
                    Project {pIndex + 1}
                  </Badge>
                  <CardTitle className="text-base text-sky-950">
                    {proj.tabtitle || "Untitled project tab"}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {proj.tabs.length} tabs, {proj.tabs.reduce((total, tab) => total + tab.contents.length, 0)} content blocks
                  </p>
                </div>
                <div className="w-full max-w-md">
                  <Label className="text-xs font-medium text-sky-700">Project tab title</Label>
                  <Input
                    className="mt-1 h-8 border-sky-200 bg-white text-sm focus-visible:ring-sky-300"
                    placeholder="Project Tab Title"
                    value={proj.tabtitle}
                    onChange={(e) => updateProjectField(pIndex, "tabtitle", e.target.value)}
                  />
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-2 p-3">
              {proj.tabs.map((tab, tIndex) => (
                <Card key={tIndex} className="rounded-xl border-indigo-100 bg-gradient-to-br from-white to-indigo-50/40 py-0 shadow-xs">
                  <CardHeader className="flex flex-col gap-2 border-b border-indigo-100 p-2.5 md:flex-row md:items-center md:justify-between">
                    <div>
                      <Badge className="border-indigo-200 bg-indigo-100 text-indigo-700">
                        Tab {tIndex + 1}
                      </Badge>
                      <h3 className="mt-1 text-sm font-semibold text-indigo-950">
                        {tab.tabHeading || "New tab"}
                      </h3>
                    </div>
                    <Button
                      variant="outline"
                      type="button"
                      size="sm"
                      className="border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                      onClick={() => removeTab(pIndex, tIndex)}
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove Tab
                    </Button>
                  </CardHeader>

                  <CardContent className="space-y-3 p-2.5">
                    <div className="grid gap-2 md:grid-cols-2">
                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-indigo-700">Tab heading</Label>
                        <Input
                          className="h-8 border-indigo-200 bg-white text-sm focus-visible:ring-indigo-300"
                          placeholder="Tab Heading"
                          value={tab.tabHeading}
                          onChange={(e) =>
                            updateTabField(pIndex, tIndex, "tabHeading", e.target.value)
                          }
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-indigo-700">Tab subheading</Label>
                        <Input
                          className="h-8 border-indigo-200 bg-white text-sm focus-visible:ring-indigo-300"
                          placeholder="Tab Subheading"
                          value={tab.tabSubheading}
                          onChange={(e) =>
                            updateTabField(pIndex, tIndex, "tabSubheading", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                          <FileText className="h-4 w-4" />
                          Content Blocks
                        </h4>
                        <Button
                          size="sm"
                          type="button"
                          className="h-8 bg-emerald-600 text-white hover:bg-emerald-700"
                          onClick={() => addContent(pIndex, tIndex)}
                        >
                          <Plus className="h-4 w-4" />
                          Add Content
                        </Button>
                      </div>

                      <div className="grid gap-2 xl:grid-cols-2">
                        {tab.contents.map((c, cIndex) => (
                          <Card key={cIndex} className="rounded-xl border-emerald-100 bg-white py-0 shadow-xs">
                            <CardContent className="space-y-2 p-2">
                              <div className="flex items-center justify-between gap-2">
                                <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">
                                  Content {cIndex + 1}
                                </Badge>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                                  type="button"
                                  onClick={() => removeContent(pIndex, tIndex, cIndex)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                              <Input
                                className="h-8 border-emerald-200 text-sm focus-visible:ring-emerald-300"
                                placeholder="Title"
                                value={c.title}
                                onChange={(e) =>
                                  updateContentField(pIndex, tIndex, cIndex, "title", e.target.value)
                                }
                              />
                              <Textarea
                                className="min-h-16 border-emerald-200 text-sm focus-visible:ring-emerald-300"
                                placeholder="Description"
                                value={c.description}
                                onChange={(e) =>
                                  updateContentField(pIndex, tIndex, cIndex, "description", e.target.value)
                                }
                              />
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-violet-100 bg-violet-50/60 p-2">
                      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-semibold text-violet-800">
                            <ImageIcon className="h-4 w-4" />
                            Images
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            Upload and manage carousel images for this tab.
                          </p>
                        </div>
                        <Label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md bg-violet-600 px-3 text-sm font-medium text-white shadow-sm hover:bg-violet-700">
                          <Upload className="h-4 w-4" />
                          Upload Image
                          <input
                            type="file"
                            className="hidden"
                            onChange={(e) => handleImageUpload(e, pIndex, tIndex)}
                          />
                        </Label>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-2">
                        {tab.images.length ? (
                          tab.images.map((img, iIndex) => (
                            <div key={`${img.url}-${iIndex}`} className="group relative">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={img.url}
                                alt="Project preview"
                                className="h-16 w-16 rounded-lg border border-violet-100 object-cover shadow-sm"
                              />
                              <Button
                                size="icon"
                                variant="destructive"
                                className="absolute -right-2 -top-2 h-6 w-6 opacity-95"
                                type="button"
                                onClick={() => removeImage(pIndex, tIndex, iIndex)}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          ))
                        ) : (
                          <div className="flex h-16 w-full items-center justify-center rounded-xl border border-dashed border-violet-200 bg-white/70 text-xs text-muted-foreground">
                            No images uploaded yet
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Button
                type="button"
                variant="outline"
                className="border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                onClick={() => addTab(pIndex)}
              >
                <Plus className="h-4 w-4" />
                Add Tab
              </Button>
            </CardContent>
          </Card>
        ))}

        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-sky-100 bg-white/90 px-3 py-2 shadow-lg backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <p className="hidden text-sm text-muted-foreground md:block">
              Review changes before updating this project section.
            </p>
            <div className="ml-auto flex gap-2">
              <Button asChild variant="outline" className="border-slate-200">
                <Link href="/admin/secondPage/projects">Cancel</Link>
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white hover:from-sky-700 hover:to-indigo-700"
              >
                <Save className="h-4 w-4" />
                {saving ? "Updating..." : "Update Project"}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}
