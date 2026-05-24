import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabeth in 1558: Strengths",
  hook: "Elizabeth used intelligence, confidence, and careful image making to strengthen her rule.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Elizabeth was highly educated and spoke Latin, Greek, French, and Italian.",
          "She understood politics, made strong speeches, and knew how to choose advisers.",
          "She tried to look like the rightful queen and said she was no ordinary woman.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Mind and image</p>
        <p>Elizabeth used her education and speaking skills to win support.</p>
        <p>She also tried to make her mother look more respectable so her own claim seemed stronger.</p>
        <p>She understood that being a woman could be a weakness, so she turned it into part of her image.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Winning support</p>
        <p>Elizabeth wanted people to see her as a capable ruler who could keep order.</p>
        <p>She also aimed to find a middle way in religion so that more people could accept her rule.</p>
      </div>

      <NodeRevisionPrompt>
        How did Elizabeth turn her weaknesses into strengths?
      </NodeRevisionPrompt>
    </>
  );
}
