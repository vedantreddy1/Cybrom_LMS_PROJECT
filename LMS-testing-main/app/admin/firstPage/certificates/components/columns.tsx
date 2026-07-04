"use client"
import { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import ActionsCell from "./actionCell"
import { Badge } from "@/components/ui/badge"

type Content = {
  title: string;
  description: string;
  image: File | null;
  imageUrl?: string;
};

type SmartDashboardForm = {
  _id : string
  slug: string;
  title: string;
  description: string;
  contents: Content[];
};

export const mydata = ({
  refreshData,
}: {
  refreshData: () => void
}): ColumnDef<SmartDashboardForm>[] => [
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
      accessorKey:"logo",
      header:"Logo",
    },
    {
      accessorKey:"title",
      header:"Title",
    },
    {
      accessorKey:"tabtitle",
      header:"Tab Title",
    },
    {
      accessorKey:"subtitle",
      header:"Sub Title",
    },
    
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const smartdashboard = row.original
        return <ActionsCell smartdashboard={smartdashboard} refreshData={refreshData} />
      },
    },
  ]
