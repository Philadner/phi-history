import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Decline of the Bloody Code",
  hook: "By the early 1800s, many people doubted that the death penalty could really stop crime.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Bloody Code expanded from about 50 capital crimes in 1688 to about 222 by 1810.",
          "It was meant to deter crime, but pardons, jury reluctance, and disorderly public executions weakened its impact.",
          "During the 19th century, reformers increasingly argued that punishments should be proportionate and useful.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why it seemed strong</p>
        <p>Lawmakers thought harsh punishments would scare people into obeying the law.</p>
        <p>Public execution was meant to frighten everyone who watched.</p>
        <p>The system protected property at a time when wealthy landowners and merchants feared theft and disorder.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it declined</p>
        <p>Judges and juries often did not want to convict when death seemed too harsh for the offence.</p>
        <p>Pardons made the threat unclear: if criminals expected mercy, execution was less effective as a deterrent.</p>
        <p>Reformers argued that punishment should fit the crime, and that prison or transportation could be more useful.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Public execution</p>
        <p>Public hangings often drew large crowds and could become noisy, drunken spectacles.</p>
        <p>Some crowds treated condemned criminals like heroes, while pickpockets used the event to commit more crime.</p>
        <p>Public executions ended in 1868, when executions were moved inside prisons.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the Bloody Code become less convincing as a deterrent during the Industrial period?
      </NodeRevisionPrompt>
    </>
  );
}
