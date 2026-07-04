"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import FeatureForm from "@/components/integrated/Feature/FeatureForm";
import { Button } from "@/components/ui/button";

const CreateFeaturePage = () => {
  const router = useRouter();

  const handleSubmit = async (data: { items: unknown[] }) => {
    try {
      const res = await fetch("/api/integrated/feature-section", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        const msg = typeof json?.error === "string" ? json.error : "Could not create section";
        toast.error(msg);
        console.error("Create feature section:", json);
        return;
      }

      toast.success("Feature section created");
      router.push("/admin/integrated/feature-section");
    } catch (err) {
      console.error(err);
      toast.error("Network error — try again");
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 pb-16 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Button type="button" variant="ghost" size="sm" className="-ml-2 w-fit gap-1 text-muted-foreground" asChild>
            <Link href="/admin/integrated/feature-section">
              <ArrowLeft className="size-4" />
              Back to list
            </Link>
          </Button>
          <h1 className="text-xl font-semibold tracking-tight">Create feature section</h1>
          <p className="text-sm text-muted-foreground">
            One database record holds multiple cards. You can reorder rows later on the list page.
          </p>
        </div>
      </div>

      <FeatureForm onSubmit={handleSubmit} mode="create" />
    </div>
  );
};

export default CreateFeaturePage;
