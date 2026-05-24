import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Early Modern Law Enforcement",
  hook: "There was still no professional police force, so growing towns had to rely on local duty, watchmen, constables, and rewards.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Early modern England had no professional police force, so law enforcement remained local and part-time.",
          "Night watchmen patrolled towns after dark, while constables arrested suspects and took serious offenders to court.",
          "The system showed strong continuity from the Middle Ages, but growing towns made crime harder to control.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Night watchmen</p>
        <p>Night watchmen patrolled local streets between about 10pm and dawn, carrying a lamp or bell and looking for suspicious behaviour.</p>
        <p>Their main purpose was deterrence: they were meant to make thieves, drunks, and disorderly people think twice.</p>
        <p>They were often unpaid or poorly paid, part-time, and reluctant, so they were not a reliable police force.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Town constables</p>
        <p>Town constables were local men, usually chosen because they had a good reputation, but they still served part-time.</p>
        <p>They could arrest suspects, take serious criminals to court, break up fights, and round up vagrants or beggars.</p>
        <p>They also helped organise minor punishments such as whipping or the stocks, showing how law enforcement and punishment overlapped locally.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Change and continuity</p>
        <p>Continuity was more important than change: hue and cry, constables, Justices of the Peace, and community duty all continued from earlier periods.</p>
        <p>However, population growth made the system weaker. Towns were crowded and anonymous, so theft and fraud were harder to detect.</p>
        <p>This weakness helps explain why authorities used harsh punishments such as the Bloody Code: if criminals were hard to catch, punishment had to look frightening.</p>
      </div>

      <NodeRevisionPrompt>
        How did law enforcement still depend on the community in the Early Modern period?
      </NodeRevisionPrompt>
    </>
  );
}
