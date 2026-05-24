import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Road to War with Spain",
  hook: "War grew out of religion, politics, the Netherlands and repeated tension-building actions.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Drake, the Netherlands and Mary, Queen of Scots all increased tension.",
          "Philip II wanted to defend Catholic interests and protect Spanish power.",
          "Elizabeth feared a Spanish attack and supported the Dutch rebels to weaken Spain.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">How war built up</p>
        <p>Religion made conflict sharper because Spain was Catholic and England was Protestant.</p>
        <p>Mary, Queen of Scots also made Elizabeth fear that Spain could help a rival claimant.</p>
        <p>Both sides kept taking actions that made peace harder.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it became war</p>
        <p>Elizabeth finally signed the Treaty of Nonsuch in 1585.</p>
        <p>That meant English troops would help the Dutch against Spain.</p>
        <p>By then the road to war was already well advanced.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main causes of war between England and Spain?
      </NodeRevisionPrompt>
    </>
  );
}
