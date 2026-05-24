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
          "William Cecil was a loyal chief adviser to Elizabeth and believed people should serve the queen.",
          "Francis Drake helped Elizabeth challenge Spain, while Robert Dudley was a favourite but could not be fully trusted.",
          "Philip II of Spain and Mary Queen of Scots were major threats because of religion and claims to power.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">People who helped Elizabeth</p>
        <p>William Cecil advised Elizabeth and helped run her government.</p>
        <p>Francis Drake attacked Spanish power overseas, which pleased Elizabeth.</p>
        <p>Dudley was close to Elizabeth, but he did not always get the support he needed.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">People who threatened her</p>
        <p>Philip II of Spain was a powerful Catholic king and enemy of Protestant England.</p>
        <p>Mary Queen of Scots was a Catholic cousin of Elizabeth and a rival for the throne.</p>
        <p>Elizabeth had to balance loyalty, friendship, and danger when choosing who to trust.</p>
      </div>

      <NodeRevisionPrompt>
        Which key people helped Elizabeth and which ones threatened her?
      </NodeRevisionPrompt>
    </>
  );
}
