import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Henry VIII and Reformation",
  hook: "Henry VIII changed religion by breaking away from the Pope in Rome.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Henry VIII separated the English Church from the Roman Catholic Church during the 1530s.",
          "The Act of Supremacy made Henry head of the Church of England and turned religious loyalty into political loyalty.",
          "The Dissolution of the Monasteries took wealth and land from religious houses and showed the power of the Tudor state.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Breaking with Rome</p>
        <p>At the start of Henry&apos;s reign, England was Catholic and the Pope in Rome was the head of the Church.</p>
        <p>Between 1529 and 1537 Henry separated the English Church from Rome because he wanted to end his marriage to Catherine of Aragon and secure a male heir.</p>
        <p>The Reformation made religion a matter of obedience to the English monarch, not just belief.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Act of Supremacy</p>
        <p>The Act of Supremacy made Henry the head of the Church of England.</p>
        <p>This took authority away from the Pope and made the break with Rome official.</p>
        <p>It also meant that rejecting Henry&apos;s religious authority could be treated as treason, because it challenged the king as well as the Church.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Monasteries</p>
        <p>The Dissolution of the Monasteries, 1536-1540, closed monasteries across England.</p>
        <p>Henry&apos;s government took their wealth, land and religious books before many buildings were destroyed.</p>
        <p>This weakened an old centre of Catholic power and made the monarchy much richer.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Impact on crime</p>
        <p>The Reformation changed the definition of crime because religious disagreement could become political disobedience.</p>
        <p>Heresy and treason became more closely linked, especially when people refused to accept the monarch&apos;s role in the Church.</p>
      </div>

      <NodeRevisionPrompt>
        How did Henry VIII turn the break with Rome into real change?
      </NodeRevisionPrompt>
    </>
  );
}
