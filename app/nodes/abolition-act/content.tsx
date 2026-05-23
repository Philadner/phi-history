import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Slavery Abolition Act",
  hook: "A legal victory shaped by resistance, campaigning, economics, and empire.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Abolition was pushed by enslaved resistance and organised campaigners.",
          "The act compensated enslavers, not formerly enslaved people.",
          "Freedom remained constrained through apprenticeship and colonial power.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Why is abolition hard to explain using only the actions of Parliament?
      </NodeRevisionPrompt>
    </>
  );
}
