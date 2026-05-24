import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan Government",
  hook: "Elizabeth ruled through a small central court and a wider network of local officials.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The court was where Elizabeth lived with nobles who advised her and showed her power.",
          "The Privy Council met regularly to advise her, while Parliament passed laws when she called it.",
          "Lords Lieutenant and JPs helped carry out her orders across England.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Central government</p>
        <p>The Privy Council had 19 members and met three times a week with the queen.</p>
        <p>Parliament was much less powerful and only met when Elizabeth instructed it to.</p>
        <p>These institutions helped Elizabeth keep control without relying on a large modern state.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Local control</p>
        <p>Lords Lieutenant trained local militias and helped control each county.</p>
        <p>Justices of the Peace kept order, held local court hearings, and made sure laws were followed.</p>
        <p>Government worked by linking the queen to local communities through loyal officials.</p>
      </div>

      <NodeRevisionPrompt>
        How did Elizabeth keep control of both national and local government?
      </NodeRevisionPrompt>
    </>
  );
}
