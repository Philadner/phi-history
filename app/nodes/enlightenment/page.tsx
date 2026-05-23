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
      title="Enlightenment Ideas"
      hook="The intellectual toolkit behind several later political shocks."
    >
      <NodeKeyPoints
        points={[
          "Reason and evidence challenged inherited authority.",
          "Natural rights and consent became language people could use against rulers.",
          "Ideas spread through print, salons, pamphlets, and education."
]
        }
      />

      <NodeRevisionPrompt>
        Explain how Enlightenment ideas could be both inspiring and threatening to eighteenth-century governments.
      </NodeRevisionPrompt>
    </NodePage>
  );
}
