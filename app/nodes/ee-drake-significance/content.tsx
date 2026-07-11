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
        <p className="gold-heading">A national hero</p>
        <p>Drake became the first Englishman to circumnavigate the globe successfully, which made him a huge source of national pride.</p>
        <p>Elizabeth knighted him in 1581, turning a privateer into a symbol of royal success.</p>
        <p>That mattered because English overseas ventures still needed public support as well as money.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Money, power, and fear for Spain</p>
        <p>Drake&apos;s voyage brought back treasure and showed that English privateering could pay off.</p>
        <p>It also proved that English sailors could threaten Spanish power far beyond the Channel.</p>
        <p>In that sense, exploration became a way of fighting Spain without sending a huge army.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why historians remember him</p>
        <p>Drake inspired later explorers because he combined daring, profit, and propaganda in one voyage.</p>
        <p>His success linked exploration with national pride, religious rivalry, and sea power.</p>
        <p>He remains one of the clearest examples of how Elizabethan exploration was about more than discovery.</p>
      </div>

      <NodeRevisionPrompt>
        Why was Drake important to Elizabethan England?
      </NodeRevisionPrompt>
    </>
  );
}
