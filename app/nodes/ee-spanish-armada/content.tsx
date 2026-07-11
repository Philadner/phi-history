import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Spanish Armada",
  hook: "In 1588 Spain sent a huge fleet, but English tactics, fireships and bad Spanish coordination won the day.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Armada aimed to invade England and support Catholic power.",
          "Spain sent around 130 ships and about 30,000 men under the Duke of Medina Sidonia.",
          "The Armada failed to link up with Parma's army in the Netherlands.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The battle</p>
        <p>The Armada sailed into the Channel in 1588, was pushed towards Calais and then attacked again near Gravelines.</p>
        <p>English ships stayed at a distance and fired more quickly, while Spanish tactics depended on boarding enemy vessels.</p>
        <p>Once the Armada was scattered, it could no longer move in a disciplined formation.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why Spain lost</p>
        <p>Spanish supplies were poor and the Armada had already been weakened by earlier English attacks, especially Cadiz.</p>
        <p>Communication with Parma was slow, so the fleets in Spain and the Netherlands could not join up in time.</p>
        <p>The defeat became a huge propaganda success for Elizabeth because it made her look protected and Spain look vulnerable.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the Spanish Armada fail in 1588?
      </NodeRevisionPrompt>
    </>
  );
}
