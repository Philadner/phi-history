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
          "Mary was Elizabeth&apos;s Catholic cousin and a strong heir if Elizabeth had no children.",
          "Her marriages, forced abdication, and the unrest in Scotland made her a threat inside and outside England.",
          "When Mary fled to England in 1568, Elizabeth had to decide whether to help her or keep her under control.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why Mary mattered</p>
        <p>Mary had a claim to the English throne through the Tudor family line, so many Catholics saw her as a better queen than Elizabeth.</p>
        <p>Her time in France and her Catholic faith linked her to powerful European allies, making her more dangerous than a normal exile.</p>
        <p>Even when she was not actively plotting, her existence gave Elizabeth&apos;s enemies a possible replacement monarch.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">How the threat grew</p>
        <p>Mary returned to Scotland, married Lord Darnley in 1565, and later married Bothwell after Darnley&apos;s murder, which damaged her reputation.</p>
        <p>The Scottish government forced her to abdicate, and then she escaped to England in 1568 where Elizabeth had to keep her under watch.</p>
        <p>Mary&apos;s presence helped inspire Catholic hopes, and later plots made her a constant threat until her execution in 1587.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Mary Queen of Scots worry Elizabeth so much?
      </NodeRevisionPrompt>
    </>
  );
}
