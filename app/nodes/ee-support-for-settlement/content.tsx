import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Support for the Settlement",
  hook: "Elizabeth used fines, symbolism, and church life to win support for the new religion.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Support was stronger in London, East Anglia, and the South East, while Lancashire stayed more Catholic.",
          "Elizabeth used fines, sermons, coins, portraits, and Accession Day to build loyalty.",
          "Most ordinary people accepted the settlement even if they still kept some Catholic beliefs in private.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Where support was strongest</p>
        <p>More Protestant areas were closer to London and had links to Protestant ideas from Europe through trade and travel.</p>
        <p>More remote places, especially in the north such as Lancashire, were more Catholic and slower to accept change.</p>
        <p>This shows that religion was shaped by geography as well as belief.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">How Elizabeth won support</p>
        <p>She used propaganda to make herself look like the saviour of the Protestants and the rightful ruler of England.</p>
        <p>She also linked church attendance with loyalty to the queen and encouraged public celebration through Accession Day and royal imagery.</p>
        <p>Coins, portraits, and sermons all helped create the idea that Elizabeth&apos;s rule brought peace and stability.</p>
      </div>

      <NodeRevisionPrompt>
        How did Elizabeth make the settlement more acceptable to ordinary people?
      </NodeRevisionPrompt>
    </>
  );
}
