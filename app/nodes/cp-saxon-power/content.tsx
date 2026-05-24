import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Saxon Power Structure",
  hook: "Power in Anglo-Saxon England came from land, loyalty, religion, and local community pressure.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The king made laws and was believed to be chosen by God.",
          "Nobles owned land in return for loyalty, taxes, and military support.",
          "Peasants had little formal power, but village communities enforced much of the law.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The king</p>
        <p>The king controlled the laws of the land and owned more land than anyone else.</p>
        <p>People expected him to keep peace and justice, especially against serious threats to royal authority.</p>
        <p>Crimes against the king&apos;s peace, such as treason, were treated very seriously.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Nobles and land</p>
        <p>Nobles were the richest landowners below the king.</p>
        <p>They supported the king, paid taxes, and supplied knights or armed men.</p>
        <p>Because land meant wealth, nobles had much more influence than ordinary peasants.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Peasants and villages</p>
        <p>Most people were peasant farmers who worked noble land and their own strips to survive.</p>
        <p>Small villages created strong local pressure because everyone knew everyone else&apos;s behaviour.</p>
        <p>This helped tithings and hue and cry work without a police force.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The Church</p>
        <p>The Church taught that behaviour affected the soul in the afterlife.</p>
        <p>It had its own laws and courts, and church buildings could offer sanctuary.</p>
        <p>This meant religious authority could compete with royal authority in some cases.</p>
      </div>

      <NodeRevisionPrompt>
        Who had the most power in Anglo-Saxon England: the king, nobles, Church, or local communities?
      </NodeRevisionPrompt>
    </>
  );
}
