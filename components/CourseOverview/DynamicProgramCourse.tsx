"use client";

import { Control, Controller, useWatch } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

// ---------- Types ----------
type TypeSlug = {
  title: string;
  slug: string;
  urlslug: string;
};

type ShorttermProgram = {
  title: string;
  slug: string;
  urlslug: string;
  description?: string;
};

type Subprogram = {
  title: string;
  slug: string;
  types: TypeSlug[];
  shorttermprograms: ShorttermProgram[]; // ✅ NEW
};

type Program = {
  slug: string;
  title: string;
  subprograms: Subprogram[];
};

// ---------- Props ----------
type Props = {
  control: Control<any>;
  programs: Program[];
  /** Skip outer Card when nested inside another card. */
  embedded?: boolean;
  /** Tighter spacing for dense edit layout. */
  dense?: boolean;
};

export default function DynamicProgramCourse({
  control,
  programs,
  embedded = false,
  dense = false,
}: Props) {
  // Watch form values
  const selectedProgram = useWatch({ control, name: "program" });
  const selectedSubprogram = useWatch({ control, name: "subprogram" });

  // Find selected program/subprogram
  const programData = programs.find((p) => p.slug === selectedProgram);
  const subprogramData = programData?.subprograms.find(
    (sp) => sp.slug === selectedSubprogram
  );

  const inner = (
    <div
      className={dense ? "flex flex-wrap gap-3 sm:gap-4" : "flex flex-wrap gap-6 sm:gap-8"}
    >
        {/* Program Dropdown */}
        <div className="min-w-[12rem] flex-1">
          <Label>Select Program</Label>
          <Controller
            control={control}
            name="program"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  className={dense ? "h-9 w-full min-w-[12rem] max-w-md truncate text-sm" : "w-full min-w-[12rem] max-w-md truncate"}
                >
                  <SelectValue placeholder="Select Program" />
                </SelectTrigger>
                <SelectContent>
                  {programs.map((program) => (
                    <SelectItem
                      key={program.slug}
                      value={program.slug}
                      className="truncate max-w-[250px]"
                    >
                      {program.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>

        {/* Subprogram Dropdown */}
        {programData && programData.subprograms.length > 0 && (
          <div className="min-w-[12rem] flex-1">
            <Label className={dense ? "text-xs" : undefined}>Select Subprogram</Label>
            <Controller
              control={control}
              name="subprogram"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    className={dense ? "h-9 w-full min-w-[12rem] max-w-md truncate text-sm" : "w-full min-w-[12rem] max-w-md truncate"}
                  >
                    <SelectValue placeholder="Select Subprogram" />
                  </SelectTrigger>
                  <SelectContent>
                    {programData.subprograms.map((sub) => (
                      <SelectItem
                        key={sub.slug}
                        value={sub.slug}
                        className="truncate max-w-[250px]"
                      >
                        {sub.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        )}

        {/* Type Dropdown */}
        {subprogramData && subprogramData.types.length > 0 && (
          <div className="min-w-[12rem] flex-1">
            <Label className={dense ? "text-xs" : undefined}>Select Type</Label>
            <Controller
              control={control}
              name="type"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    className={dense ? "h-9 w-full min-w-[12rem] max-w-md truncate text-sm" : "w-full min-w-[12rem] max-w-md truncate"}
                  >
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {subprogramData.types.map((t) => (
                      <SelectItem
                        key={t.slug}
                        value={t.urlslug}
                        className="truncate max-w-[250px]"
                      >
                        {t.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        )}

    </div>
  );

  if (embedded) {
    return inner;
  }

  return (
    <Card className={dense ? "rounded-lg border-border/60 py-3 shadow-sm" : "rounded-2xl border-border/70 shadow-sm"}>
      <CardContent className={dense ? "p-3 pt-2" : "p-4 pt-6 sm:p-6"}>{inner}</CardContent>
    </Card>
  );
}
