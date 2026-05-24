import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Acts of Supremacy and Uniformity",
  hook: "These laws gave Elizabeth control of the church and made worship more uniform.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Act of Supremacy made Elizabeth the Supreme Governor and required an oath of loyalty.",
          "The Act of Uniformity set out the English prayer book, church attendance, and rules for worship.",
          "Royal Injunctions added extra instructions, including control over preaching and church decoration.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Act of Supremacy</p>
        <p>Elizabeth was the head of the Church in England, not the Pope.</p>
        <p>Clergy and royal officials had to swear loyalty to her.</p>
        <p>This linked religious obedience with loyalty to the monarchy.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Act of Uniformity and Royal Injunctions</p>
        <p>Everyone had to use the new English prayer book and attend church regularly.</p>
        <p>Churches could still have some decoration, and priests were told what they could wear and say.</p>
        <p>These rules were meant to push the same religion across the whole country.</p>
      </div>

      <NodeRevisionPrompt>
        What did the acts change about church life?
      </NodeRevisionPrompt>
    </>
  );
}
