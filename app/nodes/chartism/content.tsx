import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Chartism",
  hook: "Industrial society asking who deserved a political voice.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Chartists demanded votes for men, secret ballots, and fairer representation.",
          "Petitions and mass meetings showed organised working-class pressure.",
          "Many demands were rejected at the time but achieved later.",
        ]
        }
      />

      <NodeRevisionPrompt>
        Why might industrial workers have linked economic hardship to voting reform?
      </NodeRevisionPrompt>
    </>
  );
}
