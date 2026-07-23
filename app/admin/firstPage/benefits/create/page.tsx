"use client";

import { useState } from "react";
import { z } from "zod";
import {
  benefitFormSchema,
  BenefitFormInput,
} from "@/lib/validations/benefitSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type BenefitItem = {
  title?: string;
  description?: string;
  images?: File[];
  bgColor?: string;
};

type BenefitSection = {
  colorCode: string;
  sectionName: string;
  items: BenefitItem[];
};

export default function BenefitsForm() {
  
  const [sections, setSections] = useState<BenefitSection[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const router = useRouter();

  // Add new section
  const addSection = () => {
    setSections([
      ...sections,
      { sectionName: "", items: [], colorCode: "#ffffff" },
    ]);
  };

  // Remove section
  const removeSection = (sectionIndex: number) => {
    setSections(sections.filter((_, idx) => idx !== sectionIndex));
  };

  const updateSectionField = <K extends keyof BenefitSection>(
    index: number,
    field: K,
    value: BenefitSection[K]
  ) => {
    const updated = [...sections];
    updated[index][field] = value;
    setSections(updated);
  };


  // Add item
  const addItem = (sectionIndex: number) => {
    const updated = [...sections];
    updated[sectionIndex].items.push({
      title: "",
      description: "",
      images: [],
      bgColor: "",
    });
    setSections(updated);
  };

  // Update item
  const updateItem = (
    sectionIndex: number,
    itemIndex: number,
    field: keyof BenefitItem,
    value: any
  ) => {
    const updated = [...sections];
    updated[sectionIndex].items[itemIndex][field] = value;
    setSections(updated);
  };

  // Remove item
  const removeItem = (sectionIndex: number, itemIndex: number) => {
    const updated = [...sections];
    updated[sectionIndex].items.splice(itemIndex, 1);
    setSections(updated);
  };

  // Submit
  const handleSubmit = async () => {
    const result = benefitFormSchema.safeParse({ sections });

    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        newErrors[err.path.join(".")] = err.message;
      });
      setErrors(newErrors);
      toast.error("❌ Validation failed. Please fix the errors.");
      return;
    }

    setErrors({});
    toast.info("⏳ Submitting data...");

    try {
      // Upload images to Cloudinary
      const uploadToCloudinary = async (file: File) => {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) throw new Error("Failed to upload image");

        const data = await res.json();
        return data.secure_url;
      };

      const payload = {
        sections: await Promise.all(
          sections.map(async (section) => ({
            sectionName: section.sectionName,
            colorCode: section.colorCode,
            items: await Promise.all(
              section.items.map(async (item) => {
                const imagesUrls = item.images
                  ? await Promise.all(
                    item.images
                      .filter((f): f is File => f instanceof File)
                      .map(uploadToCloudinary)
                  )
                  : [];

                return {
                  title: item.title || undefined,
                  description: item.description || undefined,
                  images: imagesUrls,
                  bgColor: item.bgColor || undefined
                };
              })
            ),
          }))
        ),
      };

      const res = await fetch("/api/firstpage/benefits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to submit form");
      router.push("/admin/firstPage/benefits");
      toast.success("✅ Benefits submitted successfully!");
    } catch (err: any) {
      toast.error(`❌ Error: ${err.message || "Something went wrong"}`);
    }
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Benefit Sections</h1>

      {sections.map((section, sIdx) => (
        <Card key={sIdx} className="p-4">
          <CardHeader className="flex flex-row justify-between items-center">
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
              {errors[`sections.${sIdx}.sectionName`] && (
                <p className="text-red-500 text-sm">
                  {errors[`sections.${sIdx}.sectionName`]}
                </p>
              )}
            </div>

            {/* Color Picker */}
            <div>
              <Label>Text Color</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={section.colorCode}
                  onChange={(e) =>
                    updateSectionField(sIdx, "colorCode", e.target.value)
                  }
                  className="w-12 h-12 p-0 border rounded cursor-pointer"
                  title="Pick a background color"
                />

                <input
                  type="text"
                  value={section.colorCode}
                  onChange={(e) =>
                    updateSectionField(sIdx, "colorCode", e.target.value)
                  }
                  placeholder="#ffffff"
                  className="border rounded px-2 py-1 w-24 text-sm"
                />
              </div>
            </div>
            <div>
              <Label>Text Color</Label>
              <select
                value={section.colorCode}
                onChange={(e) => updateSectionField(sIdx, "colorCode", e.target.value)}
                className="border rounded px-2 py-1 w-32 text-sm cursor-pointer"
              >
                <option value="#000000">Black</option>
                <option value="#ffffff">White</option>
              </select>
            </div>

            {/* Items */}
            <div className="space-y-4">
              {section.items.map((item, iIdx) => (
                <Card key={iIdx} className="p-4 border">
                  <CardHeader className="flex flex-row justify-between items-center">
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
                        placeholder="Enter item title"
                      />
                    </div>

                    <div>
                      <Label>Description (optional)</Label>
                      <Textarea
                        value={item.description}
                        onChange={(e) =>
                          updateItem(sIdx, iIdx, "description", e.target.value)
                        }
                        placeholder="Enter item description"
                      />
                    </div>

                    <div>
                      <Label>Images (optional)</Label>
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
                    </div>
                    <div>
                      <Label>Background Color</Label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={item.bgColor}
                          onChange={(e) =>
                            updateItem(sIdx, iIdx, "bgColor", e.target.value)
                          }
                          className="w-12 h-12 p-0 border rounded cursor-pointer"
                          title="Pick a background color"
                        />

                        <input
                          type="text"
                          value={item.bgColor}
                          onChange={(e) =>
                            updateItem(sIdx, iIdx, "bgColor", e.target.value)
                          }
                          placeholder="#ffffff"
                          className="border rounded px-2 py-1 w-24 text-sm"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button onClick={() => addItem(sIdx)} variant="secondary">
              + Add Item
            </Button>
          </CardContent>
        </Card>
      ))}

      <div className="flex gap-4">
        <Button onClick={addSection}>+ Add Section</Button>
        <Button onClick={handleSubmit} variant="default">
          ✅ Save
        </Button>
      </div>
    </div>
  );
}
