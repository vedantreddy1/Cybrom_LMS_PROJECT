"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { toast } from "sonner";
import { programColumns } from "./components/columns";
import { DataTable } from "@/components/ui/data-table";
import type { Program } from "@/types/program";
import { fetchPrograms, deleteProgram } from "./components/actions";
import { ProgramDetailsDialog } from "./components/ProgramDetailsDialog";

export default function ProgramListPage() {
  const [data, setData] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [detailsProgram, setDetailsProgram] = useState<Program | null>(null);

  // Function to load programs from backend
  const loadPrograms = async () => {
    setLoading(true);
    try {
      const programs = await fetchPrograms();
      setData(programs);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch programs");
    } finally {
      setLoading(false);
    }
  };

  // Fetch programs on mount
  useEffect(() => {
    loadPrograms();
  }, []);

  // Delete program with SweetAlert confirmation
  const handleDelete = async (slug: string) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteProgram(slug); // call API to delete
      toast.success("Program deleted successfully");

      // Re-fetch programs after deletion
      await loadPrograms();
    } catch (err: any) {
      console.error(err);
      Swal.fire({
        title: "Error!",
        text: err.message || "Failed to delete program.",
        icon: "error",
      });
    }
  };

  const extendedData = data.map((p) => ({
    ...p,
    _delete: () => handleDelete(p.slug),
    _openDetails: () => setDetailsProgram(p),
  }));

  return (
    <section className="mx-auto w-full min-w-0 max-w-6xl space-y-3 p-4 sm:p-6">
      <ProgramDetailsDialog program={detailsProgram} onClose={() => setDetailsProgram(null)} />
      <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Programs</h1>
      <DataTable
        columns={programColumns}
        data={extendedData}
        loading={loading}
        compact
        tableMinWidthClassName="w-full min-w-[720px]"
      />
    </section>
  );
}
