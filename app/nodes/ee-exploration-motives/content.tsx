import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Motives for Exploration",
  hook: "Elizabethans explored for money, power, religion, and knowledge.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "English explorers wanted gold, silver, trade, and profit.",
          "Some voyages were meant to weaken Spain and spread Protestantism.",
          "The Renaissance and new books made people more curious about the world.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Money and power</p>
        <p>Spain was rich from New World gold and silver, so the English wanted their own profits.</p>
        <p>Some explorers attacked Spanish ships and seized cargo.</p>
        <p>Rich nobles and even Elizabeth supported voyages that could make England stronger.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Religion and knowledge</p>
        <p>English explorers wanted to spread Protestantism and weaken Catholic Spain.</p>
        <p>The Renaissance encouraged interest in discovery, travel, and learning.</p>
        <p>Writers and books inspired more people to think about exploration.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main motives for Elizabethan exploration?
      </NodeRevisionPrompt>
    </>
  );
}
