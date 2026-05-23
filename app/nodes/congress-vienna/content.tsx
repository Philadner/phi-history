import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Congress of Vienna",
  hook: "Europe's attempt to put the revolutionary age back into a controlled box.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Great powers aimed for balance, legitimacy, and containment of France.",
          "The settlement restored monarchies while accepting some territorial change.",
          "It shaped nineteenth-century diplomacy and imperial competition.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Why did European leaders care so much about balance of power after 1815?
      </NodeRevisionPrompt>
    </>
  );
}
