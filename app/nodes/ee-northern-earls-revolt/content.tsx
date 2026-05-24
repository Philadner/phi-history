import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Northern Earls Revolt",
  hook: "The revolt showed how deep the split was between Catholics and Protestants in the North.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Earls wanted Catholicism restored in England.",
          "Mary, Queen of Scots was seen as a Catholic leader who could replace Elizabeth.",
          "The Earls were angry about lost power, land and the lack of an heir to the throne.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why they rebelled</p>
        <p>The Earls had lost power at Elizabeth&apos;s court and some had lost important jobs and land.</p>
        <p>They wanted to get rid of Protestant councillors and bring back Catholic worship.</p>
        <p>The plot to marry Mary to the Duke of Norfolk also encouraged rebellion.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">How serious was it</p>
        <p>Spain and the Pope seemed willing to help, so the revolt felt dangerous.</p>
        <p>Elizabeth sent a large army and the rebels panicked when her force arrived.</p>
        <p>The Northern Earls were not sure what they wanted, which made the revolt weak.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main reasons the Northern Earls revolted in 1569?
      </NodeRevisionPrompt>
    </>
  );
}
