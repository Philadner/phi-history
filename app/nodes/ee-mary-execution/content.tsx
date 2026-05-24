import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Mary Execution",
  hook: "Mary, Queen of Scots was executed after the Babington Plot gave Elizabeth clear evidence.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Mary was executed in 1587 after being found guilty of plotting against Elizabeth.",
          "Walsingham uncovered coded letters that linked Mary to the Babington Plot.",
          "The case made Elizabeth and her court feel Mary was no longer safe to keep alive.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why she was executed</p>
        <p>Mary was accused of helping a plan to murder Elizabeth and replace her as queen.</p>
        <p>The Babington letters gave Elizabeth clear proof that Mary was involved.</p>
        <p>The trial lasted for weeks, but the outcome was already expected.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>The execution removed a major Catholic threat to Elizabeth.</p>
        <p>It also made Catholics and foreign powers more angry.</p>
        <p>Many people later saw the case as a turning point in the plots against Elizabeth.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Mary, Queen of Scots end up being executed?
      </NodeRevisionPrompt>
    </>
  );
}
