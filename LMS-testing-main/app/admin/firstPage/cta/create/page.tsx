"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function CtaCreatePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    tagline: "",
    image: "", // ✅ single image
    button: {
      text: "",
      link: "",
      style: "primary" as "primary" | "secondary" | "outline",
    },
    bgColor: "#ffffff",
  });
  const [loading, setLoading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.secure_url) {
        setForm((prev) => ({ ...prev, image: data.secure_url })); // ✅ set single image
        toast.success("✅ Image uploaded successfully");
      } else {
        toast.error("❌ Failed to upload image");
      }
    } catch (err) {
      console.error("Upload failed:", err);
      toast.error("❌ Image upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/firstpage/cta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to save CTA");

      toast.success("✅ CTA created successfully!");
      router.push("/admin/firstPage/cta");
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create CTA</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>Title</Label>
          <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        </div>

        <div>
          <Label>Tagline</Label>
          <Textarea value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
        </div>

        <div>
          <Label>Button Text</Label>
          <Input
            value={form.button.text}
            onChange={(e) => setForm({ ...form, button: { ...form.button, text: e.target.value } })}
          />
        </div>

        <div>
          <Label>Button URL</Label>
          <Input
            value={form.button.link}
            onChange={(e) => setForm({ ...form, button: { ...form.button, link: e.target.value } })}
          />
        </div>

        <div>
          <Label>Background Color</Label>
          <Input
            type="color"
            value={form.bgColor}
            onChange={(e) => setForm({ ...form, bgColor: e.target.value })}
          />
        </div>

        <div>
          <Label>Image</Label>
          <Input type="file" onChange={handleImageUpload} accept="image/*" />
          {loading && <p className="text-sm text-gray-500">Uploading...</p>}
          {form.image && (
            <div className="mt-2">
              <img src={form.image} alt="Uploaded" className="w-32 h-32 object-cover rounded-md" />
            </div>
          )}
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save CTA"}
        </Button>
      </form>
    </div>
  );
}
