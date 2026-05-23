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
      title="First World War"
      hook="The map's pressures converge into a global conflict fought with industrial systems."
    >
      <NodeKeyPoints
        points={[
          "Long-term causes included alliances, imperial rivalry, arms races, and nationalism.",
          "Industrial technology shaped the scale and character of fighting.",
          "The war accelerated political and social change, including suffrage reform."
]
        }
      />

      <NodeRevisionPrompt>
        Choose three earlier nodes and explain how each helps explain the First World War.
      </NodeRevisionPrompt>
    </NodePage>
  );
}
