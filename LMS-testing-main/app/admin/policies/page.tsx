"use client";
import React, { useEffect, useState } from "react";
import DataTable from "@/components/policy/DataTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminPoliciesPage() {
  const [policies, setPolicies] = useState([]);
  const router = useRouter();

  const fetchPolicies = async () => {
    const res = await axios.get("/api/policies");
    setPolicies(res.data);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure to delete?")) return;
    await axios.delete(`/api/policies/${id}`);
    fetchPolicies();
  };

  const handleEdit = (id: string) => router.push(`/admin/policies/create?id=${id}`);

  useEffect(() => {
    fetchPolicies();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Policies</h1>
        <Link href="/admin/policies/create">
          <Button>Add Policy</Button>
        </Link>
      </div>
      <DataTable data={policies} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
