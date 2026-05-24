import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Mary Queen of Scots Threat",
  hook: "Mary Queen of Scots had a strong claim to the throne and became a major focus of danger.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Mary was a Catholic cousin of Elizabeth and a strong heir if Elizabeth had no children.",
          "Her marriages and the unrest in Scotland made her a threat inside and outside England.",
          "When Mary fled to England in 1568, Elizabeth had to decide whether to help her or keep her under control.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why Mary mattered</p>
        <p>Mary had a claim to the English throne and many Catholics saw her as a better queen than Elizabeth.</p>
        <p>Her connection to France and Catholic Europe made her even more dangerous.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">How the threat grew</p>
        <p>Mary returned to Scotland, married Lord Darnley, and later married Bothwell after Darnleys murder.</p>
        <p>The Scottish government forced her to abdicate, and then she escaped to England.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Mary Queen of Scots worry Elizabeth so much?
      </NodeRevisionPrompt>
    </>
  );
}
