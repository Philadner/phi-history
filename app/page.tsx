import { HistoryWorkspace } from "@/app/components/HistoryWorkspace";
import { nodeById } from "@/app/data/history-map";

type HomeProps = {
  searchParams?: Promise<{
    node?: string | string[];
  }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const nodeParam = Array.isArray(params?.node) ? params.node[0] : params?.node;
  const initialNodeId = nodeParam && nodeById.has(nodeParam) ? nodeParam : null;

  return <HistoryWorkspace initialNodeId={initialNodeId} />;
}
