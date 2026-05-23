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
      title="Slavery Abolition Act"
      hook="A legal victory shaped by resistance, campaigning, economics, and empire."
    >
      <NodeKeyPoints
        points={[
          "Abolition was pushed by enslaved resistance and organised campaigners.",
          "The act compensated enslavers, not formerly enslaved people.",
          "Freedom remained constrained through apprenticeship and colonial power."
]
        }
      />

      <NodeRevisionPrompt>
        Why is abolition hard to explain using only the actions of Parliament?
      </NodeRevisionPrompt>
    </NodePage>
  );
}
