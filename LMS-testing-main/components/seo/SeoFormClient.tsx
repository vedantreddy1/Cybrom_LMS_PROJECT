"use client";

import SeoForm, { SeoShape } from "./SeoForm";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";

type Props = {
  mode: "create" | "edit";
  id?: string;
  initial?: SeoShape;
};

export default function SeoFormClient({ mode, id, initial }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [programs, setPrograms] = useState<any[]>([]);

  // ----------------------------
  // Fetch programs from API
  // ----------------------------
useEffect(() => {
  async function loadPrograms() {
    try {
      const res = await fetch("/api/programs");
      const json = await res.json();

      // json is an array, not an object
      if (Array.isArray(json)) {
        setPrograms(json);
      }
    } catch (err) {
      console.error("Failed to fetch programs:", err);
    }
  }
  loadPrograms();
}, []);


  // ----------------------------
  // Form Submit Handler
  // ----------------------------
  const onSubmit = async (data: SeoShape) => {
    setLoading(true);

    try {
      if (mode === "create") {
        const res = await fetch("/api/seo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        const json = await res.json();
        if (!json.success) throw new Error(json.message);
        toast.success("Created");
        router.push("/admin/seo");
      }

      if (mode === "edit" && id) {
        const res = await fetch(`/api/seo/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        const json = await res.json();
        if (!json.success) throw new Error(json.message);
        toast.success("Updated");
        router.push("/admin/seo");
      }
    } catch (err: any) {
      toast.error(err.message || "Error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <SeoForm
      programs={programs}   // ← WORKING NOW
      initial={initial}
      onSubmit={onSubmit}
      submitting={loading}
    />
  );
}
