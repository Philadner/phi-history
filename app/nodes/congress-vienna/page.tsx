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
      title="Congress of Vienna"
      hook="Europe's attempt to put the revolutionary age back into a controlled box."
    >
      <NodeKeyPoints
        points={[
          "Great powers aimed for balance, legitimacy, and containment of France.",
          "The settlement restored monarchies while accepting some territorial change.",
          "It shaped nineteenth-century diplomacy and imperial competition."
]
        }
      />

      <NodeRevisionPrompt>
        Why did European leaders care so much about balance of power after 1815?
      </NodeRevisionPrompt>
    </NodePage>
  );
}
