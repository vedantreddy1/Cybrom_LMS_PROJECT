"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Trash, Loader2 } from "lucide-react";

interface CourseBenefit {
  _id?: string;
  image?: string;
  bgcolor?: string;
  title?: string;
  description?: string;
}

export default function CourseBenefitForm() {
  const [benefits, setBenefits] = useState<CourseBenefit[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  const router = useRouter();

  // ✅ Fetch existing course benefits on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${api}/api/thirdpage/coursebenefits`);
        const existingBenefits = res.data || [];

        if (existingBenefits.length > 0) {
          setBenefits(existingBenefits);
        } else {
          setBenefits([{ title: "", description: "", bgcolor: "#ffffff", image: "" }]);
        }
      } catch (error) {
        console.error("Error fetching benefits", error);
        toast.error("Failed to load existing benefits.");
        setBenefits([{ title: "", description: "", bgcolor: "#ffffff", image: "" }]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ✅ Upload image
  const uploadToCloudinary = async (file: File, folder = "benefits") => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const response = await axios.post(`${api}/api/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data?.secure_url;
  };

  const handleImageUpload = async (file: File, index: number) => {
    try {
      setUploadingIndex(index);
      const url = await uploadToCloudinary(file);
      const updated = [...benefits];
      updated[index].image = url;
      setBenefits(updated);
      toast.success("Image uploaded!");
    } catch (error) {
      console.error(error);
      toast.error("Image upload failed!");
    } finally {
      setUploadingIndex(null);
    }
  };

  // ✅ Save or update all
  const handleSave = async () => {
    try {
      setSaving(true);

      await Promise.all(
        benefits.map(async (benefit) => {
          if (benefit._id) {
            await axios.patch(`${api}/api/thirdpage/coursebenefits/${benefit._id}`, benefit);
          } else {
            await axios.post(`${api}/api/thirdpage/coursebenefits`, benefit);
          }
        })
      );

      toast.success("All benefits saved!");
      router.push("/admin/thirdPage/coursebenefits");
    } catch (error) {
      console.error(error);
      toast.error("Save failed!");
    } finally {
      setSaving(false);
    }
  };

  const handleAddBenefit = () => {
    setBenefits([
      ...benefits,
      { title: "", description: "", bgcolor: "#ffffff", image: "" },
    ]);
  };

  const handleRemoveBenefit = (index: number) => {
    const updated = benefits.filter((_, i) => i !== index);
    setBenefits(updated);
  };

  const updateBenefit = (index: number, field: keyof CourseBenefit, value: string) => {
    const updated = [...benefits];
    updated[index][field] = value;
    setBenefits(updated);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h2 className="text-xl font-bold">Manage Course Benefits</h2>

      {benefits.map((benefit, index) => (
        <Card key={index}>
          <CardContent className="space-y-4 pt-6">
            <div className="flex justify-between items-center">
              <h3 className="font-medium">Benefit #{index + 1}</h3>
              {benefits.length > 1 && (
                <Button
                  variant="ghost"
                  onClick={() => handleRemoveBenefit(index)}
                  className="text-red-500"
                >
                  <Trash className="w-4 h-4 mr-1" />
                  Remove
                </Button>
              )}
            </div>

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

              {uploadingIndex === index ? (
                <div className="text-sm text-gray-500 animate-pulse">Uploading...</div>
              ) : (
                <div>
                  <Label>Choose image</Label>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleImageUpload(e.target.files[0], index);
                      }
                    }}
                  />
                </div>
              )}
            </div>

            {/* BG Color */}
            <div>
              <Label>Choose bg-color</Label>
              <Input
                type="color"
                className="w-32"
                value={benefit.bgcolor}
                onChange={(e) => updateBenefit(index, "bgcolor", e.target.value)}
              />
            </div>

            {/* Title */}
            <div>
              <Label>Title</Label>
              <Input
                placeholder="Enter Title"
                value={benefit.title}
                onChange={(e) => updateBenefit(index, "title", e.target.value)}
              />
            </div>

            {/* Description */}
            <div>
              <Label>Description</Label>
              <Textarea
                placeholder="Enter Description"
                value={benefit.description}
                onChange={(e) => updateBenefit(index, "description", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Add New Section Button */}
      <Button variant="outline" onClick={handleAddBenefit}>
        ➕ Add New Benefit
      </Button>

      {/* Save All Button */}
      <div className="pt-4">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving All..." : "✅ Save All Benefits"}
        </Button>
      </div>
    </div>
  );
}
