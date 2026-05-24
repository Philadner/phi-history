import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Exploration Technology",
  hook: "Better ships and navigation tools made longer voyages possible.",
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
        <p>Sailors used the stars and an astrolabe to work out where they were at sea.</p>
        <p>Magnetic compasses and better sea charts also improved travel.</p>
        <p>These changes made exploration much more realistic.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Ships</p>
        <p>Galleons could carry more food, supplies, and people.</p>
        <p>That meant explorers could stay at sea for longer voyages.</p>
        <p>Technology helped make English exploration successful.</p>
      </div>

      <NodeRevisionPrompt>
        How did new technology help Elizabethan exploration?
      </NodeRevisionPrompt>
    </>
  );
}
