import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Raid of Cadiz",
  hook: "Drake attacked Cadiz to slow Spain down, damage Armada preparation and show England could strike first.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Drake attacked Cadiz harbour in 1587 just before the Armada sailed.",
          "The raid damaged Spanish ships and destroyed supplies for the invasion fleet.",
          "It bought Elizabeth more time to prepare and made Philip II furious.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What Drake did</p>
        <p>Drake convinced Elizabeth that attack was the best defence, then launched a daring raid on Cadiz in 1587.</p>
        <p>The attack damaged Spanish shipping so badly that it became known as the singeing of the King of Spain&apos;s beard.</p>
        <p>Afterwards Drake headed north, destroyed Portuguese ships used to store food and captured the treasure ship San Felipe.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>The raid weakened Spanish supplies, destroyed food stores and helped delay the Armada by about 12 months.</p>
        <p>It also sent a clear signal that England was willing to strike Spain directly rather than just wait for invasion.</p>
        <p>The raid was profitable too, because Drake returned with the treasure ship and a large haul that boosted English confidence.</p>
      </div>

      <NodeRevisionPrompt>
        Why was the Raid of Cadiz important?
      </NodeRevisionPrompt>
    </>
  );
}
