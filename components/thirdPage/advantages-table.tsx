"use client";
import Link from "next/link";
import { Advantage } from "@/types/advantage";

interface Props {
  data: Advantage[];
  onDelete: (id: string) => void;
}

export default function AdvantagesTable({ data, onDelete }: Props) {
  return (
    <table className="min-w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-2 border">Heading</th>
          <th className="p-2 border">Sub Heading</th>
          <th className="p-2 border">Items</th>
          <th className="p-2 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((adv) => (
          <tr key={adv._id}>
            <td className="p-2 border">{adv.heading}</td>
            <td className="p-2 border">{adv.subHeading}</td>
            <td className="p-2 border">{adv.advantages?.length ?? 0}</td>
            <td className="p-2 border space-x-2">
              <Link
                href={`/admin/thirdPage/advantages/${adv._id}/edit`}
                className="text-blue-500 hover:underline"
              >
                Edit
              </Link>
              <button
                onClick={() => onDelete(adv._id!)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
