import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Raid of Cadiz",
  hook: "Drake attacked Cadiz to slow Spain down and damage Armada preparation.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Drake attacked Cadiz harbour in 1587.",
          "The raid damaged Spanish ships and destroyed supplies for the Armada.",
          "It bought Elizabeth more time to prepare for war.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What Drake did</p>
        <p>Drake convinced Elizabeth that attack was the best defence.</p>
        <p>The raid damaged Spanish shipping and captured a treasure ship.</p>
        <p>It was called the singeing of the King of Spain.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>The raid weakened Spanish supplies and delayed their attack plans.</p>
        <p>It also showed that England was willing to strike first.</p>
        <p>That made the war feel more immediate.</p>
      </div>

      <NodeRevisionPrompt>
        Why was the Raid of Cadiz important?
      </NodeRevisionPrompt>
    </>
  );
}
