"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export type TypeSlug = { title: string; slug: string };
export type SubProgram = { title: string; slug: string; types?: TypeSlug[] };
export type Program = { title: string; slug: string; subprograms?: SubProgram[] };

type Props = {
  programs: Program[];
  selectedProgram?: string;
  selectedSubprogram?: string;
  selectedTypes?: string[];
  onProgramChange?: (val: string) => void;
  onSubprogramChange?: (val: string) => void;
  onTypesChange?: (vals: string[]) => void;
  compact?: boolean;
};

export default function DynamicProgramProjectCourse({
  programs,
  selectedProgram,
  selectedSubprogram,
  selectedTypes = [],
  onProgramChange,
  onSubprogramChange,
  onTypesChange,
  compact = false,
}: Props) {
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);

  const selectedProgramObj = programs.find((p) => p.slug === selectedProgram);
  const subprograms = selectedProgramObj?.subprograms || [];
  const selectedSubprogramObj = subprograms.find((s) => s.slug === selectedSubprogram);
  const types = selectedSubprogramObj?.types || [];
  const selectedTypeTitles = types
    .filter((t) => selectedTypes.includes(t.slug))
    .map((t) => t.title);

  const toggleType = (val: string) => {
    if (!onTypesChange) return;
    if (selectedTypes.includes(val)) onTypesChange(selectedTypes.filter((s) => s !== val));
    else onTypesChange([...selectedTypes, val]);
  };

  return (
    <Card className={`${compact ? "rounded-xl p-2 shadow-sm" : "rounded-2xl p-6 shadow-md"} border border-gray-200`}>
      <CardContent
        className={
          compact
            ? "grid grid-cols-1 items-end gap-2 p-0 md:grid-cols-[180px_180px_minmax(260px,1fr)]"
            : "flex flex-wrap items-end gap-4"
        }
      >
        {/* Program */}
        <div className={compact ? "min-w-0" : "min-w-[200px] flex-1"}>
          <Label className={compact ? "text-xs" : undefined}>Program</Label>
          <Select value={selectedProgram || ""} onValueChange={(val) => {
            onProgramChange?.(val);
            onSubprogramChange?.("");
            onTypesChange?.([]);
          }}>
            <SelectTrigger className={compact ? "h-8 text-xs" : undefined}>
              <SelectValue placeholder="Select Program" />
            </SelectTrigger>
            <SelectContent>
              {programs.map((p) => (
                <SelectItem key={p.slug} value={p.slug}>{p.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Subprogram */}
        <div className={compact ? "min-w-0" : "min-w-[200px] flex-1"}>
          <Label className={compact ? "text-xs" : undefined}>Subprogram</Label>
          <Select
            value={selectedSubprogram || ""}
            onValueChange={(val) => {
              onSubprogramChange?.(val);
              onTypesChange?.([]);
            }}
            disabled={!selectedProgram}
          >
            <SelectTrigger className={compact ? "h-8 text-xs" : undefined}>
              <SelectValue placeholder="Select Subprogram" />
            </SelectTrigger>
            <SelectContent>
              {subprograms.map((s) => (
                <SelectItem key={s.slug} value={s.slug}>{s.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Types Multi-Select */}
        <div className={compact ? "relative min-w-0" : "relative min-w-[200px] flex-1"}>
          <Label className={compact ? "text-xs" : undefined}>Types</Label>
          <button
            type="button"
            onClick={() => setShowTypeDropdown(!showTypeDropdown)}
            className={`${compact ? "min-h-8 px-3 py-1.5 text-xs" : "p-3"} flex w-full items-center justify-between gap-2 rounded-lg border bg-white text-left hover:bg-gray-50`}
            disabled={types.length === 0}
          >
            <span className="min-w-0 flex-1">
              {selectedTypeTitles.length > 0 ? (
                <span className="flex flex-wrap gap-1">
                  {selectedTypeTitles.slice(0, compact ? 2 : 3).map((title) => (
                    <span
                      key={title}
                      className="max-w-[180px] truncate rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700"
                    >
                      {title}
                    </span>
                  ))}
                  {selectedTypeTitles.length > (compact ? 2 : 3) ? (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                      +{selectedTypeTitles.length - (compact ? 2 : 3)}
                    </span>
                  ) : null}
                </span>
              ) : (
                <span className="text-muted-foreground">Select Types</span>
              )}
            </span>
            <span className="shrink-0 text-xs">▼</span>
          </button>

          {showTypeDropdown && (
            <div className="absolute z-50 mt-1 max-h-48 w-full overflow-y-auto rounded-lg border bg-white p-2 shadow-lg">
              {types.map((t) => (
                <div key={t.slug} className="flex items-center gap-2 p-1 cursor-pointer hover:bg-gray-100">
                  <Checkbox
                    checked={selectedTypes.includes(t.slug)}
                    onCheckedChange={() => toggleType(t.slug)}
                  />
                  <span>{t.title}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
