import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Death Penalty Debate",
  hook: "By the 1960s, many people were no longer convinced that execution was the right punishment.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The debate balanced deterrence, revenge and protection against morality, mistakes and doubts about effectiveness.",
          "The Homicide Act 1957 reduced the use of hanging by limiting it to certain categories of murder.",
          "The Murder (Abolition of Death Penalty) Act 1965 suspended hanging for murder, and abolition was made permanent in 1969.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Arguments for and against</p>
        <p>Supporters argued that hanging deterred murder, saved the cost of life imprisonment and gave justice for victims.</p>
        <p>They also claimed that murderers released from prison might kill again.</p>
        <p>Opponents argued that many murders were impulsive, so execution did not deter them, and that the state might hang the wrong person.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The 1957 compromise</p>
        <p>The Homicide Act 1957 limited hanging to certain types of murder, including murder during theft, murder by shooting or explosion, killing while resisting arrest, and killing a police or prison officer.</p>
        <p>It also made diminished responsibility important, so some defendants could be convicted of manslaughter instead of murder.</p>
        <p>This was a halfway step, not full abolition.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Abolition</p>
        <p>Controversial cases such as Derek Bentley made many people question whether capital punishment was fair.</p>
        <p>The Murder (Abolition of Death Penalty) Act 1965 suspended the death penalty for murder in Great Britain.</p>
        <p>Parliament made abolition permanent in 1969, showing the growing influence of reforming attitudes and doubts about deterrence.</p>
      </div>

      <NodeRevisionPrompt>
        Was the death penalty useful or unfair?
      </NodeRevisionPrompt>
    </>
  );
}
