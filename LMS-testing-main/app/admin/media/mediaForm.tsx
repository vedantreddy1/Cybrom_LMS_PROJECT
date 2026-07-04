"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { toast } from "sonner";

import React, { useState } from "react";

const MEDIA_CATEGORIES = [
  "partners",
  // "companies",
  // "recognitions",
  // "why-cybrom",
] as const;

export default function MediaForm() {
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const uploadToCloudinary = async (file: File) => {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();

        return data.secure_url;
      };
      if (!imageFile) return;

      const uploadedUrl = await uploadToCloudinary(imageFile);

     let res = await axios.post("/api/partnerMedia", {
        title,
        imageUrl: uploadedUrl,
        category,
      });
      // router.push("/admin/media/ui");

      if(res){
        toast.success("Media created successfully!");
      }

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
        <div>
          <label className="block mb-2 font-medium">Title</label>

          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Microsoft"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Image URL</label>

          <Input
            type="file"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                setImageFile(e.target.files[0]);
              }
            }}
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            id=""
          >
            <option value="">Select Any One</option>
            {MEDIA_CATEGORIES.map((e) => {
              return (
                <>
                  <option key={e}>{e}</option>
                </>
              );
            })}
          </select>
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Media"}
        </Button>
      </form>
    </>
  );
}
