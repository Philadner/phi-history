import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Throckmorton Plot",
  hook: "Throckmorton wanted an uprising in England backed by foreign Catholic support.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The plot aimed to free Mary, Queen of Scots and restore Catholicism.",
          "It planned an uprising in the north of England and a French invasion.",
          "Elizabeths agents spied on the plot, so it was stopped before support could grow.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What happened</p>
        <p>Francis Throckmorton was watched from April 1583 and arrested in June.</p>
        <p>Searches found papers showing noble involvement and invasion plans.</p>
        <p>He admitted links with Mary, but this was under torture.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">What followed</p>
        <p>Throckmorton was executed in 1584.</p>
        <p>Elizabeth expelled the Spanish ambassador and several nobles were arrested.</p>
        <p>The plot made the government fear that Catholics were waiting for a signal to rebel.</p>
      </div>

      <NodeRevisionPrompt>
        How did the Throckmorton Plot raise fears about Catholics?
      </NodeRevisionPrompt>
    </>
  );
}
