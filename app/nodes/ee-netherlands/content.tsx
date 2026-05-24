import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: The Netherlands",
  hook: "The Netherlands became a flashpoint because Protestants rebelled against Spain and Elizabeth stepped in.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Spanish rule in the Netherlands angered many Protestants.",
          "Elizabeth sent troops and allowed Dutch rebels to use English ports.",
          "War grew because Spain and England kept interfering in the region.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why it was important</p>
        <p>Elizabeth wanted Spain busy in the Netherlands instead of attacking England.</p>
        <p>The Spanish Fury and the death of William of Orange made the conflict worse.</p>
        <p>By 1585 Elizabeth had moved from support into open war.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">What changed</p>
        <p>Spain wanted to keep control of the region and protect its empire.</p>
        <p>The Treaty of Nonsuch brought England into the war against Spain.</p>
        <p>The Netherlands then became linked to the road to war with Spain.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the Netherlands make war between England and Spain more likely?
      </NodeRevisionPrompt>
    </>
  );
}
