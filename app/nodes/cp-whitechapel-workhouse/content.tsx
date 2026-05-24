import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Workhouse",
  hook: "The workhouse offered survival, but its harsh discipline made many poor people avoid it until desperate.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Whitechapel had a workhouse infirmary and a Casual Ward on St Thomas' Street.",
          "The Casual Ward had space for only about 60 people for one night.",
          "Strict rules help explain why many poor people preferred doss houses or the street.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The workhouse</p>
        <p>The workhouse was meant for people who could not support themselves, including the sick, elderly, young and unemployed.</p>
        <p>It provided basic food and shelter, but at the cost of discipline and loss of independence.</p>
        <p>Families were separated, husbands and wives could not talk freely, and parents might only see children once a day.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The Casual Ward</p>
        <p>The Casual Ward was for short-term homeless people needing a single night&apos;s shelter.</p>
        <p>Inmates had to earn their bed through work such as picking oakum, cleaning, kitchen work or other hard tasks.</p>
        <p>Jack London&apos;s 1902 account described inmates paying for thin soup and a canvas bed with exhausting and unpleasant labour.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Crime and source value</p>
        <p>The system was harsh because Victorian poor relief was designed to discourage dependency on ratepayer-funded help.</p>
        <p>Some people chose begging, theft, prostitution or unsafe lodging houses rather than entering the workhouse.</p>
        <p>Official records show rules and capacity, while reformers such as Jack London show experience but may emphasise suffering to persuade readers.</p>
      </div>

      <NodeRevisionPrompt>
        Why might poor people have avoided the workhouse or Casual Ward even when they needed shelter?
      </NodeRevisionPrompt>
    </>
  );
}
