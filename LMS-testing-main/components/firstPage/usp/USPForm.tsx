"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { HexColorPicker } from "react-colorful";
import { Loader2 } from "lucide-react";
import { USPSection, USPItem } from "@/types/usp";

interface USPFormProps {
  initialData?: USPSection;
  onSuccess?: () => void;
}

export default function USPForm({ initialData, onSuccess }: USPFormProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [heading, setHeading] = useState(initialData?.heading || "");
  const [buttonText, setButtonText] = useState(initialData?.buttonText || "");
  const [buttonLink, setButtonLink] = useState(initialData?.buttonLink || "");
  const [usps, setUsps] = useState<USPItem[]>(initialData?.usps || []);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);

  const addUSP = () => setUsps([...usps, { title: "", content: "", icon: "", bgColor: "#ffffff" }]);

  const updateUSP = <K extends keyof USPItem>(index: number, key: K, value: USPItem[K]) => {
    const copy = [...usps];
    copy[index][key] = value;
    setUsps(copy);
  };

  const removeUSP = (index: number) => setUsps(usps.filter((_, i) => i !== index));

  const uploadIcon = async (index: number, file: File) => {
    setUploadingIndex(index);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();

      if (res.ok) {
        updateUSP(index, "icon", data.secure_url);
        toast.success("Icon uploaded!");
      } else toast.error(data.error || "Upload failed");
    } catch {
      toast.error("Upload error");
    } finally {
      setUploadingIndex(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: USPSection = { name, heading, buttonText, buttonLink, usps };

    try {
      const url = initialData?._id ? `/api/firstpage/usp/${initialData._id}` : "/api/firstpage/usp";
      const method = initialData?._id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success("Saved successfully!");
        onSuccess?.();
      } else toast.error("Something went wrong");
    } catch {
      toast.error("Server error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 bg-white rounded-lg shadow-md">
      <Input placeholder="Section Name" value={name} onChange={(e) => setName(e.target.value)} />
      <Input placeholder="Heading" value={heading} onChange={(e) => setHeading(e.target.value)} />
      <Input placeholder="Button Text" value={buttonText} onChange={(e) => setButtonText(e.target.value)} />
      <Input placeholder="Button Link" value={buttonLink} onChange={(e) => setButtonLink(e.target.value)} />

      <div className="space-y-4">
        {usps.map((usp, idx) => (
          <div key={idx} className="p-4 border rounded-md bg-muted/20 space-y-3">
            <Input placeholder="Title" value={usp.title} onChange={(e) => updateUSP(idx, "title", e.target.value)} />
            <Textarea placeholder="Content" value={usp.content} onChange={(e) => updateUSP(idx, "content", e.target.value)} />

            {/* Icon Upload */}
            {usp.icon ? (
              <div className="space-y-2">
                <img src={usp.icon} alt="icon" className="w-10 h-10 object-cover rounded" />
                <Button type="button" variant="outline" onClick={() => updateUSP(idx, "icon", "")}>
                  Remove Icon
                </Button>
              </div>
            ) : uploadingIndex === idx ? (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                Uploading...
              </div>
            ) : (
              <input
                type="file"
                accept="image/*"
                className="border rounded p-1 w-full"
                onChange={(e) => e.target.files?.[0] && uploadIcon(idx, e.target.files[0])}
              />
            )}

            {/* Background Color Picker */}
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <span>Background Color:</span>
              <HexColorPicker color={usp.bgColor || "#ffffff"} onChange={(color) => updateUSP(idx, "bgColor", color)} />
              <div className="w-10 h-10 rounded border" style={{ backgroundColor: usp.bgColor }} />
            </div>

            <Button type="button" variant="destructive" onClick={() => removeUSP(idx)}>
              Remove USP
            </Button>
          </div>
        ))}
      </div>

      <Button type="button" variant="outline" onClick={addUSP}>
        + Add USP
      </Button>
      <Button type="submit">Save Section</Button>
    </form>
  );
}
