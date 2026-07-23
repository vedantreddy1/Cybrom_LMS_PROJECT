"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export type TypeSlug = { title: string; slug: string };
export type Subprogram = { title: string; slug: string; types: TypeSlug[] };
export type Program = { slug: string; title: string; subprograms: Subprogram[] };

type Props = {
  programs: Program[];
  pageValue: string;
  onPageChange: (val: string) => void;
  programValue?: string;
  onProgramChange?: (val: string) => void;
  subprogramValue?: string;
  onSubprogramChange?: (val: string) => void;
  typeValue?: string;
  onTypeChange?: (val: string) => void;
};

export default function DynamicProgramSelectorCourse({
  programs,
  pageValue,
  onPageChange,
  programValue,
  onProgramChange,
  subprogramValue,
  onSubprogramChange,
  typeValue,
  onTypeChange,
}: Props) {
  const programData = programs.find((p) => p.slug === programValue);
  const subprogramData = programData?.subprograms.find(
    (sp) => sp.slug === subprogramValue
  );

  return (
    <Card className="p-6 rounded-2xl shadow-md">
      <CardContent className="flex flex-wrap gap-6">
        {/* Page */}
        <div className="w-52">
          <Label>Select Page</Label>
          <Select value={pageValue} onValueChange={onPageChange}>
            <SelectTrigger className="max-w-[200px] truncate">
              <SelectValue placeholder="Select Page" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="first">First Page</SelectItem>
              <SelectItem value="second">Second Page</SelectItem>
              <SelectItem value="third">Third Page</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Program */}
        {(pageValue === "first" || pageValue === "second" || pageValue === "third") && (
          <div className="w-52">
            <Label>Select Program</Label>
            <Select value={programValue || ""} onValueChange={onProgramChange}>
              <SelectTrigger className="max-w-[200px] truncate">
                <SelectValue placeholder="Select Program" />
              </SelectTrigger>
              <SelectContent>
                {programs.map((p) => (
                  <SelectItem key={p.slug} value={p.slug}>
                    {p.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Subprogram */}
        {(pageValue === "second" || pageValue === "third") &&
          programData &&
          programData.subprograms.length > 0 && (
            <div className="w-52">
              <Label>Select Subprogram</Label>
              <Select value={subprogramValue || ""} onValueChange={onSubprogramChange}>
                <SelectTrigger className="max-w-[200px] truncate">
                  <SelectValue placeholder="Select Subprogram" />
                </SelectTrigger>
                <SelectContent>
                  {programData.subprograms.map((sp) => (
                    <SelectItem key={sp.slug} value={sp.slug}>
                      {sp.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

        {/* Type */}
        {pageValue === "third" &&
          subprogramData &&
          subprogramData.types.length > 0 && (
            <div className="w-52">
              <Label>Select Type</Label>
              <Select value={typeValue || ""} onValueChange={onTypeChange}>
                <SelectTrigger className="max-w-[200px] truncate">
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  {subprogramData.types.map((t) => (
                    <SelectItem key={t.slug} value={t.slug}>
                      {t.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
      </CardContent>
    </Card>
  );
}
