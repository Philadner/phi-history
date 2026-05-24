import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Ridolfi Plot",
  hook: "Ridolfi tried to use Spain, the Pope and Mary, Queen of Scots to overthrow Elizabeth.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The plot aimed to overthrow Elizabeth and replace her with Mary, Queen of Scots.",
          "Ridolfi tried to win support from the Duke of Alva, the Pope and Philip II.",
          "The Duke of Norfolk was involved, but his servants betrayed the plot.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The plan</p>
        <p>Ridolfi wanted a Spanish-backed invasion and hoped English Catholics would support it.</p>
        <p>He travelled to Spain and the Vatican to gather support.</p>
        <p>The aim was to restore Catholicism in England.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The result</p>
        <p>Elizabeth arrested Norfolk after his servants revealed the plot.</p>
        <p>Norfolk was later executed and the Spanish ambassador was expelled.</p>
        <p>The plot increased pressure on Elizabeth to act more harshly.</p>
      </div>

      <NodeRevisionPrompt>
        Why was the Ridolfi Plot a threat to Elizabeth?
      </NodeRevisionPrompt>
    </>
  );
}
