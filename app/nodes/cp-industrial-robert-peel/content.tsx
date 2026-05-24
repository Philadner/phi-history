import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Robert Peel's Reforms",
  hook: "Robert Peel wanted punishment and policing that were more fair and more humane.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Robert Peel was a humanitarian reformer who wanted punishment and policing to be fairer, more organised, and more useful.",
          "His Gaols Act of 1823 improved prison rules, while his Metropolitan Police Act of 1829 transformed London policing.",
          "He reduced the number of capital crimes by around 100, showing the decline of the Bloody Code.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Prison reform</p>
        <p>The Gaols Act of 1823 said prisoners should be separated so serious criminals did not influence minor or first-time offenders.</p>
        <p>Prisoners were to have better food, healthier conditions, chaplain visits, and paid professional guards.</p>
        <p>It also called for female wardens for female prisoners and opposed keeping prisoners in chains.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Policing reform</p>
        <p>The Metropolitan Police Act of 1829 gave London a paid, uniformed, professional police force.</p>
        <p>Peel wanted officers to patrol visibly, prevent crime, and protect ordinary people.</p>
        <p>The nickname bobbies came from his name and shows how closely he was linked to policing.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Punishment reform</p>
        <p>Peel believed the Bloody Code was too harsh and often failed because juries avoided convictions.</p>
        <p>He reduced capital crimes by around 100 and wanted punishments to be more consistent.</p>
        <p>His reforms connect the wider shift from deterrence through terror towards reform and prevention.</p>
      </div>

      <NodeRevisionPrompt>
        Was Robert Peel more important for policing reform or punishment reform?
      </NodeRevisionPrompt>
    </>
  );
}
