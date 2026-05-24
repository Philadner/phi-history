import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Anglo-Saxon Punishments",
  hook: "Anglo-Saxon punishment aimed to compensate victims, deter crime, and protect authority.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Minor crimes were often punished with fines or compensation.",
          "Serious crimes such as treason or killing a lord could receive the death penalty.",
          "Reoffenders could face mutilation, such as losing a hand or nose.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Fines and wergild</p>
        <p>Many punishments were financial rather than physical.</p>
        <p>Wergild paid compensation to victims or their families.</p>
        <p>This could restore peace and reduce revenge between families.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Capital punishment</p>
        <p>The death penalty was used for the most serious crimes.</p>
        <p>Examples included treason against the king and killing a lord.</p>
        <p>Execution showed that loyalty and social order mattered.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Mutilation</p>
        <p>Repeated offenders could be punished by losing a body part.</p>
        <p>The workbook gives examples such as losing a hand or nose.</p>
        <p>This punished the offender and publicly warned others.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Purpose of punishment</p>
        <p>Deterrence was important because there was no police force to prevent every crime.</p>
        <p>Public shame helped communities control behaviour.</p>
        <p>Status affected outcomes because wergild payments were higher for nobles than for peasants.</p>
      </div>

      <NodeRevisionPrompt>
        How far were Anglo-Saxon punishments based on deterrence rather than revenge?
      </NodeRevisionPrompt>
    </>
  );
}
