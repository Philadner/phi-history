import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Dudley in the Netherlands",
  hook: "Dudley failed because he lacked money, supplies, clear orders and the trust of the Dutch rebels.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Robert Dudley, Earl of Leicester, led an English force into the Netherlands in 1585 and 1586.",
          "He did not have enough money or supplies and upset Elizabeth by acting too boldly.",
          "The mission failed because England and the Dutch wanted different things.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What went wrong</p>
        <p>Dudley accepted the title of Governor-General, which made it look as if England was trying to rule the Netherlands rather than simply help them.</p>
        <p>The Dutch wanted support against Spain, but they did not want English domination and Elizabeth did not fully back a complete break with Spain.</p>
        <p>Without enough money, supplies or a clear strategic plan, Dudley could not force a quick win.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>The failure showed how hard it was for England to challenge Spain in Europe on its own.</p>
        <p>It also showed that Elizabeth still wanted to negotiate, whereas Dudley and the Dutch rebels wanted tougher action.</p>
        <p>The Netherlands stayed central to the war with Spain, so the campaign mattered even though Dudley himself failed.</p>
      </div>

      <NodeRevisionPrompt>
        Why was Dudley&apos;s campaign in the Netherlands unsuccessful?
      </NodeRevisionPrompt>
    </>
  );
}
