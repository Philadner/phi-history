import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Key People in Elizabethan England",
  hook: "Elizabeth depended on advisers and was also threatened by powerful rivals and enemies.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "William Cecil was Elizabeth&apos;s chief adviser and believed everyone in government should serve the queen first.",
          "Francis Drake helped Elizabeth challenge Spain overseas, while Robert Dudley was a close favourite but not a perfect political partner.",
          "Philip II of Spain and Mary Queen of Scots were major threats because of religion, rivalry, and dynastic claims.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">People who helped Elizabeth</p>
        <p>William Cecil helped Elizabeth run the government and was loyal to the queen above all else.</p>
        <p>Francis Drake attacked Spanish ships and settlements, which made him useful against England&apos;s Catholic rival.</p>
        <p>Robert Dudley was close to Elizabeth, but she never gave him everything he wanted and did not fully trust him with power.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">People who threatened her</p>
        <p>Philip II of Spain was the ruler of the most powerful Catholic empire in Europe and hated English attacks on Spanish interests.</p>
        <p>Mary Queen of Scots was Elizabeth&apos;s Catholic cousin and a direct dynastic rival for the English throne.</p>
        <p>Elizabeth had to balance loyalty, friendship, and danger when deciding who could be trusted near the court.</p>
      </div>

      <NodeRevisionPrompt>
        Which key people helped Elizabeth and which ones threatened her?
      </NodeRevisionPrompt>
    </>
  );
}
