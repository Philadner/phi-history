import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Drake Circumnavigation",
  hook: "Drake's voyage around the world was full of danger, fighting, and profit.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Drake sailed from Plymouth in 1577 and returned in 1580.",
          "He captured Spanish cargo, including gold, silver, and supplies.",
          "He reached California, called it Nova Albion, and then crossed the Pacific and Indian Oceans.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The voyage</p>
        <p>Drake started with several ships, but storms and conflict reduced his fleet.</p>
        <p>He captured a Portuguese ship and later seized more Spanish treasure in the Americas.</p>
        <p>He also made a new route back to England.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it stands out</p>
        <p>Drake was brave, successful, and very profitable for England.</p>
        <p>His voyage showed that English explorers could travel much further than before.</p>
        <p>It also made Spain angry.</p>
      </div>

      <NodeRevisionPrompt>
        What happened on Drake&apos;s circumnavigation of the world?
      </NodeRevisionPrompt>
    </>
  );
}
