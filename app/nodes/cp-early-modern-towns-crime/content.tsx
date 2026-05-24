import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Towns and Crime",
  hook: "Bigger towns created more chances for theft and fraud in the Early Modern period.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Population growth meant towns became larger, busier and more anonymous.",
          "More wealth, shops and businesses created more opportunities for theft, robbery and fraud.",
          "Towns also attracted jobseekers, and unemployment could push some migrants into crime.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Bigger towns</p>
        <p>England&apos;s population roughly doubled between 1500 and 1700, and more people lived in towns.</p>
        <p>In a crowded street or marketplace it was easier for a thief to pass unnoticed than in a small village where everyone knew each other.</p>
        <p>This weakened the older community-based style of law enforcement.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why theft and fraud grew</p>
        <p>Town life put more valuable goods in homes, workshops, shops and warehouses.</p>
        <p>Growing numbers of businesses created more chances for fraud, such as cheating customers or employers.</p>
        <p>Visible differences between rich and poor also made wealthy people and businesses obvious targets.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Work seekers</p>
        <p>Many people moved to towns hoping to find work.</p>
        <p>If they failed, they might have no family, parish support or reliable wages to survive on.</p>
        <p>That links town growth to vagabondage as well as theft: poverty, movement and anonymity all made crime harder to control.</p>
      </div>

      <NodeRevisionPrompt>
        Why did bigger towns create more chances for crime?
      </NodeRevisionPrompt>
    </>
  );
}
