"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { Advantage } from "@/types/advantage";
import AdvantageForm from "@/components/thirdPage/advantage-form";


export default function EditAdvantagePage() {
    const { id } = useParams();
    const router = useRouter();
    const [data, setData] = useState<Advantage | null>(null);

    useEffect(() => {
        async function fetchData() {
            const res = await fetch(`/api/thirdpage/advantages/${id}`);
            const json = await res.json();
            setData(json);
        }
        fetchData();
    }, [id]);

    if (!data) return <div className="p-6">Loading...</div>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Edit Advantage</h1>
            <AdvantageForm
                initialData={data}
                onSuccess={() => router.push("/admin/thirdPage/advantages")}
                onCancel={() => router.push("/admin/thirdPage/advantages")}
            />
        </div>
    );
}
