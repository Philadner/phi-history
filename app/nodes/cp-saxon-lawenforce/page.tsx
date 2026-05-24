import { NodePage } from "@/app/components/NodePage";
import { nodeMetadata } from "@/app/components/nodeMetadata";
import NodeContent, { nodePage } from "./content";
import { node } from "./manifest";

export const metadata = nodeMetadata(node);

export default function Page() {
  return (
    <NodePage node={node} title={nodePage.title} hook={nodePage.hook}>
      <NodeContent />
    </NodePage>
  );
}

