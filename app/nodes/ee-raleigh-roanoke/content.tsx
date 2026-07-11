import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Raleigh and Roanoke",
  hook: "Raleigh's attempts at colonisation showed how hard it was to settle and survive in North America.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Elizabeth gave Raleigh permission to colonise Virginia in 1584.",
          "The 1585 voyage led to a settlement at Roanoke Island under Sir Richard Grenville.",
          "The 1587 voyage ended with the famous Lost Colony.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The first settlement</p>
        <p>In 1584 Elizabeth gave Raleigh a patent to explore and seize land in North America for England.</p>
        <p>His 1585 voyage sent two small ships first, then Sir Richard Grenville led a larger expedition that left 108 soldiers to guard Roanoke and the nearby area.</p>
        <p>The settlement began badly when Grenville&apos;s ship hit rocks and damaged supplies and seed crops.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The Lost Colony</p>
        <p>Raleigh learned from the first failure and sent families rather than soldiers on the 1587 voyage, with John White leading the expedition.</p>
        <p>Hurricanes forced the settlers to land at Roanoke, and White had to leave for more supplies just as the Spanish Armada crisis made ships harder to spare.</p>
        <p>When White returned in 1590, the colony had vanished, with only the message CRO left behind.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it matters</p>
        <p>The Roanoke story became famous because it showed how fragile colonisation could be.</p>
        <p>There were hopes of fertile land, hunting, and trade, but weak supply lines and poor relations with Native Americans meant those hopes collapsed.</p>
        <p>The Lost Colony still stands as the best-known Elizabethan colonisation failure.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Raleigh&apos;s attempts to settle Roanoke run into problems?
      </NodeRevisionPrompt>
    </>
  );
}
