import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Drake and Spain",
  hook: "Drake angered Spain because he attacked Spanish property and made Elizabeth look bold.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Drake was a privateer who attacked Spanish ships and colonies.",
          "In 1577 to 1580 he sailed around the world and brought back Spanish treasure.",
          "Elizabeth knighted him, which made Philip II even angrier.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why Spain was angry</p>
        <p>Elizabeth secretly backed Drake and invested in his voyages.</p>
        <p>Drake seized gold, silver and spices from Spanish routes and colonies.</p>
        <p>Spain saw this as piracy, not heroism.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>Drake&apos;s actions made war with Spain more likely.</p>
        <p>His public knighthood was a direct insult to Philip II.</p>
        <p>Drake also helped weaken Spanish supplies later on.</p>
      </div>

      <NodeRevisionPrompt>
        How did Drake increase tension with Spain?
      </NodeRevisionPrompt>
    </>
  );
}
