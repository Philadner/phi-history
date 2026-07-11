import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Exploration Technology",
  hook: "Better ships and navigation tools made longer Elizabethan voyages possible.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Astrolabes, compasses, and longitude and latitude charts helped sailors navigate.",
          "The galleon was faster, stronger, and could carry more than older ships.",
          "Triangular sails helped ships catch the wind and travel further.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Navigation</p>
        <p>In 1569, sea charts using longitude and latitude helped sailors work out where they were at sea.</p>
        <p>Sailors also used astrolabes to judge their position by the stars, while magnetic compasses improved direction finding.</p>
        <p>Together, these tools made long-distance sailing much more realistic than before.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Ships</p>
        <p>The galleon was a stronger, faster ship that could carry more food, supplies, and people than older vessels.</p>
        <p>Triangular sails could be turned to catch the wind on the open sea, which helped ships travel further and stay away longer.</p>
        <p>That extra carrying power mattered because voyages could now last for months, not just weeks.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>Better technology did not just make voyages easier; it made them possible at all for English sailors who wanted to cross oceans, attack enemy shipping, or build trade routes.</p>
        <p>Experienced sailors, often used to smuggling and piracy, could then apply those skills on much longer journeys.</p>
        <p>Technology helped turn exploration into a serious English strategy.</p>
      </div>

      <NodeRevisionPrompt>
        How did new technology help Elizabethan exploration?
      </NodeRevisionPrompt>
    </>
  );
}
