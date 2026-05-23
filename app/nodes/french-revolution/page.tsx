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
      title="French Revolution"
      hook="A revolution that remade France and sent political shockwaves across Europe."
    >
      <NodeKeyPoints
        points={[
          "The Estates-General exposed tensions between privilege and representation.",
          "The revolution moved through constitutional, republican, and terror phases.",
          "Napoleon rose from the instability and exported many reforms by conquest."
]
        }
      />

      <NodeRevisionPrompt>
        Was the French Revolution driven more by ideas, social inequality, or financial crisis?
      </NodeRevisionPrompt>
    </NodePage>
  );
}
