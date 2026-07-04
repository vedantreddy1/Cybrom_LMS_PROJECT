"use client";
import useSWR from "swr";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState } from "react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function SeoListClient() {
  const { data, error, mutate } = useSWR("/api/seo", fetcher);

  // ----------------------------
  // Columns dropdown
  // ----------------------------
  const allColumns = [
    { key: "slug", label: "Page" },
    { key: "metaTitle", label: "Title" },
    { key: "metaDescription", label: "Meta Description" },
    { key: "canonical", label: "Canonical" },
    { key: "robots", label: "Robots" },
  ];

  const [visibleColumns, setVisibleColumns] = useState<string[]>(allColumns.map(c => c.key));

  const toggleColumn = (key: string) => {
    setVisibleColumns(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  // ----------------------------
  // Delete handler
  // ----------------------------
  const handleDelete = async (id: string) => {
    if (!confirm("Delete this SEO record?")) return;
    try {
      const res = await fetch(`/api/seo/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        toast.success("Deleted");
        mutate(); // refresh
      } else {
        toast.error(json.message || "Delete failed");
      }
    } catch (err: any) {
      toast.error(err.message || "Error");
    }
  };

  if (error) return <div>Error loading</div>;
  if (!data) return <div>Loading...</div>;

  const items = data.data || [];

  return (
    <div className="space-y-4">
      {/* ----------------------------
          Columns Dropdown
      ---------------------------- */}
      <div>
        <label className="font-semibold mr-2">Show Columns:</label>
        {allColumns.map(col => (
          <label key={col.key} className="mr-4">
            <input
              type="checkbox"
              checked={visibleColumns.includes(col.key)}
              onChange={() => toggleColumn(col.key)}
              className="mr-1"
            />
            {col.label}
          </label>
        ))}
      </div>

      {/* ----------------------------
          Table
      ---------------------------- */}
      <div className="overflow-x-auto">
        <table className="table-auto w-full">
          <thead>
            <tr className="text-left">
              {allColumns
                .filter(col => visibleColumns.includes(col.key))
                .map(col => (
                  <th key={col.key} className="p-2">{col.label}</th>
                ))}
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((s: any) => (
              <tr key={s._id} className="border-t">
                {allColumns
                  .filter(col => visibleColumns.includes(col.key))
                  .map(col => (
                    <td key={col.key} className="p-2">
                      {col.key === "metaDescription"
                        ? s[col.key]
                          ? s[col.key].slice(0, 80) + (s[col.key].length > 80 ? "..." : "")
                          : "—"
                        : s[col.key] || "—"}
                    </td>
                  ))}
                <td className="p-2 flex gap-2">
                  <Link href={`/admin/seo/${s._id}/edit`}>
                    <Button size="sm">Edit</Button>
                  </Link>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(s._id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
