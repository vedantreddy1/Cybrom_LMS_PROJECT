"use client"
import { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import ActionsCell from "./actionCell"

type AlumniFormData = {
  _id: string;
  slug: string;
  heading: string;
  companylogo: { file: File | null }[];
  whyus: {
    logo: File | null;
    title: string;
    description: string;
  }[];
  buttontext: string;
  buttonlink: string;
  image: File | null;
  bgimage: File | null;
};
export const mydata = ({
  refreshData,
}: {
  refreshData: () => void
}): ColumnDef<AlumniFormData>[] => [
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
      accessorKey: "whyusimg",
      header: "Whyus Image",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("logo")}</span>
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
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("title")}</span>
      ),
    },
  
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const whyus = row.original
        return <ActionsCell whyus={whyus} refreshData={refreshData} />
      },
    },
  ]
