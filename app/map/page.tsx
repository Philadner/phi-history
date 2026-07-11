import { HistoryWorkspace } from "@/app/components/HistoryWorkspace";
import { nodeById } from "@/app/data/history-map";

type MapPageProps = {
  searchParams?: Promise<{
    node?: string | string[];
  }>;
};

export default async function MapPage({ searchParams }: MapPageProps) {
  const params = await searchParams;
  const nodeParam = Array.isArray(params?.node) ? params.node[0] : params?.node;
  const initialNodeId = nodeParam && nodeById.has(nodeParam) ? nodeParam : null;

  return <HistoryWorkspace basePath="/map" initialNodeId={initialNodeId} />;
}
