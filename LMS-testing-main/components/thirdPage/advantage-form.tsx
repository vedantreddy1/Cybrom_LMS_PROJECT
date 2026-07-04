"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Advantage, AdvantageItem } from "@/types/advantage";

interface AdvantageFormProps {
  initialData?: Advantage;
  onSuccess: () => void;
  onCancel?: () => void;
}

export default function AdvantageForm({ initialData, onSuccess, onCancel }: AdvantageFormProps) {
  const router = useRouter();
  const [heading, setHeading] = useState(initialData?.heading || "");
  const [subHeading, setSubHeading] = useState(initialData?.subHeading || "");
  const [backgroundImageUrl, setBackgroundImageUrl] = useState(initialData?.backgroundImageUrl || "");
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl || "");
  const [items, setItems] = useState<AdvantageItem[]>(initialData?.advantages || []);
  const [uploading, setUploading] = useState(false);

  const addItem = () => setItems([...items, { icon: "", content: "" }]);

  const updateItem = (index: number, field: keyof AdvantageItem, value: string) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const removeItem = (index: number) => setItems(items.filter((_, i) => i !== index));

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "background" | "image" | { type: "item"; index: number }
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    setUploading(true);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();

      const url = data.secure_url || data.url;
      if (field === "background") setBackgroundImageUrl(url);
      else if (field === "image") setImageUrl(url);
      else {
        const updated = [...items];
        updated[field.index].icon = url;
        setItems(updated);
      }
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Advantage = {
      heading,
      subHeading,
      backgroundImageUrl,
      imageUrl,
      advantages: items,
    };

    try {
      if (initialData?._id) {
        await fetch(`/api/thirdpage/advantages/${initialData._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch("/api/thirdpage/advantages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      onSuccess();
      onCancel?.();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{initialData ? "Edit Advantage" : "Create Advantage"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Heading & Subheading */}
          <div className="grid gap-2">
            <Label>Heading</Label>
            <Input value={heading} onChange={(e) => setHeading(e.target.value)} required />
          </div>
          <div className="grid gap-2">
            <Label>Sub Heading</Label>
            <Input value={subHeading} onChange={(e) => setSubHeading(e.target.value)} />
          </div>

          {/* Background Image */}
          <div className="grid gap-2">
            <Label>Background Image</Label>
            <Input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, "background")} />
            {backgroundImageUrl && <img src={backgroundImageUrl} className="h-20 mt-2 rounded-md" />}
          </div>

          {/* Main Image */}
          <div className="grid gap-2">
            <Label>Image</Label>
            <Input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, "image")} />
            {imageUrl && <img src={imageUrl} className="h-20 mt-2 rounded-md" />}
          </div>

          {/* Items */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label>Advantage Items</Label>
              <Button type="button" variant="outline" onClick={addItem}>+ Add Item</Button>
            </div>

            {items.map((item, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-2 items-end border p-3 rounded-lg">
                <div className="grid gap-1">
                  <Label>Icon</Label>
                  <Input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, { type: "item", index })} />
                  {item.icon && <img src={item.icon} className="h-12 mt-1 rounded-md" />}
                </div>
                <div className="grid gap-1">
                  <Label>Content</Label>
                  <Textarea value={item.content} onChange={(e) => updateItem(index, "content", e.target.value)} />
                </div>
                <div className="flex md:justify-end">
                  <Button type="button" variant="destructive" onClick={() => removeItem(index)}>Remove</Button>
                </div>
              </div>
            ))}
          </div>

          <Button type="submit" className="w-full" disabled={uploading}>
            {uploading ? "Uploading..." : initialData ? "Update" : "Create"}
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}
