import MasterTable from "@/components/admin/masters/MasterTable";
import { MASTER_CONFIG } from "@/lib/masters-config";

interface Props {
  params: Promise<{
    type: string;
  }>;
}

export default async function MasterPage({ params }: Props) {
  const { type } = await params;
  const config = MASTER_CONFIG[type as keyof typeof MASTER_CONFIG];

  if (!config) {
    return <div>Invalid master type</div>;
  }
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{config.title}</h1>
      <MasterTable
        title={config.title}
        endpoint={config.endpoint}
        fields={config.fields || []}
      />
    </div>
  );
}
