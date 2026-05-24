import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Early Prisons and Bridewell",
  hook: "Most early prisons simply held people, but Bridewell introduced correction through hard labour and discipline.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Early prisons were usually holding places for people awaiting trial, punishment, or debt settlement, not long-term punishments.",
          "Conditions were dirty, unhealthy, and unsafe, and prisoners often had to pay wardens for food and bedding.",
          "Bridewell opened in London in 1556 as a house of correction, using hard labour to punish and reform the poor.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Early prisons</p>
        <p>In the early 16th century, prisons were often secure rooms in castles, town buildings, or local gaols.</p>
        <p>They held petty criminals, vagrants, debtors, drunk and disorderly people, and suspects waiting for trial or punishment.</p>
        <p>This means prison was not yet the main punishment in the way it became in the 19th century.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Poor conditions</p>
        <p>Conditions were harsh: prisoners were crowded together, with no proper separation of men, women, children, debtors, and violent offenders.</p>
        <p>Wardens charged prisoners for food, bedding, and other basics, so poor inmates suffered most.</p>
        <p>Disease spread quickly in dirty prisons with poor sanitation, and typhus could kill prisoners before they reached trial.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Bridewell</p>
        <p>Bridewell opened in the former Bridewell Palace in London in 1556 and became the model for houses of correction.</p>
        <p>It targeted poor people, vagrants, disorderly offenders, and homeless or orphaned children.</p>
        <p>Inmates did hard labour such as beating hemp or other repetitive work, both to pay for their keep and to build habits of discipline.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">GCSE significance</p>
        <p>Bridewell shows an important change in punishment: the aim was not only retribution or deterrence, but also correction.</p>
        <p>However, it still reflected harsh attitudes to poverty because the poor were treated as idle and in need of forced discipline.</p>
        <p>Use Bridewell as a contrast with ordinary gaols, which mostly held prisoners before another punishment.</p>
      </div>

      <NodeRevisionPrompt>
        Why was Bridewell different from older prisons?
      </NodeRevisionPrompt>
    </>
  );
}
