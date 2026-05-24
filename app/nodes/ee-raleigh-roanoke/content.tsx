import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Raleigh and Roanoke",
  hook: "Raleigh's attempts at colonisation showed how hard it was to settle in North America.",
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
        <p className="gold-heading">First attempts</p>
        <p>The first voyage sent soldiers and set up a fort on Roanoke Island.</p>
        <p>Relations with Native Americans were poor and the settlement struggled.</p>
        <p>Supplies were damaged and the colonists needed more help from England.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The Lost Colony</p>
        <p>In 1587, families travelled instead of soldiers, but bad weather and war delayed support.</p>
        <p>When John White returned, the settlers had disappeared and left only the word CRO.</p>
        <p>No one knows for certain what happened to them.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Raleigh&apos;s attempts to settle Roanoke run into problems?
      </NodeRevisionPrompt>
    </>
  );
}
