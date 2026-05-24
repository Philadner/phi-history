import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Spanish Armada",
  hook: "In 1588 Spain sent a huge fleet, but English tactics and bad Spanish luck won the day.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Armada aimed to invade England and support Catholic power.",
          "England used faster ships and long range tactics.",
          "The Armada failed to link up with Parma&apos;s army in the Netherlands.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The battle</p>
        <p>The Armada was driven into the Channel and then attacked near Calais and Gravelines.</p>
        <p>English ships stayed at a distance and fired more quickly.</p>
        <p>Spanish tactics depended on boarding, which did not work well.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why Spain lost</p>
        <p>Spanish supplies were poor and the Armada had been at sea for weeks.</p>
        <p>Communication with Parma was slow and the armies could not join up in time.</p>
        <p>The English victory became a huge propaganda success for Elizabeth.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the Spanish Armada fail in 1588?
      </NodeRevisionPrompt>
    </>
  );
}
