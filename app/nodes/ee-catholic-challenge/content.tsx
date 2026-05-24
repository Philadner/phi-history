import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Catholic Challenge to the Settlement",
  hook: "Catholics challenged Elizabeth through refusal, rebellion, and pressure from abroad.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Pope encouraged English Catholics to reject the settlement and even support Protestant enemies.",
          "Catholic nobles and recusants created problems, especially in the north of England.",
          "Elizabeth used fines and punishments, but she tried not to create Catholic martyrs.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why Catholics resisted</p>
        <p>Some Catholics did not accept the queen or her authority over the church.</p>
        <p>They also hoped Catholic powers such as Spain could weaken her rule.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">How Elizabeth responded</p>
        <p>She punished recusants with fines and used government officials to enforce the settlement.</p>
        <p>At the same time, she did not want to push every Catholic into open rebellion.</p>
      </div>

      <NodeRevisionPrompt>
        Why was the Catholic challenge dangerous for Elizabeth?
      </NodeRevisionPrompt>
    </>
  );
}
