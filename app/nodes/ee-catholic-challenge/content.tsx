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
          "The Pope encouraged English Catholics to reject Elizabeth&apos;s authority and, after 1570, treat her as excommunicated.",
          "Catholic nobles, recusants, and the Northern Rebellion of 1569 created serious problems, especially in the north of England.",
          "Elizabeth used fines and punishments, but she tried not to create Catholic martyrs or push everyone into open rebellion.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why Catholics resisted</p>
        <p>Some Catholics did not accept the queen or her authority over the church because they still believed the Pope should lead Christian life.</p>
        <p>They also hoped Catholic powers such as Spain and France could weaken her rule, especially after papal pressure increased.</p>
        <p>The northern nobility was often more conservative, which made the north a danger zone for Elizabeth&apos;s settlement.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">How Elizabeth responded</p>
        <p>She punished recusants with fines and used local officials to enforce the settlement in parishes and counties.</p>
        <p>At the same time, she did not want to push every Catholic into open rebellion, so she mixed pressure with caution.</p>
        <p>This balancing act helped her control the crisis, but it did not end Catholic opposition.</p>
      </div>

      <NodeRevisionPrompt>
        Why was the Catholic challenge dangerous for Elizabeth?
      </NodeRevisionPrompt>
    </>
  );
}
