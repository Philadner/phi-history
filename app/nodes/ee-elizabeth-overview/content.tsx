import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England Overview",
  hook: "Elizabeth I ruled a country shaped by religion, hierarchy, and fear of foreign threat.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Elizabeth became queen in 1558 and ruled until 1603.",
          "England was mainly rural, but towns, trade, and politics were changing fast.",
          "Religion, government, and social rank all mattered a great deal in Elizabethan England.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">A changing kingdom</p>
        <p>Most people still lived and worked in the countryside, but towns were growing and more people were linked by trade.</p>
        <p>Elizabeth had to deal with money problems, religious division, and threats from abroad.</p>
        <p>She also had to prove that a woman could rule successfully.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The big themes</p>
        <p>Her government relied on court, Privy Council, Parliament, and local officers.</p>
        <p>Her religious settlement tried to keep Catholics and Protestants under control.</p>
        <p>Social rank was strict, and people were expected to respect those above them.</p>
      </div>

      <NodeRevisionPrompt>
        What made Elizabethan England both stable and tense at the same time?
      </NodeRevisionPrompt>
    </>
  );
}
