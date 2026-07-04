"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

type BenefitItem = {
  title?: string;
  description?: string;
  images?: File[] | string[];
  bgColor?: string;
};

type BenefitSection = {
  sectionName: string;
  colorCode: string;
  items: BenefitItem[];
};

export default function EditBenefitPage() {
  const params = useParams();
  const sectionId = params?.id;
  const router = useRouter();

  const [sections, setSections] = useState<BenefitSection[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ✅ Fetch section data
  useEffect(() => {
    async function fetchSection() {
      try {
        const res = await fetch(`/api/firstpage/benefits/${sectionId}`);
        if (!res.ok) throw new Error("Failed to fetch section");

        const data = await res.json();

        setSections([
          {
            sectionName: data.sectionName,
            colorCode: data.colorCode || "#000000",
            items: data.items.map((item: any) => ({
              title: item.title,
              description: item.description,
              images: item.images || [],
              bgColor: item.bgColor || "#ffffff",
            })),
          },
        ]);
      } catch (err: any) {
        toast.error(`❌ ${err.message}`);
      }
    }
    fetchSection();
  }, [sectionId]);

  // Handlers
  const addSection = () =>
    setSections([
      ...sections,
      { sectionName: "", colorCode: "#000000", items: [] },
    ]);

  const removeSection = (idx: number) =>
    setSections(sections.filter((_, i) => i !== idx));

  const updateSectionField = <K extends keyof BenefitSection>(
    idx: number,
    field: K,
    value: BenefitSection[K]
  ) => {
    const copy = [...sections];
    copy[idx][field] = value;
    setSections(copy);
  };

  const addItem = (sIdx: number) => {
    const copy = [...sections];
    copy[sIdx].items.push({
      title: "",
      description: "",
      images: [],
      bgColor: "#ffffff",
    });
    setSections(copy);
  };

  const removeItem = (sIdx: number, iIdx: number) => {
    const copy = [...sections];
    copy[sIdx].items.splice(iIdx, 1);
    setSections(copy);
  };

  const updateItem = (
    sIdx: number,
    iIdx: number,
    field: keyof BenefitItem,
    value: any
  ) => {
    const copy = [...sections];
    copy[sIdx].items[iIdx][field] = value;
    setSections(copy);
  };

  // ✅ Submit updated section
  const handleSubmit = async () => {
    try {
      const uploadToCloudinary = async (file: File) => {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", { method: "POST", body: formData });
        if (!res.ok) throw new Error("Failed to upload image");

        const data = await res.json();
        return data.secure_url;
      };

      const payload = {
        sectionName: sections[0].sectionName,
        colorCode: sections[0].colorCode,
        items: await Promise.all(
          sections[0].items.map(async (item) => {
            const imagesUrls = await Promise.all(
              (item.images || []).map(async (img) => {
                if (img instanceof File) return uploadToCloudinary(img);
                return img; // Keep existing URL
              })
            );

            return {
              title: item.title || undefined,
              description: item.description || undefined,
              images: imagesUrls,
              bgColor: item.bgColor || "#ffffff",
            };
          })
        ),
      };

      const res = await fetch(`/api/firstpage/benefits/${sectionId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to update section");

      toast.success("✅ Section updated successfully!");
      router.refresh();
      router.back();
    } catch (err: any) {
      toast.error(`❌ ${err.message}`);
    }
  };

  if (sections.length === 0) return <p className="p-6">Loading section...</p>;

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Edit Benefit Section</h1>

      {sections.map((section, sIdx) => (
        <Card key={sIdx} className="p-4">
          <CardHeader className="flex justify-between items-center">
            <CardTitle>Section {sIdx + 1}</CardTitle>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => removeSection(sIdx)}
            >
              Remove Section
            </Button>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Section Name */}
            <div>
              <Label>Section Name</Label>
              <Input
                value={section.sectionName}
                onChange={(e) =>
                  updateSectionField(sIdx, "sectionName", e.target.value)
                }
                placeholder="Enter section name"
              />
            </div>

            {/* Text Color Picker */}
            <div>
              <Label>Text Color</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={section.colorCode}
                  onChange={(e) =>
                    updateSectionField(sIdx, "colorCode", e.target.value)
                  }
                  className="w-10 h-10 border rounded cursor-pointer"
                />
                <Input
                  value={section.colorCode}
                  onChange={(e) =>
                    updateSectionField(sIdx, "colorCode", e.target.value)
                  }
                  placeholder="#000000"
                  className="w-28"
                />
              </div>
            </div>

            {/* Items */}
            {section.items.map((item, iIdx) => (
              <Card key={iIdx} className="p-4 border">
                <CardHeader className="flex justify-between items-center">
                  <CardTitle>Item {iIdx + 1}</CardTitle>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => removeItem(sIdx, iIdx)}
                  >
                    Remove Item
                  </Button>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div>
                    <Label>Title (optional)</Label>
                    <Input
                      value={item.title}
                      onChange={(e) =>
                        updateItem(sIdx, iIdx, "title", e.target.value)
                      }
                      placeholder="Enter title"
                    />
                  </div>

                  <div>
                    <Label>Description (optional)</Label>
                    <Textarea
                      value={item.description}
                      onChange={(e) =>
                        updateItem(sIdx, iIdx, "description", e.target.value)
                      }
                      placeholder="Enter description"
                    />
                  </div>

                  <div>
                    <Label>Images</Label>
                    <Input
                      type="file"
                      multiple
                      onChange={(e) =>
                        updateItem(
                          sIdx,
                          iIdx,
                          "images",
                          Array.from(e.target.files || [])
                        )
                      }
                    />
                    {item.images &&
                      item.images.map(
                        (img, idx) =>
                          typeof img === "string" && (
                            <img
                              key={idx}
                              src={img}
                              alt="Existing"
                              className="w-20 h-20 object-cover mt-2 rounded"
                            />
                          )
                      )}
                  </div>

                  {/* ✅ Background Color Picker */}
                  <div>
                    <Label>Background Color</Label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={item.bgColor}
                        onChange={(e) =>
                          updateItem(sIdx, iIdx, "bgColor", e.target.value)
                        }
                        className="w-10 h-10 border rounded cursor-pointer"
                      />
                      <Input
                        value={item.bgColor}
                        onChange={(e) =>
                          updateItem(sIdx, iIdx, "bgColor", e.target.value)
                        }
                        placeholder="#ffffff"
                        className="w-28"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button onClick={() => addItem(sIdx)} variant="secondary">
              + Add Item
            </Button>
          </CardContent>
        </Card>
      ))}

      <div className="flex gap-4">
        <Button onClick={addSection}>+ Add Section</Button>
        <Button onClick={handleSubmit} variant="default">
          ✅ Save Changes
        </Button>
      </div>
    </div>
  );
}
