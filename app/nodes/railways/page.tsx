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
      title="Railway Expansion"
      hook="A transport technology that compressed distance and changed what governments could do."
    >
      <NodeKeyPoints
        points={[
          "Railways moved goods and people faster and cheaper.",
          "They supported industrial growth by connecting coal, factories, ports, and markets.",
          "They also helped armies and empires project power inland."
]
        }
      />

      <NodeRevisionPrompt>
        Give two reasons railways mattered beyond transport.
      </NodeRevisionPrompt>
    </NodePage>
  );
}
