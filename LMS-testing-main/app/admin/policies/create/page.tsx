"use client";

import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
const RichTextEditor = dynamic(
  () => import("@/components/policy/RichTextEditor"),
  { ssr: false }
);
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

export default function CreatePolicyPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  /** Fetch Data for Editing */
  const fetchPolicy = async () => {
    if (!id) return;
    const res = await axios.get(`/api/policies/${id}`);
    setTitle(res.data.title);
    setContent(res.data.content);
  };

  useEffect(() => {
    fetchPolicy();
  }, [id]);

  /** Check Empty HTML (rich text) */
  const isEmptyHtml = (html: string) => {
    return !html || html.replace(/<[^>]*>/g, "").trim().length === 0;
  };

  /** Submit Handler */
  const handleSubmit = async () => {
    if (!title.trim()) return toast.error("Title is required");
    if (isEmptyHtml(content)) return toast.error("Content is required");

    if (id) {
      await axios.patch(`/api/policies/${id}`, { title, content });
      toast.success("Policy updated!");
    } else {
      await axios.post("/api/policies", { title, content });
      toast.success("Policy created!");
    }

    router.push("/admin/policies");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">

      {/* Back Button */}
      <Button
        variant="outline"
        className="mb-4 flex items-center gap-2"
        onClick={() => router.push("/admin/policies")}
      >
        <ArrowLeft size={18} /> Back
      </Button>

      {/* Page Title */}
      <h1 className="text-2xl font-bold mb-4">
        {id ? "Edit Policy" : "Create Policy"}
      </h1>

      {/* Title Input */}
      <div className="mb-4">
        <Input
          placeholder="Enter policy title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      {/* Rich Text Editor */}
      <div className="mb-4">
        <RichTextEditor value={content} onChange={setContent} />
      </div>

      {/* Submit Button */}
      <Button className="w-full" onClick={handleSubmit}>
        {id ? "Update Policy" : "Create Policy"}
      </Button>
    </div>
  );
}
