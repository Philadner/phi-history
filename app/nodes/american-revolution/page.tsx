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
      title="American Revolution"
      hook="A colonial rebellion that became a working example of republican government."
    >
      <NodeKeyPoints
        points={[
          "Taxation and representation were core flashpoints.",
          "The Declaration of Independence framed rebellion around rights.",
          "Its success made later revolutionaries believe change was possible."
]
        }
      />

      <NodeRevisionPrompt>
        Compare the American Revolution&apos;s causes with one later revolution on the map.
      </NodeRevisionPrompt>
    </NodePage>
  );
}
