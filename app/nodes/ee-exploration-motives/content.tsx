import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Motives for Exploration",
  hook: "Elizabethans explored for money, power, religion, trade, and knowledge.",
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
        <p>Spain was rich from New World gold and silver, so the English wanted their own profits and tried to attack Spanish territories and ships.</p>
        <p>As cloth exports declined, merchants looked for new markets, and some even made money through piracy and illegal trade.</p>
        <p>Rich nobles and Elizabeth herself sometimes supported voyages because they could strengthen England and bring quick profit.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Religion and knowledge</p>
        <p>English explorers wanted to spread Protestantism and weaken Catholic Spain.</p>
        <p>The Renaissance encouraged interest in discovery, travel, and learning, while printed books shared stories about voyages and strange new lands.</p>
        <p>Writers, sailors, and explorers such as Drake inspired other people to imagine travel on a much bigger scale.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Civilising and trade ideas</p>
        <p>Some Englishmen thought it was their duty to &quot;civilise&quot; other lands by spreading English language, clothes, and customs.</p>
        <p>Others wanted better trade routes, including routes to India and spice markets, so exploration was tied to long-term economic hopes as well as immediate loot.</p>
        <p>Exploration was therefore about profit, faith, and ambition all at once.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main motives for Elizabethan exploration?
      </NodeRevisionPrompt>
    </>
  );
}
