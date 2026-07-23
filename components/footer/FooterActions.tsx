"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Swal from "sweetalert2";

export default function FooterActions({ id }: { id: string }) {
  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will delete the footer permanently",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      await fetch(`/api/footer/${id}`, { method: "DELETE" });
      Swal.fire("Deleted!", "Footer has been deleted.", "success").then(() => {
        window.location.reload();
      });
    }
  };

  return (
    <div className="flex gap-2">
      <Link href={`/admin/footer/edit/${id}`}>
        <Button size="sm">EditS</Button>
      </Link>
      <Button size="sm" variant="destructive" onClick={handleDelete}>
        Delete
      </Button>
    </div>
  );
}
