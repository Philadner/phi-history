import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Mary Execution",
  hook: "Mary, Queen of Scots was executed after the Babington Plot gave Elizabeth the evidence she had been waiting for.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Mary was executed on 8 February 1587 at Fotheringhay Castle.",
          "Walsingham uncovered coded letters that linked Mary to the Babington Plot.",
          "Her execution removed a Catholic claimant but created a powerful martyr for Catholic Europe.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why she was executed</p>
        <p>Mary was accused of helping a plan to murder Elizabeth and replace her as queen, which made her a treason threat rather than just a rival prisoner.</p>
        <p>The Babington letters gave Elizabeth clear proof that Mary was involved, and Elizabeth signed the death warrant on 1 February 1587.</p>
        <p>Mary was tried at Fotheringhay Castle and the outcome was never really in doubt because Elizabeth&apos;s ministers believed the kingdom was not safe while Mary lived.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>The execution removed a major Catholic alternative to Elizabeth, but it also angered Catholics and foreign powers who saw Mary as a martyr.</p>
        <p>It made the conflict with Spain and Catholic Europe feel even more dangerous, because Elizabeth had crossed the line from imprisonment to execution.</p>
        <p>In GCSE terms, it is often seen as the point when the succession problem became inseparable from the threat of foreign invasion and Catholic plots.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Mary, Queen of Scots end up being executed?
      </NodeRevisionPrompt>
    </>
  );
}
