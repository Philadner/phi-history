import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Babington Plot",
  hook: "The Babington Plot was the final warning sign for Elizabeth and Mary, Queen of Scots.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Anthony Babington wanted Elizabeth murdered, Mary made queen and Catholicism restored.",
          "Babington wrote to Mary with six steps, including invasion and killing Elizabeth.",
          "Walsingham used spies and intercepted the letters hidden in beer barrels.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The plot</p>
        <p>Babington was a young Catholic who carried letters for Mary.</p>
        <p>He wrote about freeing Mary and bringing in a foreign army, probably Spain.</p>
        <p>Mary replied in a way that made her guilt clear to Elizabeth&apos;s government.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The end</p>
        <p>Babington and others were arrested while trying to escape.</p>
        <p>Many involved were condemned for treason and Mary was moved to trial.</p>
        <p>The plot sealed Mary&apos;s fate.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the Babington Plot change Mary&apos;s fate?
      </NodeRevisionPrompt>
    </>
  );
}
