import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Railway Expansion",
  hook: "A transport technology that compressed distance and changed what governments could do.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Railways moved goods and people faster and cheaper.",
          "They supported industrial growth by connecting coal, factories, ports, and markets.",
          "They also helped armies and empires project power inland.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Give two reasons railways mattered beyond transport.
      </NodeRevisionPrompt>
    </>
  );
}
