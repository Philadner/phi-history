import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Scramble for Africa",
  hook: "Industrial power, rivalry, and racist ideology turned into territorial conquest.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "European powers sought resources, prestige, and strategic advantage.",
          "The Berlin Conference formalised rules among Europeans, not Africans.",
          "Imperial rivalry contributed to tensions before the First World War.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Connect industrialisation to imperial expansion in three steps.
      </NodeRevisionPrompt>
    </>
  );
}
