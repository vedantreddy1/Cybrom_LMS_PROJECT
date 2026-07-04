"use client"
import { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import ActionsCell from "./actionCell"
import { Badge } from "@/components/ui/badge"

type RecognizeFormData = {
  _id: string
  maintitle?: string
  subtitle?: string
  logo: { logo?: FileList }[]
  title?: string
  description?: string
  button?: string
  buttonlink?: string
  certificate?: FileList
  seal?: FileList
  bgimage?: FileList
  cards: { icon?: FileList; title?: string; description?: string }[]
  otherrecognizetitle?: string
  companylogos: { logo?: FileList }[]
}
export const mydata = ({
  refreshData,
}: {
  refreshData: () => void
}): ColumnDef<RecognizeFormData>[] => [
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
      accessorKey: "maintitle",
      header: "Main Title",
    },
    {
      accessorKey: "subtitle",
      header: "Sub-Title",
    },
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "description",
      header: "Description",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const recognised = row.original
        return <ActionsCell recognised={recognised} refreshData={refreshData} />
      },
    },
  ]
