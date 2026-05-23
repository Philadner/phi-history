import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "First World War",
  hook: "The map's pressures converge into a global conflict fought with industrial systems.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Long-term causes included alliances, imperial rivalry, arms races, and nationalism.",
          "Industrial technology shaped the scale and character of fighting.",
          "The war accelerated political and social change, including suffrage reform.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Choose three earlier nodes and explain how each helps explain the First World War.
      </NodeRevisionPrompt>
    </>
  );
}
