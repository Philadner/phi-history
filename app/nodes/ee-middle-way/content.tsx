import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "The Middle Way",
  hook: "Elizabeth tried to avoid religious civil war by choosing a compromise.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The middle way meant Elizabeth wanted a Protestant church that Catholics could still live with.",
          "She kept some Catholic-looking features, but the church was firmly under her control.",
          "The idea was to reduce conflict, keep as many people loyal as possible, and avoid civil war.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What the compromise meant</p>
        <p>Elizabeth wanted one national church rather than two groups fighting each other.</p>
        <p>She tried to keep worship familiar enough for Catholics but clear enough for Protestants to accept, so neither side would feel completely excluded.</p>
        <p>That is why historians call it a compromise rather than a full victory for either religion.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>The middle way shaped the Religious Settlement and much of her rule.</p>
        <p>It was meant to keep peace, prevent rebellion, and protect the queen by making religion a source of unity rather than division.</p>
        <p>It helped Elizabeth govern for decades, even though Puritans and hardline Catholics still disliked it.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Elizabeth want a middle way instead of a strict religious policy?
      </NodeRevisionPrompt>
    </>
  );
}
