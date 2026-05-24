import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Poor Laws",
  hook: "Elizabethan governments tried to deal with poverty using a series of new laws.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Statute of Artificers, Vagabonds Act, and Poor Relief Act changed how poverty was managed.",
          "Justices of the Peace and other local officials collected and shared Poor Relief.",
          "The laws punished vagabonds while also trying to support the deserving poor.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What the laws did</p>
        <p>In 1563, people who refused to pay the poor rates could be imprisoned.</p>
        <p>In 1572, vagabonds could be whipped, have a hole drilled through each ear, or even face death if they kept begging.</p>
        <p>In 1576, the idle poor could be given materials to sell or sent to a house of correction.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why they mattered</p>
        <p>The laws show that the government took poverty more seriously than before.</p>
        <p>They also show that Elizabethans wanted both help and punishment.</p>
        <p>Even so, poverty remained a major problem.</p>
      </div>

      <NodeRevisionPrompt>
        How did the Elizabethan Poor Laws try to manage poverty?
      </NodeRevisionPrompt>
    </>
  );
}
