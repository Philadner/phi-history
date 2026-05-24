import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Norman Castles",
  hook: "Norman castles were military bases, symbols of conquest, and centres of local control.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "William built castles quickly after 1066 to control a conquered population.",
          "Motte-and-bailey castles were fast to build; stone keeps were stronger and more permanent.",
          "Castles helped enforce Norman law and intimidate local communities.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Motte-and-bailey castles</p>
        <p>These early castles had a raised mound, called a motte, and an enclosed yard, called a bailey.</p>
        <p>They could be built quickly from earth and timber in key places.</p>
        <p>The workbook notes that around 1000 were built by the Normans.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Control and intimidation</p>
        <p>Local peasants could be forced to build castles for their conquerors.</p>
        <p>Norman lords used castles as bases to control nearby communities.</p>
        <p>Their size and position warned people to obey Norman law.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Stone keep castles</p>
        <p>Stone castles were built for defence rather than comfort.</p>
        <p>The workbook says walls could be 4 metres thick in places.</p>
        <p>Few windows made the walls stronger and reduced openings for arrows.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Named example</p>
        <p>The Tower of London is the most famous Norman stone castle.</p>
        <p>It showed royal power in the capital and helped secure William&apos;s rule.</p>
        <p>For GCSE answers, link castles to rebellion, authority, and law enforcement.</p>
      </div>

      <NodeRevisionPrompt>
        Why were castles more than just defensive buildings after 1066?
      </NodeRevisionPrompt>
    </>
  );
}
