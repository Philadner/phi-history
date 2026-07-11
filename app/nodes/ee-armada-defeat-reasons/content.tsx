import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Armada Defeat Reasons",
  hook: "England won because of ships, tactics, fireships, supplies and the failure of Spanish coordination.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "English ships were faster and easier to manoeuvre.",
          "English tactics used long-range cannon fire instead of boarding.",
          "The Armada had supply problems and could not meet Parma's army on time.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">English strengths</p>
        <p>New galleons were built to move faster and fire more effectively, so the English could keep their distance and keep shooting.</p>
        <p>Drake, Howard and Hawkins had real sea-battle experience, which helped the English commanders stay aggressive.</p>
        <p>The fireships at Calais broke the Armada&apos;s formation and turned a difficult fight into a panic for Spain.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Spanish weaknesses</p>
        <p>The Armada was badly supplied and had spent too long at sea before the decisive fighting began.</p>
        <p>Spanish tactics did not work against English distance attacks, because boarding needed a close fight that the English refused to give them.</p>
        <p>Communication with Parma in the Netherlands was too slow, so the two halves of the invasion plan never connected.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main reasons the Armada was defeated?
      </NodeRevisionPrompt>
    </>
  );
}
