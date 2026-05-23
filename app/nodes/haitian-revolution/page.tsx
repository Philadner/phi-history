import { NodePage } from "@/app/components/NodePage";
import { nodeMetadata } from "@/app/components/nodeMetadata";
import { node } from "./manifest";

export const metadata = nodeMetadata(node);

export default function Page() {
  return (
    <NodePage node={node}>
      <section className="node-section">
        <h2>Page Notes</h2>
        <p>
          This is now a real standalone route, so this section can grow into
          unique Haitian Revolution revision content without changing the map.
        </p>
      </section>
    </NodePage>
  );
}
