import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Industrial Revolution",
  hook: "The economic engine behind many nineteenth-century social and imperial changes.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Factories reorganised labour around machines and wage work.",
          "Urbanisation created new public health, housing, and class problems.",
          "Industrial power gave states new military and imperial capacity.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Make a chain of consequences from factory production to one political movement.
      </NodeRevisionPrompt>
    </>
  );
}
