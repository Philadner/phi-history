import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Raleigh Failures",
  hook: "Raleigh's colonies failed because of bad weather, weak relations, and a lack of support.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Raleigh needed money, settlers, and supplies to succeed.",
          "Bad weather, damaged supplies, and tension with Native Americans caused problems.",
          "The Armada crisis meant ships and help were needed back in England.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Weak planning and supply problems</p>
        <p>Raleigh needed a lot of money, people willing to leave England, and regular supplies if the colonies were to survive.</p>
        <p>Instead, damaged ships, storms, and limited food and seed crops left the colonists in a weak position from the start.</p>
        <p>That made it hard to build a stable settlement or keep people alive through bad conditions.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Conflict and bad timing</p>
        <p>Relations with Native Americans were poor because the English used up land and resources, and disease also caused tension.</p>
        <p>Then the Spanish Armada crisis pulled ships and attention back to England, so John White could not return quickly with support.</p>
        <p>Colonisation was therefore not just about courage; it depended on timing, backing, and survival skills.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why the failure mattered</p>
        <p>The failure of Roanoke showed that English overseas expansion was much harder than simply claiming land on a map.</p>
        <p>Raleigh&apos;s plans exposed the limits of English money, transport, and control in North America.</p>
        <p>That is why his voyages are remembered as important attempts, but not successful colonies.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Raleigh&apos;s colonisation attempts fail?
      </NodeRevisionPrompt>
    </>
  );
}
