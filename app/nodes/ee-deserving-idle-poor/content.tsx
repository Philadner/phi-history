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
        <p>Many Elizabethans believed helping the poor was a Christian duty, so people who were too young, too old, or too ill to work were often seen as worthy of help.</p>
        <p>These people were given Poor Relief so they could survive when they had no way to earn money themselves.</p>
        <p>This shows that Elizabethan attitudes were not just harsh: they also included real sympathy.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Idle poor</p>
        <p>People who could work but did not were often called vagabonds and were seen as a threat to order.</p>
        <p>They could be branded, whipped, or imprisoned, especially if they were caught begging or wandering repeatedly.</p>
        <p>Elizabethans feared that people without work would cause disorder in towns and encourage crime.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why the distinction mattered</p>
        <p>The key idea was that poverty was not treated as one single problem.</p>
        <p>Elizabethans tried to separate people who genuinely needed help from those they believed should work instead.</p>
        <p>That made Poor Relief a mix of charity, punishment, and social control.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Elizabethans treat the deserving poor and idle poor differently?
      </NodeRevisionPrompt>
    </>
  );
}
