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
          "The court was where Elizabeth lived with nobles who advised her and displayed royal power.",
          "The Privy Council met regularly to advise her, while Parliament only met when she called it.",
          "Lords Lieutenant and JPs linked the queen to local government across England.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Central government</p>
        <p>The Privy Council had 19 members and met about three times a week with the queen.</p>
        <p>Parliament was much less powerful than it is today and was summoned only when Elizabeth needed money, advice, or laws.</p>
        <p>This meant government was small and personal, with the queen at the centre of every major decision.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Local control</p>
        <p>Lords Lieutenant were chosen to keep order in each county and train the local militia.</p>
        <p>Justices of the Peace were important local gentlemen who kept order, heard minor cases, and made sure laws were carried out.</p>
        <p>Elizabeth depended on loyal local elites, not a large professional bureaucracy, to make rule work on the ground.</p>
      </div>

      <NodeRevisionPrompt>
        How did Elizabeth keep control of both national and local government?
      </NodeRevisionPrompt>
    </>
  );
}
