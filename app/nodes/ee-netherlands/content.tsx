import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: The Netherlands",
  hook: "The Netherlands became a flashpoint because Protestant revolt, Spanish power and Elizabeth's intervention kept pushing the countries closer to war.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Spanish rule in the Netherlands angered many Protestants and threatened Philip II's control.",
          "Elizabeth sent troops in 1572 and allowed Dutch rebels to use English ports.",
          "The crisis escalated through the Spanish Fury, the death of William of Orange and the Treaty of Nonsuch.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>Spain wanted the Netherlands because they were rich, strategic and important to Philip II&apos;s huge empire.</p>
        <p>Many Dutch Protestants rebelled, and Elizabeth chose to help them in 1572 because it kept Spain busy and protected England from direct attack.</p>
        <p>The Spanish Fury of 1576, when unpaid Spanish soldiers mutinied in Antwerp, made the conflict look even more out of control.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">What changed</p>
        <p>The Pacification of Ghent in 1576 showed that Catholics and Protestants in the Netherlands wanted Spanish troops out and religious violence to stop, but Philip II would not accept that settlement.</p>
        <p>When William of Orange was killed in 1584, the Dutch lost their leading rebel, and Elizabeth feared Spain would be free to build a huge army near England.</p>
        <p>That is why the Treaty of Nonsuch in 1585 mattered: England had moved from indirect support to open war against Spain.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the Netherlands make war between England and Spain more likely?
      </NodeRevisionPrompt>
    </>
  );
}
