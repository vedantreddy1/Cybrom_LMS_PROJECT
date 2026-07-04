"use client"
import { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import ActionsCell from "./actionCell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, Building2, CreditCard, Image as ImageIcon, ListChecks } from "lucide-react"
import type { AdmissionProcess } from "../page"

const truncate = (value?: string, limit = 64) => {
  if (!value) return "-";
  return value.length > limit ? `${value.slice(0, limit - 3)}...` : value;
};

export const mydata = ({
  refreshData,
}: {
  refreshData: () => void
}): ColumnDef<AdmissionProcess>[] => [
    {
      id: "select",
      size: 42,
      header: ({ table }) => (
        <div className="w-7">
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Select all rows"
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="w-7">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        </div>
      ),
    },
    {
      accessorKey: "title",
      size: 240,
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="w-[220px] justify-start px-0"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Section
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="w-[220px] space-y-1">
          <p className="truncate font-semibold capitalize text-sky-950">
            {row.original.title || "-"}
          </p>
          <p className="line-clamp-2 text-xs text-muted-foreground">
            {truncate(row.original.heading, 86)}
          </p>
        </div>
      ),
    },
    {
      id: "content",
      size: 280,
      header: "Content Summary",
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="grid w-[260px] grid-cols-2 gap-1.5 text-xs">
            <Badge className="justify-start gap-1 border-emerald-200 bg-emerald-50 text-emerald-700">
              <ListChecks className="h-3 w-3" /> {item.alumni?.length || 0} steps
            </Badge>
            <Badge className="justify-start gap-1 border-violet-200 bg-violet-50 text-violet-700">
              <CreditCard className="h-3 w-3" /> {item.cards?.length || 0} cards
            </Badge>
            <Badge className="justify-start gap-1 border-sky-200 bg-sky-50 text-sky-700">
              <Building2 className="h-3 w-3" /> {item.companylogo?.length || 0} logos
            </Badge>
            <Badge className="justify-start gap-1 border-amber-200 bg-amber-50 text-amber-700">
              CTA: {item.buttontext || "-"}
            </Badge>
          </div>
        );
      },
    },
    {
      accessorKey: "bgimage",
      size: 150,
      header: "Visual",
      cell: ({ row }) => {
        const image = row.original.bgimage;
        return (
          <div className="flex w-[130px] items-center gap-2">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt="Admission background"
                className="h-12 w-20 rounded-lg border border-sky-100 object-cover shadow-sm"
              />
            ) : (
              <div className="flex h-12 w-20 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50">
                <ImageIcon className="h-4 w-4 text-slate-400" />
              </div>
            )}
          </div>
        );
      },
    },
    
    {
      id: "actions",
      size: 76,
      header: "Actions",
      cell: ({ row }) => {
        const alumni = row.original
        return <ActionsCell alumni={alumni} refreshData={refreshData} />
      },
    },
  ]
