import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import axios from "axios";

export interface MEDIA_TABLE_ITEM {
  _id: string;
  title: string;
  imageUrl: string;
  category: string;
}

export const getColoumns=(onDelete:(id:string)=>void): ColumnDef<MEDIA_TABLE_ITEM>[] => [
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "imageUrl",
    header: "Image",
    cell: ({ row }) => (
      <Image
        src={row.original.imageUrl}
        alt={row.original.title}
        width={60}
        height={60}
        className="rounded-md object-cover"
      />
    ),
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <Button onClick={() => onDelete(row.original._id)}>Delete</Button>
    ),
  },
];

