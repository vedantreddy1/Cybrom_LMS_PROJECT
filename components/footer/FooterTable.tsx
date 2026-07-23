"use client";

import { DataTable } from "@/components/ui/data-table";
import { footerColumns } from "./FooterColumns";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function FooterTable() {
  const { data, error } = useSWR("/api/footer", fetcher);

  if (error) return <div>Error loading footers</div>;
  if (!data) return <div>Loading...</div>;

  return <DataTable columns={footerColumns} data={data} />;
}
