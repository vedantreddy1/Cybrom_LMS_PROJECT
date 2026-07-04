"use client";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox"; // ✅ Use correct Checkbox component
import ActionsCell from "./actionCell";
import Image from "next/image";

interface StudentType {
  _id: string;
  studentname: string;
  collegename: string;
  passoutyear: string;
  coursefromcybrom: string;
  placedat: string;
}

export const mydata = ({
  refreshData,
}: {
  refreshData: () => void;
}): ColumnDef<StudentType>[] => [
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
      accessorKey: "studentname",
      header: "Student Name",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("studentname")}</span>
      ),
    },
    {
      accessorKey: "collegename",
      header: "College Name",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("collegename")}</span>
      ),
    },
    {
      accessorKey: "passoutyear",
      header: "Passout Year",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("passoutyear")}</span>
      ),
    },
    {
      accessorKey: "coursefromcybrom",
      header: "Course From Cybrom",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("coursefromcybrom")}</span>
      ),
    },
    {
      accessorKey: "placedat",
      header: "Placed At",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("placedat")}</span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const student = row.original;
        return <ActionsCell student={student} refreshData={refreshData} />;
      },
    },
  ];
