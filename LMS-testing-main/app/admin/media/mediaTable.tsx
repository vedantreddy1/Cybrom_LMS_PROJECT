import { DataTable } from "@/components/ui/data-table";
import { getColoumns, MEDIA_TABLE_ITEM } from "./ui/column";

export default function MediaTable({
  data,
  onDelete,
}: {
  data: MEDIA_TABLE_ITEM[];
  onDelete: (id: string) => void;
  // onDelete:(id:string)=>void
}) {
  return (
    <DataTable
      columns={getColoumns(onDelete)}
      data={data}
      tableMinWidthClassName="min-w-[700px]"
    />
  );
}

// export default function MediaTable({ data }: any) {
//   return (
//     <div>
//       {data.map((item: any) => (
//         <div key={item._id}>{item.title}</div>
//       ))}
//     </div>
//   );
// }