import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Armada Defeat Reasons",
  hook: "England won because of ships, tactics, supplies and the failure of Spanish coordination.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "English ships were faster and easier to manoeuvre.",
          "English tactics used long range cannon fire instead of boarding.",
          "The Armada had supply problems and could not meet Parma&apos;s army on time.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">English strengths</p>
        <p>New galleons were built to move faster and fire more effectively.</p>
        <p>Drake and other commanders had experience of sea battles.</p>
        <p>The English also used fireships to break the Armada at Calais.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Spanish weaknesses</p>
        <p>The Armada was badly supplied and had spent too long at sea.</p>
        <p>Spanish tactics did not work against English distance attacks.</p>
        <p>Communication with Parma in the Netherlands was too slow.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main reasons the Armada was defeated?
      </NodeRevisionPrompt>
    </>
  );
}
