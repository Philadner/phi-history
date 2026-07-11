import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Throckmorton Plot",
  hook: "The Throckmorton Plot showed how Catholic conspirators were still looking for foreign help to remove Elizabeth.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The plot planned an uprising in the North with foreign help from France and Spain.",
          "It aimed to free Mary, Queen of Scots and may even have involved Elizabeth's murder.",
          "The government discovered the plot before it could gain public support.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The plan</p>
        <p>Francis Throckmorton, a young English Catholic, was linked to a scheme in 1583 that would trigger an uprising in the North at the same time as a French invasion led by the Duke of Guise.</p>
        <p>Spanish and French ambassadors were involved in the wider network, and Mary, Queen of Scots was central because the conspiracy wanted to free her and restore Catholicism.</p>
        <p>The government believed the conspiracy could even end in Elizabeth&apos;s murder.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Discovery and consequences</p>
        <p>Walsingham&apos;s spies had watched Throckmorton from April 1583, and when his house was searched in June the papers exposed leading Catholics and the invasion plan.</p>
        <p>Throckmorton said the plot had not gone ahead because Philip II&apos;s money and support had not arrived, but under torture he also admitted Mary knew about it before trying to withdraw the statement.</p>
        <p>Elizabeth expelled the Spanish ambassador Mendoza, Throckmorton was executed in July 1584, and Henry Howard and Henry Percy were arrested.</p>
      </div>

      <NodeRevisionPrompt>
        How did the Throckmorton Plot raise fears about Catholics?
      </NodeRevisionPrompt>
    </>
  );
}
