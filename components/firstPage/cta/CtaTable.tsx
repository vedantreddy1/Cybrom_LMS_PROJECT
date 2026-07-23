// components/cta/CtaTable.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Swal from "sweetalert2";
type CTAButton = {
    text: string;
    link: string;
    style?: string;
};
type CTA = {
    _id: string;
    title: string;
    tagline?: string;
    description?: string;
    image?: string;
    images?: string[];
    button?: CTAButton;
    createdAt?: string;
};

export default function CtaTable() {
    const [data, setData] = useState<CTA[]>([]);
    const [loading, setLoading] = useState(false);
    const [q, setQ] = useState("");
    const [sortBy, setSortBy] = useState<"createdAt" | "title">("createdAt");
    const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
    const [page, setPage] = useState(1);
    const pageSize = 8;

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/firstpage/cta");
            if (!res.ok) throw new Error("Failed to load");
            const json = await res.json();
            setData(json);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // filtered + sorted
    const processed = useMemo(() => {
        let list = [...data];
        if (q.trim()) {
            const term = q.toLowerCase();
            list = list.filter(
                (c) =>
                    c.title?.toLowerCase().includes(term) ||
                    c.tagline?.toLowerCase().includes(term) ||
                    c.description?.toLowerCase().includes(term)
            );
        }
        list.sort((a, b) => {
            const aVal = (a as any)[sortBy] || "";
            const bVal = (b as any)[sortBy] || "";
            if (sortBy === "createdAt") {
                const ad = new Date(aVal).getTime();
                const bd = new Date(bVal).getTime();
                return sortDir === "asc" ? ad - bd : bd - ad;
            }
            // title fallback
            return sortDir === "asc"
                ? String(aVal).localeCompare(String(bVal))
                : String(bVal).localeCompare(String(aVal));
        });
        return list;
    }, [data, q, sortBy, sortDir]);

    const total = processed.length;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const paged = processed.slice((page - 1) * pageSize, page * pageSize);



    const handleDelete = async (id: string) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel",
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`/api/firstpage/cta/${id}`, { method: "DELETE" });
                if (!res.ok) throw new Error("Failed to delete");

                setData((s) => s.filter((it) => it._id !== id));

                Swal.fire("Deleted!", "Your CTA has been deleted.", "success");
            } catch (err) {
                console.error(err);
                Swal.fire("Error", "Something went wrong while deleting.", "error");
            }
        }
    };


    const toggleSort = (col: "createdAt" | "title") => {
        if (sortBy === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        else {
            setSortBy(col);
            setSortDir("desc");
        }
    };

    return (
        <div className="p-4 bg-white rounded-lg shadow">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                    <Input placeholder="Search title, tagline, description..." value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
                    <Button onClick={() => { setQ(""); setPage(1); }}>Clear</Button>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="ghost" onClick={() => toggleSort("createdAt")}>
                        Sort: Date {sortBy === "createdAt" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                    </Button>
                    <Button variant="ghost" onClick={() => toggleSort("title")}>
                        Sort: Title {sortBy === "title" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                    </Button>
                    <Link href="/admin/firstPage/cta/create"><Button>Add CTA</Button></Link>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full table-auto">
                    <thead className="text-left text-sm text-gray-600">
                        <tr>
                            <th className="px-3 py-2">Title</th>
                            <th className="px-3 py-2 hidden sm:table-cell">Tagline</th>
                            <th className="px-3 py-2">Image</th>
                            <th className="px-3 py-2 hidden md:table-cell">Button</th>
                            <th className="px-3 py-2">Created</th>
                            <th className="px-3 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6} className="p-6 text-center">Loading…</td></tr>
                        ) : paged.length === 0 ? (
                            <tr><td colSpan={6} className="p-6 text-center">No CTAs found.</td></tr>
                        ) : (
                            paged.map((cta) => (
                                <tr key={cta._id} className="border-t">
                                    <td className="px-3 py-3 align-top">
                                        <div className="font-semibold">{cta.title}</div>
                                        <div className="text-xs text-gray-500">{cta.description?.slice(0, 80)}</div>
                                    </td>
                                    <td className="px-3 py-3 hidden sm:table-cell align-top">{cta.tagline}</td>
                                    <td className="px-3 py-3 align-top">
                                        {cta.images && cta.images.length > 0 ? (
                                            <div className="flex gap-2">
                                                {cta.images.map((url, i) => (
                                                    <img
                                                        key={i}
                                                        src={url}
                                                        alt={cta.title}
                                                        className="w-20 h-12 object-cover rounded"
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            "—"
                                        )}
                                    </td>

                                    <td className="px-3 py-3 hidden md:table-cell align-top">
                                        {cta.button ? (
                                            <a href={cta.button.link} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                                                {cta.button.text}
                                            </a>
                                        ) : (
                                            "—"
                                        )}
                                    </td>
                                    <td className="px-3 py-3 align-top text-sm text-gray-500">{new Date(cta.createdAt || "").toLocaleString()}</td>
                                    <td className="px-3 py-3 align-top">
                                        <div className="flex gap-2">
                                            <Link href={`/admin/firstPage/cta/edit/${cta._id}`} className="inline-block"><Button size="sm" variant="outline">Edit</Button></Link>
                                            <Button size="sm" variant="destructive" onClick={() => handleDelete(cta._id)}>Delete</Button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* pagination */}
            <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-600">Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}</div>
                <div className="flex items-center gap-2">
                    <Button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</Button>
                    <div className="px-3 py-1 border rounded">{page} / {pages}</div>
                    <Button disabled={page >= pages} onClick={() => setPage((p) => Math.min(pages, p + 1))}>Next</Button>
                </div>
            </div>
        </div>
    );
}
