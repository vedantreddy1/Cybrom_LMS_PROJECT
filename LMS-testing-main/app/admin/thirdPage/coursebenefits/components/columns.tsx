"use client"
import { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import ActionsCell from "./actionCell"

type Subtitle = { subtitle: string };
type Card = { title: string; subtitles: Subtitle[] };
type FormValues = { _id: string, cards: Card[],subtitles:[string]};
export const mydata = ({
  refreshData,
}: {
  refreshData: () => void
}): ColumnDef<FormValues>[] => [
    {
      id: "select",
      header: ({ table }) => (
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
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
    },

    {
      accessorKey: "image",
      header: "Image",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("image")}</span>
      ),
    },
    {
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("title")}</span>
      ),
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("description")}</span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const aiprograms = row.original
        return <ActionsCell aiprograms={aiprograms} refreshData={refreshData} />
      },
    },
  ]
