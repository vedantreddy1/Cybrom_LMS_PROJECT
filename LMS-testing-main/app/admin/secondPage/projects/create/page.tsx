"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardHeader } from "@/components/ui/card";

import { getPrograms as fetchPrograms } from "@/lib/getPrograms";
import DynamicProgramProjectCourse, { Program } from "@/components/DynamicProgramSelectorProject";
import { apiUrl } from "@/lib/getBaseUrl";

type ImageType = { url: string };
type ContentItem = { title: string; description: string };
type Tab = { tabHeading: string; tabSubheading?: string; contents: ContentItem[]; images: ImageType[] };
type InnerProject = { tabtitle: string; types: string[]; tabs: Tab[] };

export default function ProjectForm() {
  const router = useRouter();

  // Program/Subprogram states
  const [programs, setPrograms] = useState<Program[]>([]);
  const [program, setProgram] = useState<string>("");
  const [subprogram, setSubprogram] = useState<string>("");
  const [loadingPrograms, setLoadingPrograms] = useState(true);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  // Projects states
  const [projects, setProjects] = useState<InnerProject[]>([]);
  const [existingDocs, setExistingDocs] = useState<any[]>([]);

  // Type filter states
  const [extTypes, setExtTypes] = useState<string[]>([]);
  const [selectedExtTypes, setSelectedExtTypes] = useState<string[]>([]);

  // Load programs
  useEffect(() => {
    const getPrograms = async () => {
      try {
        const res = await fetchPrograms();
        if (Array.isArray(res)) setPrograms(res);
        else toast.error("Failed to load programs");
      } catch {
        toast.error("Error fetching programs");
      } finally {
        setLoadingPrograms(false);
      }
    };
    getPrograms();
  }, []);

  // Load existing docs
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(apiUrl("/api/secondPage/projects"));
        const json = await res.json();
        if (json.success) setExistingDocs(json.data || []);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  const [sourceProjects, setSourceProjects] = useState<InnerProject[]>([]);


  // Load projects & types for selected program/subprogram
const loadProjectsForProgram = (programVal: string, subprogramVal: string) => {
  if (!programVal || !subprogramVal) return;

  setProgram(programVal);
  setSubprogram(subprogramVal);
  setSelectedExtTypes([]); // reset filters

  const doc = existingDocs.find(
    (d) => d.program === programVal && d.subprogram === subprogramVal
  );

  if (!doc) {
    setSourceProjects([]);
    setProjects([]);
    setExtTypes([]);
    return;
  }

  // extract unique types
  const typesSet = new Set<string>();
  doc.projects.forEach((p: any) =>
    (p.types || []).forEach((t: string) => typesSet.add(t))
  );
  setExtTypes([...typesSet]);

  const normalized = doc.projects.map((p: any) => ({
    tabtitle: p.tabtitle || "",
    types: p.types || [],
    tabs: p.tabs || [],
  }));

  setSourceProjects(normalized); // 🔒 original
  setProjects(normalized);       // 👀 UI
};

useEffect(() => {
  if (selectedExtTypes.length === 0) {
    setProjects(sourceProjects);
  } else {
    setProjects(
      sourceProjects.filter((p) =>
        p.types.some((t) => selectedExtTypes.includes(t))
      )
    );
  }
}, [selectedExtTypes, sourceProjects]);


  // Handle external type filter changes
  const handleExtTypeChange = (type: string, checked: boolean) => {
  setSelectedExtTypes((prev) =>
    checked ? [...prev, type] : prev.filter((t) => t !== type)
  );
};


  // Project UI helpers
  const addNewProject = () => {
    setProjects(prev => [...prev, { tabtitle: "", types: selectedTypes, tabs: [{ tabHeading: "", tabSubheading: "", contents: [{ title: "", description: "" }], images: [] }] }]);
  };

  const removeProject = (pIndex: number) => setProjects(prev => prev.filter((_, i) => i !== pIndex));
  const addTabToProject = (pIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs.push({ tabHeading: "", tabSubheading: "", contents: [{ title: "", description: "" }], images: [] });
      return clone;
    });
  };
  const removeTabFromProject = (pIndex: number, tIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs.splice(tIndex, 1);
      return clone;
    });
  };
  const addContentItem = (pIndex: number, tIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].contents.push({ title: "", description: "" });
      return clone;
    });
  };
  const removeContentItem = (pIndex: number, tIndex: number, cIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].contents.splice(cIndex, 1);
      return clone;
    });
  };
  const addImageToTab = (pIndex: number, tIndex: number, url: string) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].images.push({ url });
      return clone;
    });
  };
  const removeImageFromTab = (pIndex: number, tIndex: number, iIndex: number) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].images.splice(iIndex, 1);
      return clone;
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, pIndex: number, tIndex: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch(`${apiUrl}/api/upload`, { method: "POST", body: fd });
      const json = await res.json();
      if (json) addImageToTab(pIndex, tIndex, json.url);
      else toast.error("Upload failed");
    } catch (err) {
      console.error(err);
      toast.error("Upload error");
    }
  };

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
  const updateContentField = (pIndex: number, tIndex: number, cIndex: number, field: keyof ContentItem, value: string) => {
    setProjects(prev => {
      const clone = structuredClone(prev);
      clone[pIndex].tabs[tIndex].contents[cIndex][field] = value;
      return clone;
    });
  };

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!program) return toast.error("Program is required");

    const payload = { program, subprogram, projects };
    try {
      const res = await fetch(`${apiUrl}/api/secondPage/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Saved successfully");

        router.push("/admin/secondPage/projects");
        setProgram("");
        setSubprogram("");
        setSelectedTypes([]);
        setProjects([
          {
            tabtitle: "",
            types: [],
            tabs: [
              {
                tabHeading: "",
                tabSubheading: "",
                contents: [{ title: "", description: "" }],
                images: []
              }
            ]
          }
        ]);

      } else toast.error(json.message || "Save failed");
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };
  return (
    <section className="p-4">
      <header className="mb-4">
        <Card>
          <CardHeader className="flex justify-between items-center">
            <h2 className="font-bold">Create Projects</h2>
            <Link href="/admin/secondPage/projects">
              <Button>See Project Tabs</Button>
            </Link>
          </CardHeader>
        </Card>
      </header>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Existing docs + Type Filter */}
        <div className="flex gap-4 items-start">
          <div className="flex-1">
            <Label>Load Existing</Label>
            <select
              className="border p-2 rounded w-full"
              onChange={(e) => {
                const doc = existingDocs.find(d => d._id === e.target.value);
                if (doc) {

                  setProgram(doc.program);
                  setSubprogram(doc.subprogram);
                  loadProjectsForProgram(doc.program, doc.subprogram);
                }
              }}
            >
              <option value="">-- select existing --</option>
              {existingDocs.map(d => (
                <option key={d._id} value={d._id}>
                  {d.program} — {d.subprogram}
                </option>
              ))}
            </select>
          </div>

          {extTypes.length > 0 && (
            <div className="flex-1">
              <Label>Filter by Type</Label>
              <div className="border rounded p-2 max-h-48 overflow-auto flex flex-col">
                {extTypes.map(type => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer mb-1">
                    <input
                      type="checkbox"
                      checked={selectedExtTypes.includes(type)}
                      onChange={(e) => handleExtTypeChange(type, e.target.checked)}
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Program/Subprogram Selector */}
        {loadingPrograms ? <p>Loading programs...</p> : (
          <DynamicProgramProjectCourse
            programs={programs}
            selectedProgram={program}
            selectedSubprogram={subprogram}

            selectedTypes={selectedTypes}

            onProgramChange={(val) => {
              setProgram(val);
              setSubprogram("");
              setSelectedTypes([]);
            }}

            onSubprogramChange={(val) => {
              setSubprogram(val);
              setSelectedTypes([]);
            }}

            onTypesChange={(vals: string[]) => {
              setSelectedTypes(vals);
              setProjects(prev =>
                prev.map(p => ({ ...p, types: vals }))
              );
            }}

          />

        )}

        <Button type="button" onClick={addNewProject}>+ Add New Project</Button>

        {/* Projects UI */}
        {projects.map((proj, pIndex) => (
          <Card key={pIndex} className="p-4 mt-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Project #{pIndex + 1}</h3>
              <Button type="button" variant="destructive" onClick={() => removeProject(pIndex)}>Remove</Button>
            </div>

            <Input
              placeholder="Project Tab Title"
              value={proj.tabtitle}
              className="mt-2"
              onChange={(e) => updateProjectField(pIndex, "tabtitle", e.target.value)}
            />

            <Button type="button" className="mt-2" onClick={() => addTabToProject(pIndex)}>+ Add Tab</Button>

            {proj.tabs.map((tab, tIndex) => (
              <Card key={tIndex} className="p-3 mt-3">
                <div className="flex justify-between items-center">
                  <h4>Tab #{tIndex + 1}</h4>
                  <Button type="button" variant="destructive" onClick={() => removeTabFromProject(pIndex, tIndex)}>Remove Tab</Button>
                </div>

                <Input
                  placeholder="Tab Heading"
                  value={tab.tabHeading}
                  className="mt-2"
                  onChange={(e) => updateTabField(pIndex, tIndex, "tabHeading", e.target.value)}
                />
                <Input
                  placeholder="Tab Subheading"
                  value={tab.tabSubheading || ""}
                  className="mt-2"
                  onChange={(e) => updateTabField(pIndex, tIndex, "tabSubheading", e.target.value)}
                />

                {/* Contents */}
                <div className="mt-3">
                  <h5 className="font-semibold">Contents</h5>
                  {tab.contents.map((c, cIndex) => (
                    <Card key={cIndex} className="p-2 mt-2">
                      <Input
                        placeholder="Title"
                        value={c.title}
                        onChange={(e) => updateContentField(pIndex, tIndex, cIndex, "title", e.target.value)}
                      />
                      <Textarea
                        placeholder="Description"
                        value={c.description}
                        onChange={(e) => updateContentField(pIndex, tIndex, cIndex, "description", e.target.value)}
                      />
                      <Button type="button" variant="destructive" onClick={() => removeContentItem(pIndex, tIndex, cIndex)}>Remove Item</Button>
                    </Card>
                  ))}
                  <Button type="button" className="mt-2" onClick={() => addContentItem(pIndex, tIndex)}>+ Add Content Item</Button>
                </div>

                {/* Images */}
                <Label className="mt-3 block">Upload Image</Label>
                <input type="file" onChange={(e) => handleFileUpload(e as any, pIndex, tIndex)} />
                <div className="flex gap-2 mt-2 flex-wrap">
                  {tab.images.map((img, i) => (
                    <div key={i} className="relative">
                      <img src={img.url} className="w-20 h-20 object-cover rounded" />
                      <Button size="sm" variant="destructive" className="absolute top-0 right-0" onClick={() => removeImageFromTab(pIndex, tIndex, i)}>✕</Button>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </Card>
        ))}

        <Button type="submit" className="mx-6">Save All Projects</Button>
      </form>
    </section>
  );
}
