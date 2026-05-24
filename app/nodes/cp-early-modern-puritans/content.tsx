import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Puritan Moral Laws",
  hook: "After Parliament's victory in the Civil War, Puritan ideas turned everyday leisure into a matter of law and discipline.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Puritans were strict Protestants who wanted people to live simply, worship God, and avoid sinful behaviour.",
          "After the Civil War and the execution of Charles I, Oliver Cromwell's Puritan government passed strict moral laws.",
          "Sunday sport, drinking, feasting, theatre, and Christmas celebrations could be treated as disorderly or criminal behaviour.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Puritan views</p>
        <p>Puritans believed that society should be godly, disciplined, and focused on scripture.</p>
        <p>They were suspicious of leisure because they thought drinking, games, and feasting encouraged disorder and sin.</p>
        <p>The Sabbath was especially important: Sunday was meant for church and religious reflection, not sport after the service.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Banned activities</p>
        <p>During the 1640s, Parliament restricted many traditional celebrations and forms of entertainment.</p>
        <p>In 1647, Parliament banned Christmas, Easter, and Whitsun festivities, including celebrations in the home, and fines could be used against people who disobeyed.</p>
        <p>For ordinary people, actions that had once been normal community recreation could now be treated as offences.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>Puritan moral laws show how religion and politics could change the definition of crime.</p>
        <p>The state was not only punishing theft or violence; it was also trying to control behaviour, worship, and public morality.</p>
        <p>After the Restoration of Charles II in 1660, many Puritan restrictions were reversed, so this is a clear example of crime changing with authority.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Puritan rules change everyday life after the Civil War?
      </NodeRevisionPrompt>
    </>
  );
}
