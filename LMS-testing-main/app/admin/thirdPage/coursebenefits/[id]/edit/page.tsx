"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { Loader2 } from "lucide-react";

interface CourseBenefit {
  _id?: string;
  image?: string;
  bgcolor?: string;
  title?: string;
  description?: string;
}

export default function CourseBenefitUpdatePage() {
  const [benefit, setBenefit] = useState<CourseBenefit | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  // ✅ Fetch existing benefit
  useEffect(() => {
    const fetchBenefit = async () => {
      try {
        const res = await axios.get(`${api}/api/thirdpage/coursebenefits/${id}`);
        setBenefit(res.data?.cards || {});
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch course benefit.");
      } finally {
        setLoading(false);
      }
    };

    fetchBenefit();
  }, [api, id]);

  // ✅ Image upload
  const uploadToCloudinary = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "benefits");

    const res = await axios.post(`${api}/api/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data?.secure_url;
  };

  const handleImageUpload = async (file: File) => {
    if (!benefit) return;
    try {
      setUploading(true);
      const url = await uploadToCloudinary(file);
      setBenefit({ ...benefit, image: url });
      toast.success("Image uploaded successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Image upload failed!");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!benefit || !benefit._id) return;
    try {
      setSaving(true);
      await axios.patch(`${api}/api/thirdpage/coursebenefits/${benefit._id}`, benefit);
      toast.success("Benefit updated successfully!");
      router.push("/admin/thirdPage/coursebenefits");
    } catch (error) {
      console.error(error);
      toast.error("Failed to save updates.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!benefit) {
    return <div className="text-center text-muted-foreground mt-10">Benefit not found.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h2 className="text-xl font-bold">Update Course Benefit</h2>

      <Card>
        <CardContent className="space-y-4 pt-6">
          {/* Image Upload */}
          <div className="flex items-center gap-5">
            {benefit.image ? (
              <Image
                src={benefit.image}
                alt="benefit-img"
                width={60}
                height={60}
                className="rounded-md"
              />
            ) : (
              <div className="h-16 w-16 bg-gray-200 rounded-md flex items-center justify-center text-xs">
                No Img
              </div>
            )}

            {uploading ? (
              <div className="text-sm text-gray-500 animate-pulse">Uploading...</div>
            ) : (
              <div>
                <Label>Choose image</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      handleImageUpload(e.target.files[0]);
                    }
                  }}
                />
              </div>
            )}
          </div>

          {/* BG Color */}
          <div>
            <Label>Background Color</Label>
            <Input
              type="color"
              className="w-32"
              value={benefit.bgcolor || "#ffffff"}
              onChange={(e) =>
                setBenefit({ ...benefit, bgcolor: e.target.value })
              }
            />
          </div>

          {/* Title */}
          <div>
            <Label>Title</Label>
            <Input
              placeholder="Enter Title"
              value={benefit.title || ""}
              onChange={(e) =>
                setBenefit({ ...benefit, title: e.target.value })
              }
            />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              placeholder="Enter Description"
              value={benefit.description || ""}
              onChange={(e) =>
                setBenefit({ ...benefit, description: e.target.value })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="pt-4">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "✅ Save Benefit"}
        </Button>
      </div>
    </div>
  );
}
