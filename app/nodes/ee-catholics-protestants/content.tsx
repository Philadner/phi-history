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
          "Catholics followed the Pope, used Latin, and believed the mass was a miracle of communion.",
          "Protestants wanted plain worship, English Bible and prayer books, and less hierarchy in the church.",
          "Elizabeth tried to avoid open conflict by keeping a Protestant church that many Catholics could still live with.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Catholic beliefs</p>
        <p>The Pope was the head of the church, so Catholics owed him spiritual loyalty as well as loyalty to their ruler.</p>
        <p>Worship could include decoration, priests in special clothing, images, and the miracle of communion.</p>
        <p>Catholics did not want the church to be reformed too far because they saw those older traditions as part of true religion.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Protestant beliefs</p>
        <p>Protestants wanted worship to be simple and understood by everyone, not controlled by priests in Latin.</p>
        <p>They wanted the Bible and prayer books in English and rejected some older Catholic traditions such as elaborate church decoration.</p>
        <p>Elizabeth sat between these two positions by keeping a Protestant church with some familiar features.</p>
      </div>

      <NodeRevisionPrompt>
        What were the biggest differences between Catholics and Protestants?
      </NodeRevisionPrompt>
    </>
  );
}
