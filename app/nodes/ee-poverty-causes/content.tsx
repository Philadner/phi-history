import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Causes of Poverty",
  hook: "Poverty grew because more people needed work while prices, land use, and trade all changed.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Population growth made it harder for people to find work and food.",
          "Inflation and food shortages meant families had to spend more just to survive.",
          "Enclosure and trade problems, especially with the Netherlands, made unemployment worse.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Population and prices</p>
        <p>The population rose by about 35 percent, from roughly 2.9 million to 4 million by 1599, so more people needed jobs and food.</p>
        <p>Food shortages pushed prices up, which hit poor families hardest because they spent most of their money on food.</p>
        <p>Town life became more crowded, and the poor were more visible when they searched for work.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Farming and trade problems</p>
        <p>Enclosure and sheep farming meant some people lost access to land and had to look for work elsewhere.</p>
        <p>When trade was bad, especially because of conflict with Spain and the Netherlands, more people became unemployed or wandered in search of work.</p>
        <p>These pressures turned poverty into a much bigger national problem.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main causes of poverty in Elizabethan England?
      </NodeRevisionPrompt>
    </>
  );
}
