"use client";

import { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Career {
  title: string;
  description: string;
  imageTop: string;
  imageBottom: string;
  slug: string;
  role: string;
}

export default function CareerFormPage() {

  const emptyCareer: Career = {
    title: "",
    description: "",
    imageTop: "",
    imageBottom: "",
    slug: "",
    role: "",
  };
const [sections, setSections] = useState<Career[]>([emptyCareer]);
  const [uploading, setUploading] = useState(false);
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const addSection = () => {
    setSections([
      ...sections,
      {
        title: "",
        description: "",
        imageTop: "",
        imageBottom: "",
        slug: "",
        role: "",
      },
    ]);
  };
const slugify = (text: string) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};
  const removeSection = (index: number) => {
    setSections(sections.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, field: keyof Career, value: string) => {
    setSections((prev) =>
      prev.map((career, i) => {
        if (i !== index) return career;

        const updated = {
          ...career,
          [field]: value,
        };

        // Automatically generate role + slug from title
        if (field === "title") {
          updated.role = value;
          updated.slug = slugify(value);
        }

        return updated;
      }),
    );
  };

  // ⛅ Upload image to Cloudinary
  const handleFileUpload = async (index: number, file: File, field: "imageTop" | "imageBottom") => {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${api}/api/upload`, formData);
      const imageUrl = res.data.secure_url;
      handleChange(index, field, imageUrl);
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const router = useRouter();
  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   try {
  //     await Promise.all(
  //       sections.map((career) =>
  //         axios.post(`${api}/api/homepage/careers`, career)
  //       )
  //     );
  //     toast.success("Careers saved successfully!");
  //     setSections([{ title: "", description: "", imageTop: "", imageBottom: "" }]);
  //     router.push("/admin/homepage/careers");
  //   } catch (error) {
  //     console.error(error);
  //     toast.error("Failed to save careers");
  //   }
  // };
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    console.log("🚀 SUBMITTING CAREERS:", sections);

    for (const [index, career] of sections.entries()) {
      console.log(`📤 Saving Career ${index + 1}`, career);

      const response = await axios.post("/api/homepage/careers", career);

      console.log(`✅ Career ${index + 1} saved:`, response.data);
    }

    toast.success("Careers saved successfully!");

    setSections([emptyCareer]);

    router.push("/admin/homepage/careers");
  } catch (error: any) {
    console.error("❌ SAVE CAREER ERROR:", error?.response?.data || error);

    toast.error(error?.response?.data?.error || "Failed to save careers");
  }
};
  return (
    <div className="max-w-full mx-auto py-3 p-3">
      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className="font-bold text-xl flex items-center justify-between">
            <Button>
              <Link href="/admin/homepage/careers">Careers Table</Link>
            </Button>
          </CardHeader>
        </Card>
      </header>

      <h1 className="text-3xl font-bold mb-6">Create Careers Card</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-full grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {sections.map((section, index) => (
          <Card key={index} className="p-4 shadow-lg border relative">
            <CardHeader className="flex justify-between items-center">
              <CardTitle>Career {index + 1}</CardTitle>
              {sections.length > 1 && (
                <Button
                  variant="destructive"
                  type="button"
                  onClick={() => removeSection(index)}
                >
                  Remove
                </Button>
              )}
            </CardHeader>

            <CardContent className="flex flex-col gap-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium">Title</label>
                <Input
                  value={section.title}
                  onChange={(e) => handleChange(index, "title", e.target.value)}
                  placeholder="Enter title"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium">Description</label>
                <Textarea
                  value={section.description}
                  onChange={(e) => handleChange(index, "description", e.target.value)}
                  placeholder="Enter description"
                />
              </div>

              {/* Image Top Upload */}
              <div>
                <label className="block text-sm font-medium">Image (Top)</label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(index, file, "imageTop");
                  }}
                />
                {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
                {section.imageTop && (
                  <img
                    src={section.imageTop}
                    alt="Top Preview"
                    className="mt-3 h-32 w-32 object-cover rounded-md border"
                  />
                )}
              </div>

              {/* Image Bottom Upload */}
              <div>
                <label className="block text-sm font-medium">Image (Bottom)</label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(index, file, "imageBottom");
                  }}
                />
                {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
                {section.imageBottom && (
                  <img
                    src={section.imageBottom}
                    alt="Bottom Preview"
                    className="mt-3 h-32 w-32 object-cover rounded-md border"
                  />
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        <div className="flex gap-4">
          <Button
            type="button"
            onClick={addSection}
            disabled={uploading}
            variant="outline"
          >
            ➕ Add Card
          </Button>
          <Button type="submit">💾 Save Careers</Button>
        </div>
      </form>
    </div>
  );
}
