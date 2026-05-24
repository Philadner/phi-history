import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Deserving and Idle Poor",
  hook: "Elizabethans wanted to help the poor, but they treated people who could work very differently.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Poor Relief was money raised by the Poor Rate and shared with the poorest people.",
          "The deserving poor were people who were too young, old, or ill to work.",
          "The idle poor, or vagabonds, were punished harshly if they could work but did not.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Deserving poor</p>
        <p>Many Elizabethans believed helping the poor was a Christian duty.</p>
        <p>Those who truly could not work were more likely to get relief and support.</p>
        <p>This showed sympathy as well as control.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Idle poor</p>
        <p>People who could work but did not were often seen as a threat to order.</p>
        <p>They could be branded, whipped, or imprisoned.</p>
        <p>Elizabethans feared that vagabonds would cause trouble in towns.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Elizabethans treat the deserving poor and idle poor differently?
      </NodeRevisionPrompt>
    </>
  );
}
