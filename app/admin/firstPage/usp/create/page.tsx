
"use client";
import USPForm from "@/components/firstPage/usp/USPForm";
import { useRouter } from "next/navigation";

export default function CreateUSPPage() {
  const router = useRouter();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Create USP Section</h1>
      <USPForm onSuccess={() => router.push("/admin/firstPage/usp")} />
    </div>
  );
}
