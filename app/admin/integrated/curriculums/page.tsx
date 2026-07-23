"use client";

import CurriculumTable from "@/components/integrated/curriculum/CurriculumTable";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

export default function CurriculumListPage() {
  const router = useRouter();
  return (
    <div className="mx-auto min-h-0 w-full max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Curriculums
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Manage integrated curriculum content: year-by-year skills, technologies, and carousel items.
            Create a new curriculum or edit an existing one from the table.
          </p>
        </header>
        <Button
          type="button"
          className="h-10 shrink-0 gap-2 self-start"
          onClick={() => router.push("/admin/integrated/curriculums/new")}
        >
          <Plus className="size-4" />
          New curriculum
        </Button>
      </div>

      <CurriculumTable />
    </div>
  );
}
