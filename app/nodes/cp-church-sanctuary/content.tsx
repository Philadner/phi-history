import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Church Sanctuary",
  hook: "The Church could protect criminals for a short time and force them to choose what to do next.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Sanctuary protected an accused criminal inside a church for 40 days.",
          "The suspect then had to choose between facing trial or confessing and going into exile.",
          "It showed the Church's legal power because royal officials could not simply drag the person out.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">40 days of protection</p>
        <p>If a criminal on the run reached a church, they could claim sanctuary.</p>
        <p>For 40 days no one could lawfully break into the church and take them by force.</p>
        <p>This mattered because it temporarily placed Church space beyond normal royal law enforcement.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Choices after sanctuary</p>
        <p>Sanctuary did not wipe away guilt or cancel a trial.</p>
        <p>The person could leave the church and face royal justice, or confess and leave the country in exile.</p>
        <p>That made sanctuary a delay and a protection, not a full escape from punishment.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Named example</p>
        <p>The workbook gives John of Ditchford, who was found guilty of robbery and murder but escaped to the church at Wootton.</p>
        <p>He claimed sanctuary, confessed, and was ordered to leave the country, but instead fled over the fields.</p>
        <p>Hue and cry was raised against him; he was beheaded and his head was taken to the king&apos;s castle at Northampton, showing royal punishment could still be brutal if sanctuary terms were broken.</p>
      </div>

      <NodeRevisionPrompt>
        Why did sanctuary show that the Church had real power in the Middle Ages?
      </NodeRevisionPrompt>
    </>
  );
}
