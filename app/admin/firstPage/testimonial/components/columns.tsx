"use client";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox"; // ✅ Use correct Checkbox component
import ActionsCell from "./actionCell";

type FormValues = {
  _id:string
  slug: string
  bgcolor: string
  branch: string
  logo?: File | string | null
  image?: File | string | null
}

export const mydata = ({
  refreshData,
}: {
  refreshData: () => void;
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
      accessorKey: "slug",
      header: "Slug",
    },
    {
      accessorKey: "branch",
      header: "Branch",
    },
    {
      accessorKey: "logo",
      header: "Logo",
    },
    {
      accessorKey: "image",
      header: "Image",
    },

    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const testimonial = row.original
        return <ActionsCell testimonial={testimonial} refreshData={refreshData} />
      },
    },

  ];
