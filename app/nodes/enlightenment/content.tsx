import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Enlightenment Ideas",
  hook: "The intellectual toolkit behind several later political shocks.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Reason and evidence challenged inherited authority.",
          "Natural rights and consent became language people could use against rulers.",
          "Ideas spread through print, salons, pamphlets, and education.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Explain how Enlightenment ideas could be both inspiring and threatening to eighteenth-century governments.
      </NodeRevisionPrompt>
    </>
  );
}
