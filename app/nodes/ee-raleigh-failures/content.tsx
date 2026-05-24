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
        <p className="gold-heading">Why the colonies struggled</p>
        <p>Ships were damaged, supplies were limited, and the colonists were left in a difficult position.</p>
        <p>Native Americans were angry about land use and disease.</p>
        <p>The English also struggled to keep contact with the colony.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why Raleigh did not win</p>
        <p>Raleigh&apos;s plans needed a lot of money and support, but England faced other priorities.</p>
        <p>By the time White returned, the settlers had vanished and the colony had failed.</p>
        <p>These failures show how difficult colonisation could be.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Raleigh&apos;s colonisation attempts fail?
      </NodeRevisionPrompt>
    </>
  );
}
