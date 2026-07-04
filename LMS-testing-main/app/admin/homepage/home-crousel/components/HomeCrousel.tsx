"use client";

import { useState } from "react";
import axios from "axios";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";

type ImageObj = {
  _id?: string;
  url: string;
};

type CrouselFormProps = {
  initialData?: { _id?: string; images: ImageObj[] }; // for update mode
};

export default function CrouselForm({ initialData }: CrouselFormProps) {
  const [images, setImages] = useState<ImageObj[]>(initialData?.images || []);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  // Handle file upload
  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${api}/api/upload`, formData);
      const url = res.data.secure_url;

      setImages((prev) => {
        const newArr = [...prev];
        newArr[index] = { ...newArr[index], url }; // ensure object shape
        return newArr;
      });
    } catch (err) {
      console.error(err);
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Add new upload field
  const addImageField = () => {
    setImages((prev) => [...prev, { url: "" }]);
  };

  // Remove an image field
  const removeImageField = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit create / update
  const handleSubmit = async () => {
    try {
      if (initialData?._id) {
        await axios.patch(
          `${api}/api/homepage/home-crousel/${initialData._id}`,
          { images }
        );
        toast.success("Carousel updated!");
      } else {
        await axios.post(`${api}/api/homepage/home-crousel`, { images });
        toast.success("Carousel created!");
      }
      router.push("/admin/homepage/home-crousel");
    } catch (err) {
      console.error(err);
      toast.error("Error saving carousel");
    }
  };

  return (
    <div className="max-w-full mx-auto p-6 mt-10 space-y-4">
      <h2 className="text-xl font-bold">
        {initialData ? "Update Carousel" : "Create Carousel"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {images.map((img, index) => (
          <div
            key={img._id || index}
            className="space-y-2 border p-3 rounded-md flex flex-col md:flex-row md:items-center md:justify-between gap-2"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, index)}
              />

              {img.url && (
                <Image
                  src={img.url}
                  alt={`Uploaded ${index}`}
                  width={50}
                  height={50}
                  className="rounded-md border"
                />
              )}
            </div>

            <Button
              variant="destructive"
              onClick={() => removeImageField(index)}
              className="w-fit"
            >
              Remove
            </Button>
          </div>

        ))}
      </div>
      <section className="flex items-center gap-4">
        <Button onClick={addImageField} className="w-fit">
          + Add Image
        </Button>

        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="w-fit "
        >
          {loading
            ? "Uploading..."
            : initialData
              ? "✅Update Carousel"
              : "✅Save Carousel"}
        </Button>
      </section>
    </div>
  );
}
