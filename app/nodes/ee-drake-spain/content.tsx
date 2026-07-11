import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Drake and Spain",
  hook: "Drake angered Spain because he attacked Spanish property, made Elizabeth look bold and helped drag England towards war.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Drake was a privateer who attacked Spanish ships and colonies with Elizabeth's backing.",
          "In 1577 to 1580 he sailed around the world and brought back huge amounts of Spanish treasure.",
          "Elizabeth knighted him, which made Philip II even angrier.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why Spain was angry</p>
        <p>In 1571 Drake captured Spanish ships and seized their goods, which Spaniards saw as piracy rather than exploration.</p>
        <p>Elizabeth then hired him as a privateer in 1572 and secretly backed the 1577 voyage that attacked Spanish colonies in the Americas.</p>
        <p>Spain saw every success as a direct attack on its empire, its trade and Philip II&apos;s authority.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>Drake&apos;s 1577 to 1580 voyage made him famous because he became the first Englishman to circumnavigate the world, brought back about 400,000 pounds of Spanish treasure and claimed north California for England.</p>
        <p>Elizabeth knighted him publicly, which Philip II treated as a deliberate insult because he saw Drake as nothing more than a pirate.</p>
        <p>By 1587 Drake was attacking Cadiz too, so his actions were not just profitable but strategically tied to the coming war.</p>
      </div>

      <NodeRevisionPrompt>
        How did Drake increase tension with Spain?
      </NodeRevisionPrompt>
    </>
  );
}
