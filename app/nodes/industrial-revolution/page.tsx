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
      title="Industrial Revolution"
      hook="The economic engine behind many nineteenth-century social and imperial changes."
    >
      <NodeKeyPoints
        points={[
          "Factories reorganised labour around machines and wage work.",
          "Urbanisation created new public health, housing, and class problems.",
          "Industrial power gave states new military and imperial capacity."
]
        }
      />

      <NodeRevisionPrompt>
        Make a chain of consequences from factory production to one political movement.
      </NodeRevisionPrompt>
    </NodePage>
  );
}
