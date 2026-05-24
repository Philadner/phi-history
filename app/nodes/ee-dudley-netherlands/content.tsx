import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Dudley in the Netherlands",
  hook: "Dudley failed because he lacked money, supplies and clear control of the campaign.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Robert Dudley led an English force into the Netherlands in 1585 and 1586.",
          "He did not have enough money or supplies.",
          "He wanted to defeat Spain, but the mission was badly handled.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What went wrong</p>
        <p>Dudley started badly and upset Elizabeth because he acted too boldly.</p>
        <p>The Dutch wanted help, but not full control from England.</p>
        <p>Dudley could not force a quick win over Spain.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>The failure showed how hard it was for England to challenge Spain in Europe.</p>
        <p>It also helped push Elizabeth towards firmer action later.</p>
        <p>The Netherlands stayed central to the war with Spain.</p>
      </div>

      <NodeRevisionPrompt>
        Why was Dudley&apos;s campaign in the Netherlands unsuccessful?
      </NodeRevisionPrompt>
    </>
  );
}
