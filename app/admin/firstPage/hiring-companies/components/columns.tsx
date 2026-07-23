"use client";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox"; // ✅ Use correct Checkbox component
import ActionsCell from "./actionCell";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CompanyType {
  _id: string;
  logo: string;
  image: string;
  slug: string;
}

export const mydata = ({
  refreshData,
}: {
  refreshData: () => void;
}): ColumnDef<CompanyType>[] => [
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
      accessorKey: "title1",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Title 1
            <ArrowUpDown />
          </Button>
        )
      },
      cell: ({ row }) => <div className="lowercase">{row.getValue("title1")}</div>
    },
    {
      accessorKey: "title2",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Title 2
            <ArrowUpDown />
          </Button>
        )
      },
      cell: ({ row }) => <div className="lowercase">{row.getValue("title2")}</div>
    },
    {
      accessorKey: "annualSalaries",
      header: "Annual Salaries",
      cell: ({ row }) => {
        const salaries = row.getValue("annualSalaries") as Array<any>
        if (!salaries || salaries.length === 0) return null

        const firstSalary = salaries[0]
        const count = salaries.length

        return (
          <section className="capitalize">
            <div>
              {firstSalary.averageLPA} - {firstSalary.description}{" "}
            {count > 1 && (
              <Badge variant='outline' className="text-sm h-5 w-10 rounded-xs ">
                +{count - 1}
              </Badge>
            )}
            </div>
          </section>
        )
      },
    },
    {
      accessorKey: "placementPartners",
      header: "Placement Partners",
      cell: ({ row }) => {
        const partners = row.getValue("placementPartners") as Array<any>
        if (!partners || partners.length === 0) return null

        const firstPartner = partners[0]
        const count = partners.length

        return (
          <section className="capitalize">
            <div>
              {firstPartner.name} - {firstPartner.description}{" "}
            {count > 1 && (
              <Badge variant='outline' className="text-sm h-5 w-10 rounded-xs ">
                +{count - 1}
              </Badge>
            )}
            </div>
          </section>
        )
      },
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
