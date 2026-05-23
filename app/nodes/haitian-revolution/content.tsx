import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Haitian Revolution",
  hook: "The most radical test of revolutionary rights in the Atlantic world.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "It exposed contradictions in European claims about liberty.",
          "Leaders such as Toussaint Louverture navigated war, diplomacy, and emancipation.",
          "Its success terrified slaveholding societies and inspired abolitionists.",
        ]
        }
      />

      <NodeRevisionPrompt>
        How did the Haitian Revolution challenge the limits of revolutionary language?
      </NodeRevisionPrompt>

      <section className="node-section">
              <h2>Page Notes</h2>
              <p>
                This is now a real standalone route, so this section can grow into
                unique Haitian Revolution revision content without changing the map.
              </p>
            </section>

    </>
  );
}
