import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Drake Significance",
  hook: "Drake became a symbol of English success, wealth, and challenge to Spain.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Drake brought wealth back to England and helped English privateering look successful.",
          "His voyage boosted English confidence and reputation.",
          "He inspired other explorers to sail further and challenge Spain.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why he mattered</p>
        <p>Drake&apos;s voyage was not just travel, it was also a political and economic victory.</p>
        <p>He showed that England could threaten Spanish power at sea.</p>
        <p>His success encouraged more interest in exploration.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Big impact</p>
        <p>Drake&apos;s fame grew because he brought back treasure and made England look powerful.</p>
        <p>His success linked exploration with national pride.</p>
        <p>That is why he is remembered as one of Elizabeth&apos;s most important explorers.</p>
      </div>

      <NodeRevisionPrompt>
        Why was Drake important to Elizabethan England?
      </NodeRevisionPrompt>
    </>
  );
}
