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
      title="Women's Suffrage"
      hook="A long campaign over citizenship, gender, work, and political power."
    >
      <NodeKeyPoints
        points={[
          "Suffragists and suffragettes used different tactics toward the same broad aim.",
          "Arguments drew on rights, contribution to society, and democratic fairness.",
          "The First World War changed public debates, but did not single-handedly cause reform."
]
        }
      />

      <NodeRevisionPrompt>
        How far did war work change the argument for women&apos;s suffrage?
      </NodeRevisionPrompt>
    </NodePage>
  );
}
