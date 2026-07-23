"use client";
import { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";

type RoleData = { text: string; image: string | null; description: string };
type Section = { cybrom: RoleData; competitor: RoleData };

export default function ComparisonForm() {
  const [sections, setSections] = useState<Section[]>([
    { cybrom: { text: "", image: null, description: "" }, competitor: { text: "", image: null, description: "" } }
  ]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const handleChange = (index: number, role: "cybrom" | "competitor", field: keyof RoleData, value: string | null) => {
    setSections(prev =>
      prev.map((sec, i) => i === index ? { ...sec, [role]: { ...sec[role], [field]: value } } : sec)
    );
  };

  const handleFileUpload = async (index: number, role: "cybrom" | "competitor", file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await axios.post(`${api}/api/upload`, formData);
      handleChange(index, role, "image", res.data.secure_url);
    } catch (err) {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleAddSection = () => {
    setSections(prev => [...prev, { cybrom: { text: "", image: null, description: "" }, competitor: { text: "", image: null, description: "" } }]);
  };

  const handleRemoveSection = (index: number) => {
    setSections(prev => prev.filter((_, i) => i !== index));
  };

  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Upload all sections in parallel using Promise.all
      await Promise.all(sections.map(async (section) => {
        const payload = {
          cybrom: section.cybrom,
          competitor: section.competitor
        };
        return axios.post(`${api}/api/homepage/comparison`, payload);
      }));

      toast.success("All comparisons saved successfully!");
      router.push('/admin/homepage/comparisons')
      setSections([{ cybrom: { text: "", image: null, description: "" }, competitor: { text: "", image: null, description: "" } }]);
    } catch (err) {
      console.error(err);
      toast.error("Submission failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="p-3">
      <header>
            <Card className="w-full rounded-md mb-3">
              <CardHeader className='font-bold text-xl flex items-center justify-between'>
                <Button >
                  <Link href='/admin/homepage/comparisons'>Comarisons Table</Link>
                </Button>
              </CardHeader>
            </Card>
          </header>
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {sections.map((section, i) => (
        <div key={i} className="border p-4 rounded-lg">
          <div className="flex justify-between mb-2">
            <h3 className="font-bold">Comparison Card {i + 1}</h3>
            <Button type="button" variant='destructive' onClick={() => handleRemoveSection(i)} disabled={sections.length === 1}>Remove Card {i+1}</Button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {["cybrom", "competitor"].map(role => {
              const data = section[role as "cybrom" | "competitor"];
              return (
                <div key={role}>
                  <p className="font-semibold text-red-500">{role.charAt(0).toUpperCase() + role.slice(1)}</p>
                  <Label className="py-2">Text (optional)</Label>
                  <Input value={data.text} onChange={e => handleChange(i, role as "cybrom" | "competitor", "text", e.target.value)} />
                  <Label className="py-2">Image</Label>
                  <Input type="file" accept="image/*" onChange={e => e.target.files && handleFileUpload(i, role as "cybrom" | "competitor", e.target.files[0])} disabled={uploading} />
                  {data.image && <img src={data.image} alt="preview" className="w-15 h-15 mt-2 rounded" />}
                  <Label className="py-2">Description</Label>
                  <Textarea value={data.description} onChange={e => handleChange(i, role as "cybrom" | "competitor", "description", e.target.value)} />
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div className="flex gap-2">
        <Button type="button" onClick={handleAddSection}>+ Add Comparison Card</Button>
        <Button type="submit" disabled={loading}>{loading ? "Saving..." : "✅ Submit"}</Button>
      </div>
    </form>
    </section>
  );
}
