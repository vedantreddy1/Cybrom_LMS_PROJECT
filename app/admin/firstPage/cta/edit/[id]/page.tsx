"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function EditCtaPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    tagline: "",
    image: "",
    button: {
      text: "",
      link: "",
      style: "primary" as "primary" | "secondary" | "outline",
    },
    bgColor: "#ffffff",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const res = await fetch(`/api/firstpage/cta/${id}`);
        const data = await res.json();
        setForm({
          title: data.title || "",
          tagline: data.tagline || "",
          image: data.image || "",
          button: {
            text: data.button?.text || "",
            link: data.button?.link || "",
            style: data.button?.style || "primary",
          },
          bgColor: data.bgColor || "#ffffff",
        });
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch CTA data");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleButtonChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, button: { ...form.button, [e.target.name]: e.target.value } });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.secure_url) {
        setForm((prev) => ({ ...prev, image: data.secure_url }));
        toast.success("✅ Image uploaded successfully");
      } else {
        toast.error("❌ Failed to upload image");
      }
    } catch (err) {
      console.error(err);
      toast.error("❌ Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch(`/api/firstpage/cta/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to update CTA");
      toast.success("✅ CTA updated successfully!");
      router.push("/admin/firstPage/cta");
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    // ✅ Skeleton Loader while fetching data
    return (
      <Card className="max-w-3xl mx-auto p-6 space-y-6">
        <CardHeader>
          <CardTitle>
            <Skeleton className="h-6 w-48" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-10 w-full" /> {/* Title */}
          <Skeleton className="h-20 w-full" /> {/* Tagline */}
          <Skeleton className="h-10 w-full" /> {/* Button Text */}
          <Skeleton className="h-10 w-full" /> {/* Button Link */}
          <Skeleton className="h-10 w-full" /> {/* Background Color */}
          <Skeleton className="h-32 w-32 rounded-md" /> {/* Image */}
          <div className="flex gap-2">
            <Skeleton className="h-10 w-24 rounded-md" /> {/* Save */}
            <Skeleton className="h-10 w-24 rounded-md" /> {/* Cancel */}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-3xl mx-auto p-6 space-y-6">
      <CardHeader>
        <CardTitle>Edit CTA</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label>Title</Label>
            <Input name="title" value={form.title} onChange={handleChange} required />
          </div>

          <div className="grid gap-2">
            <Label>Tagline</Label>
            <Textarea name="tagline" value={form.tagline} onChange={handleChange} />
          </div>

          <div className="grid gap-2">
            <Label>Button Text</Label>
            <Input name="text" value={form.button.text} onChange={handleButtonChange} />
          </div>

          <div className="grid gap-2">
            <Label>Button URL</Label>
            <Input name="link" value={form.button.link} onChange={handleButtonChange} />
          </div>

          <div className="grid gap-2">
            <Label>Background Color</Label>
            <Input type="color" value={form.bgColor} onChange={(e) => setForm({ ...form, bgColor: e.target.value })} />
          </div>

          <div className="grid gap-2">
            <Label>Image</Label>
            <Input type="file" onChange={handleImageUpload} accept="image/*" />
            {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
            {form.image && (
              <div className="mt-2">
                <img src={form.image} alt="Uploaded" className="w-32 h-32 object-cover rounded-md" />
              </div>
            )}
          </div>

          <div className="flex gap-2 mt-4">
            <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Update"}</Button>
            <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
