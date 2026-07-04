"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function HeroForm({ initialData }: { initialData?: any }) {
  const router = useRouter();
  const [form, setForm] = useState({
    highlightText: initialData?.highlightText || "",
    title: initialData?.title || "",
    content: initialData?.content || "",
    buttonText: initialData?.buttonText || "",
    bgImage: initialData?.bgImage || null,
    logoImage: initialData?.logoImage || null,
  });

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "bgImage" | "logoImage"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();

      if (data.secure_url) {
        setForm({ ...form, [field]: { url: data.secure_url, public_id: data.public_id } });
        toast.success(`${field === "bgImage" ? "Background" : "Logo"} uploaded successfully`);
      } else {
        toast.error("Upload failed");
      }
    } catch {
      toast.error("Upload failed");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const url = initialData ? `/api/homepage/hero/${initialData._id}` : "/api/homepage/hero";
    const method = initialData ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();

      toast.success(initialData ? "Hero updated" : "Hero created");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <Input
      maxLength={50}
        placeholder="Highlight Text"
        value={form.highlightText}
        onChange={(e) => setForm({ ...form, highlightText: e.target.value })}
      />
      <Input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <Textarea
        placeholder="Content"
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />
      <Input
        placeholder="Button Text"
        value={form.buttonText}
        onChange={(e) => setForm({ ...form, buttonText: e.target.value })}
      />

      <div>
        <label className="block text-sm font-medium">Background Image</label>
        <Input type="file" onChange={(e) => handleFileUpload(e, "bgImage")} />
        {form.bgImage && <img src={form.bgImage.url} alt="bg preview" className="w-32 mt-2 rounded" />}
      </div>

      <div>
        <label className="block text-sm font-medium">Logo Image</label>
        <Input type="file" onChange={(e) => handleFileUpload(e, "logoImage")} />
        {form.logoImage && <img src={form.logoImage.url} alt="logo preview" className="w-20 mt-2 rounded" />}
      </div>

      <Button type="submit" className="w-full">
        {initialData ? "Update Hero" : "Create Hero"}
      </Button>
    </form>
  );
}
