"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface BentoFormProps {
  initialData?: any;
  onSuccess: () => void;
}

export default function BentoForm({ initialData, onSuccess }: BentoFormProps) {
  const [tabName, setTabName] = useState(initialData?.tabName || "");
  const [images, setImages] = useState<string[]>(initialData?.images || []);
  const [loading, setLoading] = useState(false);

  // Upload to Cloudinary
  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    return data.secure_url;
  };

  const handleImageUpload = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  if (!e.target.files) return;

  setLoading(true);

  const uploadedUrls: string[] = [];

  for (const file of Array.from(e.target.files)) {
    const url = await uploadImage(file);
    uploadedUrls.push(url);
  }

  setImages((prev) => [...prev, ...uploadedUrls]);
  setLoading(false);
};

  const handleSubmit = async () => {
    setLoading(true);

    const payload = {
      tabName,
      images,
    };

    await fetch(
      initialData ? `/api/integrated/bento/${initialData._id}` : "/api/integrated/bento",
      {
        method: initialData ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    setLoading(false);
    onSuccess();
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>Tab Name</Label>
        <Input
          value={tabName}
          onChange={(e) => setTabName(e.target.value)}
          placeholder="Enter tab name"
        />
      </div>

      <div>
        <Label>Images</Label>
        <Input type="file" multiple onChange={handleImageUpload} />
      </div>

      {/* Preview */}
      <div className="grid grid-cols-4 gap-2">
        {images.map((img, i) => (
          <div key={i} className="relative">
            <img
              src={img}
              className="h-20 w-full object-cover rounded"
            />
            <button
              type="button"
              onClick={() =>
                setImages(images.filter((_, idx) => idx !== i))
              }
              className="absolute top-1 right-1 bg-red-500 text-white text-xs px-1 rounded"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <Button onClick={handleSubmit} disabled={loading}>
        {initialData ? "Update" : "Create"}
      </Button>
    </div>
  );
}
