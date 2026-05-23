import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";
import { NodePage } from "@/app/components/NodePage";
import { nodeMetadata } from "@/app/components/nodeMetadata";
import { node } from "./manifest";

export const metadata = nodeMetadata(node);

export default function Page() {
  return (
    <NodePage
      node={node}
      title="Napoleonic Wars"
      hook="A military explosion from revolutionary France into continental empire."
    >
      <NodeKeyPoints
        points={[
          "Napoleon combined military success with administrative reform.",
          "Conquest spread the Napoleonic Code and nationalist reactions.",
          "The wars ended with a conservative settlement at Vienna."
]
        }
      />

      <NodeRevisionPrompt>
        Explain one way Napoleon preserved revolutionary change and one way he betrayed it.
      </NodeRevisionPrompt>
    </NodePage>
  );
}
