import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England Overview",
  hook: "Elizabeth I ruled a country shaped by religion, hierarchy, and fear of foreign threat.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Elizabeth became queen in 1558 and ruled until 1603, right after the unstable reigns of Edward VI and Mary I.",
          "England was still mostly rural, but trade, towns, and overseas links were growing.",
          "Religion, hierarchy, and foreign danger shaped nearly every decision in her reign.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">A changing kingdom</p>
        <p>Most people still lived and worked in the countryside, but towns such as London were growing and merchants were becoming more important.</p>
        <p>Elizabeth inherited money problems, religious division, and doubts about whether a woman could rule alone.</p>
        <p>She also faced the wider tension of England being a Protestant kingdom in a Europe dominated by Catholic powers such as Spain.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The big themes</p>
        <p>Her government relied on court, Privy Council, Parliament, Lords Lieutenant, and JPs rather than a modern civil service.</p>
        <p>Her Religious Settlement tried to keep both Protestants and Catholics loyal by creating a carefully balanced middle way.</p>
        <p>Social rank was strict: the monarch stood at the top, and everyone was expected to know their place.</p>
      </div>

      <NodeRevisionPrompt>
        What made Elizabethan England both stable and tense at the same time?
      </NodeRevisionPrompt>
    </>
  );
}
