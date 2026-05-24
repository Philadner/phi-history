import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Catholics and Protestants",
  hook: "Religious difference shaped nearly every major problem Elizabeth faced.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Catholics followed the Pope, used Latin, and believed communion was a miracle.",
          "Protestants wanted plain worship, English Bibles and prayer books, and less hierarchy in the church.",
          "Elizabeth tried to avoid open conflict by keeping a Protestant church that many Catholics could still live with.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Catholic beliefs</p>
        <p>The Pope was the head of the church.</p>
        <p>Worship could include decoration, priests in special clothing, and the miracle of communion.</p>
        <p>Catholics did not want the church to be reformed too far.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Protestant beliefs</p>
        <p>Protestants wanted worship to be simple and understood by everyone.</p>
        <p>They wanted the Bible and prayer books in English and rejected some older Catholic traditions.</p>
        <p>Elizabeth tried to sit between these two positions.</p>
      </div>

      <NodeRevisionPrompt>
        What were the biggest differences between Catholics and Protestants?
      </NodeRevisionPrompt>
    </>
  );
}
