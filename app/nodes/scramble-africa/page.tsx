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
      title="Scramble for Africa"
      hook="Industrial power, rivalry, and racist ideology turned into territorial conquest."
    >
      <NodeKeyPoints
        points={[
          "European powers sought resources, prestige, and strategic advantage.",
          "The Berlin Conference formalised rules among Europeans, not Africans.",
          "Imperial rivalry contributed to tensions before the First World War."
]
        }
      />

      <NodeRevisionPrompt>
        Connect industrialisation to imperial expansion in three steps.
      </NodeRevisionPrompt>
    </NodePage>
  );
}
