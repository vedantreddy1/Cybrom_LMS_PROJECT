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
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("title")}</span>
      ),
    },

    {
      id: "subtitles",
      header: "Subtitle(s)",
      cell: ({ row }) => {
        const cards = row.original;
        return (
          <>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 list-none">
              {cards.subtitles.map((item:any, subIndex:number) => (
                <li key={subIndex} className="text-sm text-muted-foreground">
                 • {item.subtitle}
                </li>
              ))}
            </ul>

          </>
        );
      },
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
