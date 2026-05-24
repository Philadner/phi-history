import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "The Religious Settlement",
  hook: "Elizabeth tried to build a church that Protestant and Catholic subjects could accept.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Religious Settlement was an attempt to find a middle way in 1559.",
          "The Act of Supremacy made Elizabeth the Supreme Governor of the Church of England.",
          "The Act of Uniformity made everyone use the English prayer book and attend church on Sundays and holy days.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What it tried to do</p>
        <p>Elizabeth wanted a Protestant church, but she kept some Catholic features so more people could accept it.</p>
        <p>The wording of communion was deliberately unclear, which helped her avoid a direct argument about belief.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">How it worked</p>
        <p>Priests had to accept the new rules, and people who refused to attend church were fined as recusants.</p>
        <p>Royal Injunctions helped enforce the settlement in parish life.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Elizabeth think a middle way would help?
      </NodeRevisionPrompt>
    </>
  );
}
