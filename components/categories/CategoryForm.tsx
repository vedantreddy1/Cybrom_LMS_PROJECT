"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  initialData?: any;
}

export default function CategoryForm({ initialData }: Props) {
  const router = useRouter();

  const [categoryName, setCategoryName] = useState(initialData?.categoryName || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [categoryImage, setCategoryImage] = useState(initialData?.categoryImage || "");

  // NEW FIELD: TYPE
  const [type, setType] = useState(initialData?.type || "category");

  const [seoTitle, setSeoTitle] = useState(initialData?.seoTitle || "");
  const [longDescription, setLongDescription] = useState(
    initialData?.longDescription?.text || ""
  );
  const [seoKeywords, setSeoKeywords] = useState(
    initialData?.seoKeywords?.join(", ") || ""
  );

  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post("/api/upload", formData);
      setCategoryImage(res.data.secure_url);
    } catch (error) {
      console.error("Upload failed", error);
    }

    setUploading(false);
  };

  const handleSubmit = async () => {
    const data = {
      categoryName,
      slug,
      categoryImage,
      type, // ⭐ added here
      seoTitle,
      longDescription: { text: longDescription },
      seoKeywords: seoKeywords
        .split(",")
        .map((k: string) => k.trim())
        .filter((k: string) => k),
    };

    try {
      if (initialData?._id) {
        await axios.patch(`/api/categories/${initialData._id}`, data);
      } else {
        await axios.post("/api/categories", data);
      }

      router.push("/admin/categories");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-lg border rounded-2xl">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold">
          {initialData ? "Edit Category" : "Create New Category"}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        {/* CATEGORY NAME */}
        <div>
          <Label>Category Name</Label>
          <Input
            placeholder="Ex: AI, Web Dev, Cloud"
            value={categoryName}
            onChange={(e) => {
              setCategoryName(e.target.value);
              setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"));
            }}
          />
        </div>

        {/* SLUG */}
        <div>
          <Label>Slug</Label>
          <Input
            placeholder="auto-generated"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />
        </div>

        {/* ⭐ CATEGORY TYPE (NEW) */}
        <div>
          <Label>Type</Label>
          <select
            className="border p-2 rounded-lg w-full mt-1"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="category">Category</option>
            <option value="carousel">Carousel</option>
          </select>
        </div>

        {/* IMAGE UPLOAD */}
        <div>
          <Label>Category Image</Label>
          <Input type="file" onChange={handleImageUpload} />

          {uploading && <p className="text-sm text-blue-600 mt-1">Uploading image...</p>}

          {categoryImage && (
            <div className="mt-3">
              <img
                src={categoryImage}
                alt="Preview"
                className="w-full h-48 object-cover rounded-xl border shadow-sm"
              />
            </div>
          )}
        </div>

        {/* SEO TITLE */}
        <div>
          <Label>SEO Title</Label>
          <Input
            placeholder="Search-friendly category title"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
          />
        </div>

        {/* LONG DESCRIPTION */}
        <div>
          <Label>Description</Label>
          <Textarea
            rows={5}
            placeholder="This text will appear on top of the category page (like UpGrad)"
            value={longDescription}
            onChange={(e) => setLongDescription(e.target.value)}
          />
        </div>

        {/* SEO KEYWORDS */}
        <div>
          <Label>SEO Keywords (comma separated)</Label>
          <Input
            placeholder="ai blogs, machine learning, neural networks"
            value={seoKeywords}
            onChange={(e) => setSeoKeywords(e.target.value)}
          />
        </div>

        {/* BUTTON */}
        <Button
          onClick={handleSubmit}
          className="w-full py-3 text-lg bg-black text-white hover:bg-gray-800"
        >
          {initialData ? "Update Category" : "Create Category"}
        </Button>
      </CardContent>
    </Card>
  );
}
