"use client";

import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import Link from "next/link";
import FooterActions from "./FooterActions"; 
import { FooterType } from "@/types/footer";

export const footerColumns: ColumnDef<FooterType>[] = [
 {
  accessorKey: "companyLogo",
  header: "Logo",
  cell: ({ row }) => {
    const logo = row.original.companyLogo?.logo || null;
    return logo && logo.trim() !== "" ? (
      <Image
        src={logo}
        alt="Company Logo"
        width={40}
        height={40}
        className="rounded"
      />
    ) : (
      <span className="text-gray-400">No Logo</span>
    );
  },
},
{
  accessorKey: "companyName",
  header: "Company Name",
},
{
    accessorKey: "companyDescription",
    header: "Description",
  },
  {
    accessorKey: "quickLinks",
    header: "Quick Links",
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        {row.original.quickLinks?.map(
          (link: { label: string; url: string }, i: number) => (
            <Link
              key={i}
              href={link.url}
              target="_blank"
              className="text-blue-500 hover:underline text-sm"
            >
              {link.label}
            </Link>
          )
        )}
      </div>
    ),
  },
  {
    accessorKey: "extraLinks",
    header: "Extra Links",
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        {row.original.extraLinks?.map(
          (link: { label: string; url: string }, i: number) => (
            <Link
              key={i}
              href={link.url}
              target="_blank"
              className="text-blue-500 hover:underline text-sm"
            >
              {link.label}
            </Link>
          )
        )}
      </div>
    ),
  },
  {
    accessorKey: "policies",
    header: "Policies",
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        {row.original.policies?.map(
          (policy: { label: string; url: string }, i: number) => (
            <Link
              key={i}
              href={policy.url}
              target="_blank"
              className="text-blue-500 hover:underline text-sm"
            >
              {policy.label}
            </Link>
          )
        )}
      </div>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => <FooterActions id={row.original._id} />,
  },
];
