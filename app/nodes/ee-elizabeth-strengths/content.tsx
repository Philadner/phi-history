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
          "She used image and performance to look like the rightful queen and to make her gender look less like a weakness.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Mind and image</p>
        <p>Elizabeth&apos;s education gave her confidence in public, and her ability to speak well helped her control the court.</p>
        <p>She understood that her birth and her mother, Anne Boleyn, were attacked by critics, so she worked hard to present herself as legitimate.</p>
        <p>By showing intelligence, authority, and self-control, she turned a possible weakness into a political strength.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Winning support</p>
        <p>Elizabeth wanted people to see her as a capable ruler who could keep order and avoid the chaos of civil war.</p>
        <p>She aimed to find a middle way in religion so that more people could accept her rule without forcing the country into open conflict.</p>
        <p>That combination of intelligence, caution, and confidence made her harder to challenge than many enemies expected in 1558.</p>
      </div>

      <NodeRevisionPrompt>
        How did Elizabeth turn her weaknesses into strengths?
      </NodeRevisionPrompt>
    </>
  );
}
