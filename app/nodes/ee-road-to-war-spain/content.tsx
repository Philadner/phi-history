import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Road to War with Spain",
  hook: "War grew out of religion, politics, the Netherlands and repeated tension-building actions from both countries.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Drake, the Netherlands and Mary, Queen of Scots all increased tension with Spain.",
          "Philip II wanted to defend Catholic interests and protect Spanish power and trade.",
          "Elizabeth feared a Spanish attack, but she also kept provoking Spain by helping its enemies.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">How war built up</p>
        <p>Religion mattered because Philip II was a Catholic ruler who disliked the Protestant Religious Settlement, while Elizabeth increasingly punished English Catholics after 1570.</p>
        <p>Mary, Queen of Scots made the situation worse because Spanish support for her could have put a Catholic rival on Elizabeth&apos;s throne.</p>
        <p>Drake&apos;s privateering and the Dutch revolt added an economic and military clash on top of the religious one.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it became war</p>
        <p>The Treaty of Nonsuch in 1585 was the clearest turning point because Elizabeth openly backed the Dutch with troops instead of just quietly helping them.</p>
        <p>Philip II ruled Spain, the Netherlands and much of the Americas, so he saw English interference as a challenge to his whole imperial system.</p>
        <p>By the time war came, the real story was cumulative tension: plots, raids, religion and the Netherlands all pulled the two countries apart at once.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main causes of war between England and Spain?
      </NodeRevisionPrompt>
    </>
  );
}
