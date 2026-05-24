import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Vagabonds and Vagrants",
  hook: "Population growth and falling wages made vagabonds seem like a serious problem.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Population growth, falling wages and migration made vagabondage a major early modern concern.",
          "Vagabonds and vagrants were unemployed, homeless wanderers, often blamed for theft and disorder.",
          "Tudor laws such as the 1547 Vagrancy Act and 1597 poor law used harsh corporal punishment as deterrence.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why vagabonds appeared</p>
        <p>After 1500, England&apos;s population grew quickly and wages fell for many workers.</p>
        <p>Some people left villages in search of work, which made them seem suspicious in communities where strangers were unusual.</p>
        <p>If they could not find work, they became homeless and might beg, steal or move on again.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Fear and suspicion</p>
        <p>Many richer people saw vagabonds as lazy rather than genuinely poor.</p>
        <p>A sixteenth-century leaflet listed supposed tricksters such as dummerers, who pretended to be deaf or dumb, and drunken tinkers, described as thieves pretending to be traders.</p>
        <p>Printed warnings like this spread fear and made the poor seem like a threat to social order.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">New laws</p>
        <p>The Vagrancy Act of 1547 said vagabonds without work for three days could be branded and sold as slaves for two years.</p>
        <p>The 1597 Act for the Relief of the Poor allowed whipping and burning vagrants&apos; ears with a hot iron.</p>
        <p>These punishments were meant to deter wandering poverty and force the poor back under local control.</p>
        <p>Vagabondage is therefore a key example of a changing definition of crime: poverty itself was increasingly treated as criminal.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the government punish vagabonds more harshly in the sixteenth century?
      </NodeRevisionPrompt>
    </>
  );
}
