import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Northern Earls Significance",
  hook: "The revolt mattered because it exposed deep religious division and led to harsher government action.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "It was the biggest rebellion against Elizabeth so far.",
          "It showed that Catholics and Protestants were still deeply divided.",
          "It led to harsher treason laws and stricter action against Catholics.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What changed</p>
        <p>Elizabeth executed many rebels and treated Catholics more harshly after the revolt.</p>
        <p>The Council of the North was set up to help stop future rebellion.</p>
        <p>In 1570 the Pope excommunicated Elizabeth, which increased tension even more.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>The revolt showed that the Religious Settlement had not made England fully peaceful.</p>
        <p>It also helped make later plots look even more dangerous to Elizabeth.</p>
        <p>Most Catholics still stayed loyal, so the revolt was serious but limited.</p>
      </div>

      <NodeRevisionPrompt>
        Why was the Northern Earls Revolt significant?
      </NodeRevisionPrompt>
    </>
  );
}
