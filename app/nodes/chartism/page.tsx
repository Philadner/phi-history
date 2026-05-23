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
      title="Chartism"
      hook="Industrial society asking who deserved a political voice."
    >
      <NodeKeyPoints
        points={[
          "Chartists demanded votes for men, secret ballots, and fairer representation.",
          "Petitions and mass meetings showed organised working-class pressure.",
          "Many demands were rejected at the time but achieved later."
]
        }
      />

      <NodeRevisionPrompt>
        Why might industrial workers have linked economic hardship to voting reform?
      </NodeRevisionPrompt>
    </NodePage>
  );
}
