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
type TypeSlug = { title: string; slug: string,urlslug:string };
type Subprogram = { title: string; slug: string; types: TypeSlug[] };
type ShorttermProgram = { title: string; slug: string };
type Program = {
  slug: string;
  title: string;
  subprograms: Subprogram[];
  shorttermprograms: ShorttermProgram[];
};

// ---------- Props ----------
type Props = {
  control: Control<any>;
  programs: Program[];
};

export default function DynamicProgramCourse({ control, programs }: Props) {
  // Watch form values
  const selectedProgram = useWatch({ control, name: "program" });
  const selectedSubprogram = useWatch({ control, name: "subprogram" });

  // Find selected program/subprogram
  const programData = programs.find((p) => p.slug === selectedProgram);
  const subprogramData = programData?.subprograms.find(
    (sp) => sp.slug === selectedSubprogram
  );

  return (
    <Card className="p-6 rounded-2xl shadow-md">
      <CardContent className="flex flex-wrap gap-6">
        {/* Program Dropdown */}
        <div className="w-50">
          <Label>Select Program</Label>
          <Controller
            control={control}
            name="program"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="max-w-[200px] truncate">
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
          <div className="w-50">
            <Label>Select Subprogram</Label>
            <Controller
              control={control}
              name="subprogram"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="max-w-[200px] truncate">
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
          <div className="w-50">
            <Label>Select Type</Label>
            <Controller
              control={control}
              name="type"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="max-w-[200px] truncate">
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

     
      </CardContent>
    </Card>
  );
}
