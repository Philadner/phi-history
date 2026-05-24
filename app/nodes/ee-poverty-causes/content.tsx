import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Causes of Poverty",
  hook: "Poverty grew because more people needed work, prices rose, and land use changed.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Population growth made it harder for everyone to find work and food.",
          "Sheep farming and enclosure pushed some poor people off the land.",
          "Trade problems, especially with the Netherlands, made unemployment worse.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">More people, less security</p>
        <p>The population rose by around 35 percent, so more people needed jobs and food.</p>
        <p>Food prices went up, so many families struggled to survive.</p>
        <p>Town life became more crowded and harder for the poor.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Farming and trade problems</p>
        <p>Enclosure and sheep farming meant some people lost access to land.</p>
        <p>When trade was bad, even more people became unemployed or wandered in search of work.</p>
        <p>This helped create a bigger poverty problem.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main causes of poverty in Elizabethan England?
      </NodeRevisionPrompt>
    </>
  );
}
