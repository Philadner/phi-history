import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Napoleonic Wars",
  hook: "A military explosion from revolutionary France into continental empire.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Napoleon combined military success with administrative reform.",
          "Conquest spread the Napoleonic Code and nationalist reactions.",
          "The wars ended with a conservative settlement at Vienna.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Explain one way Napoleon preserved revolutionary change and one way he betrayed it.
      </NodeRevisionPrompt>
    </>
  );
}
