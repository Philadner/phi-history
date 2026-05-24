import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Rural Crimes and Enclosure",
  hook: "Enclosure made rural crime and poaching more common in the Early Modern period.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Enclosure strengthened landowners and reduced poor people's access to land, food and fuel.",
          "Poaching meant hunting or fishing illegally, often on enclosed or private land.",
          "The Game Act of 1671 protected elite hunting rights and made rural survival crimes more serious.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Enclosure</p>
        <p>A lot of land was enclosed during the early modern period by powerful landlords.</p>
        <p>Poor villagers lost access to large fields and woods that had helped provide grazing, food and wood for fires.</p>
        <p>This made rural poverty worse and increased resentment towards landowners.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Poaching</p>
        <p>Many poor people continued to hunt rabbits and hares on enclosed fields or to fish in rivers and streams.</p>
        <p>Landowners called this poaching because it broke their control over game and land.</p>
        <p>The Game Act of 1671 made this kind of hunting illegal for many poorer people and protected the privileges of the wealthy.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>Poaching is useful for GCSE because it shows crime being shaped by class and property.</p>
        <p>Landowners saw poaching as theft and a threat to authority, while many poor people saw it as survival or a customary right.</p>
        <p>That makes it a social crime: many ordinary people did not think it was morally wrong, even though the law punished it.</p>
      </div>

      <NodeRevisionPrompt>
        How did enclosure help cause rural crime?
      </NodeRevisionPrompt>
    </>
  );
}
