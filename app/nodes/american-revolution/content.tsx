import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "American Revolution",
  hook: "A colonial rebellion that became a working example of republican government.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Taxation and representation were core flashpoints.",
          "The Declaration of Independence framed rebellion around rights.",
          "Its success made later revolutionaries believe change was possible.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Compare the American Revolution&apos;s causes with one later revolution on the map.
      </NodeRevisionPrompt>
    </>
  );
}
