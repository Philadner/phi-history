import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Drake Circumnavigation",
  hook: "Drake's voyage around the world mixed danger, profit, and political tension with Spain.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Drake sailed from Plymouth in 1577 and returned in 1580.",
          "He captured Spanish cargo, including gold, silver, and supplies.",
          "He reached California, called it Nova Albion, and then crossed the Pacific and Indian Oceans.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The opening stages</p>
        <p>Drake sailed from Plymouth in 1577 and first stopped at the Cape Verde Islands, where his fleet captured a Portuguese ship carrying wine.</p>
        <p>Arguments broke out among the crew, and Drake later had Thomas Doughty executed for mutiny.</p>
        <p>He then burned some of the fleet and pressed on with a smaller, more disciplined force.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Danger and loot</p>
        <p>Storms in South America split the fleet, and Drake was left with just one ship and 55 men.</p>
        <p>He was wounded on Mocha Island, then struck back by attacking Spanish holdings in Peru and seizing treasure from the Cacafuego.</p>
        <p>The voyage showed that English privateers could steal huge profits from Spain even in far-off waters.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The return journey</p>
        <p>Drake reached California, named it Nova Albion, and claimed it for England before sailing across the Pacific, the Indian Ocean, and around Africa back to Plymouth.</p>
        <p>He also struck a trade deal at Ternate, which gave Englishmen the chance to trade in spices.</p>
        <p>The whole voyage made Drake famous and deeply increased tension with Spain.</p>
      </div>

      <NodeRevisionPrompt>
        What happened on Drake&apos;s circumnavigation of the world?
      </NodeRevisionPrompt>
    </>
  );
}
