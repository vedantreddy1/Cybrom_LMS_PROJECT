"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import USPForm from "@/components/firstPage/usp/USPForm";
import { USPSection } from "@/types/usp";

export default function EditUSPPage() {
  const { id } = useParams();
  const router = useRouter();
  const [data, setData] = useState<USPSection | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/firstpage/usp/${id}`)
      .then(res => res.json())
      .then(json => setData(json))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-center py-6">Loading...</p>;
  if (!data) return <p className="text-center py-6">Section not found.</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit USP Section</h1>
      <USPForm initialData={data} onSuccess={() => router.push("/admin/usp")} />
    </div>
  );
}
