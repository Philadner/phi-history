import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: The Derek Bentley Case",
  hook: "The Bentley case became a major argument against the death penalty.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Derek Bentley was hanged in 1953 for the murder of PC Sidney Miles, although Christopher Craig fired the gun.",
          "Bentley was convicted under joint enterprise, while Craig could not be hanged because he was only 16.",
          "The case became a major example of why many people thought the death penalty was unfair and irreversible.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What happened</p>
        <p>In 1952, Derek Bentley and Christopher Craig were involved in an attempted burglary.</p>
        <p>PC Sidney Miles was shot dead by Craig, who was 16.</p>
        <p>Bentley was 19, had a mental age of about 10 according to the workbook, and did not fire the gun.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why he was hanged</p>
        <p>Bentley was convicted under joint enterprise because the killing happened during a crime they were involved in together.</p>
        <p>The phrase &quot;Let him have it, Chris&quot; became controversial because it could mean shoot the officer or hand over the gun.</p>
        <p>The jury recommended mercy, but Bentley was still sentenced to death, while Craig was too young to hang.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Public reaction</p>
        <p>Many people thought the execution was unjust because Bentley had not pulled the trigger and was already under arrest when Miles was shot.</p>
        <p>About 5,000 protesters gathered outside Wandsworth Prison on the night of the execution.</p>
        <p>Bentley&apos;s family campaigned for decades through the media, and his case became a symbol of the dangers of irreversible punishment.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Long-term significance</p>
        <p>Bentley was pardoned in 1993 and his murder conviction was quashed in 1998.</p>
        <p>The case did not abolish the death penalty by itself, but it added force to arguments about mistakes, mental capacity and unfair sentencing.</p>
        <p>It is a strong named example for explaining why attitudes to capital punishment changed before abolition in the 1960s.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the Derek Bentley case matter so much?
      </NodeRevisionPrompt>
    </>
  );
}
