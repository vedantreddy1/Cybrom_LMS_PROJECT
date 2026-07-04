"use client";

import AdvantageForm from "@/components/thirdPage/advantage-form";
import { useRouter } from "next/navigation";


export default function NewAdvantagePage() {
  const router = useRouter();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Create Advantage</h1>
      <AdvantageForm onSuccess={() => router.push("/admin/thirdPage/advantages")} />
    </div>
  );
}
