"use client";

import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import HeroForm from "./HeroForm";
import { toast } from "sonner";

export type Hero = {
  _id: string;
  bgImage: { url: string; public_id: string };
  logoImage: { url: string; public_id: string };
  highlightText: string;
  title: string;
  content: string;
  buttonText: string;
};

export default function HeroTable({ data }: { data: Hero[] }) {
  const router = useRouter();

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/homepage/hero/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Hero deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete hero");
    }
  };

  const columns: ColumnDef<Hero>[] = [
    {
      accessorKey: "bgImage",
      header: "Background",
      cell: ({ row }) => (
        <Image
          src={row.original.bgImage?.url}
          alt="bg"
          width={60}
          height={40}
          className="rounded-md object-cover"
        />
      ),
    },
    {
      accessorKey: "logoImage",
      header: "Logo",
      cell: ({ row }) => (
        <Image
          src={row.original.logoImage?.url}
          alt="logo"
          width={40}
          height={40}
          className="rounded-md object-contain"
        />
      ),
    },
    { accessorKey: "highlightText", header: "Highlight" },
    { accessorKey: "title", header: "Title" },
    { accessorKey: "buttonText", header: "Button" },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Modal
            trigger={<Button variant="outline" size="sm">Edit</Button>}
            title="Edit Hero"
          >
            <HeroForm initialData={row.original} />
          </Modal>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(row.original._id)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Modal trigger={<Button>Add Hero</Button>} title="Add New Hero">
        <HeroForm />
      </Modal>
      {data?.length ? (
        <DataTable columns={columns} data={data} />
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
          No hero entries found.
        </div>
      )}
    </div>
  );
}
